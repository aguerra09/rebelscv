from collections import Counter
from typing import List, Tuple, Dict, Iterable
from abc import ABC
import unicodedata

import spacy
from spacy.matcher import PhraseMatcher
from spacy.util import filter_spans


class KeywordExtractorAdapter(ABC):
    def get_text(self) -> Iterable[str]:
        pass


class ResumeAdapter(KeywordExtractorAdapter):
    def __init__(self, resume: dict, resume_keys: List[Tuple[str, str]]):
        self.resume = resume
        self.resume_keys = resume_keys

    def get_text(self) -> Iterable[str]:
        for key, key_type in self.resume_keys:
            if key_type == "str" and key in self.resume:
                yield self.resume[key]
            elif key_type == "list" and key in self.resume:
                for job in self.resume[key]:
                    yield job["Description"]
            if key_type == "dict" and key in self.resume:
                for skill_category in self.resume[key].keys():
                    yield self.resume[key][skill_category]


class JobDescriptionAdapter(KeywordExtractorAdapter):
    def __init__(self, job_description: str):
        self.job_description = job_description

    def get_text(self) -> Iterable[str]:
        yield self.job_description


class KeywordExtractor:
    def __init__(self):
        self.nlp = spacy.load("en_core_web_sm")

    @staticmethod
    def __remove_accents(text: str) -> str:
        nfd = unicodedata.normalize('NFD', text)
        return ''.join(char for char in nfd if unicodedata.category(char) != 'Mn')

    def __find_keywords_matches(self, corpus: str, keyword_list: list) -> List[str]:
        normalized_corpus = self.__remove_accents(corpus)
        
        matcher = PhraseMatcher(self.nlp.vocab, attr="LOWER")
        matcher.add(key="TerminologyList", docs=[self.nlp.make_doc(text) for text in keyword_list])
        doc = self.nlp(normalized_corpus)
        spans = [doc[start:end] for _, start, end in matcher(doc)]
        return [span.text.strip().lower() for span in filter_spans(spans)]

    def extract_keywords(self, texts: Iterable[str], keywords_list: list) -> Dict[str, int]:
        keywords_found = Counter()

        for text in texts:
            keywords = self.__find_keywords_matches(text, keywords_list)
            keywords_found.update(keywords)

        return keywords_found
