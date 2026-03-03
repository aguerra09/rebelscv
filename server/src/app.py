from typing import List

import uvicorn
import csv

import dotenv

from modules.ResumeParser import ResumeParser
from modules.KeywordExtractor import KeywordExtractor, ResumeAdapter, JobDescriptionAdapter
from utils.models import *

from fastapi import FastAPI, File, UploadFile, Form
from fastapi.middleware.cors import CORSMiddleware

import os

import logging

logging.basicConfig(
    level=os.environ.get("LOG_LEVEL", "CRITICAL").upper(),
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
    datefmt="%Y-%m-%d %H:%M:%S",
)
logger = logging.getLogger(__name__)

dotenv.load_dotenv()

with open("inputs/hard_skills.csv", "r") as file:
    reader = csv.reader(file, delimiter=",")
    hard_skills_keywords = [item for row in reader for item in row]

with open("inputs/soft_skills.csv", "r") as file:
    reader = csv.reader(file, delimiter=",")
    soft_skills_keywords = [item for row in reader for item in row]

keyword_extractor = KeywordExtractor()

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=os.environ.get("ALLOWED_ORIGINS", "http://localhost:8080").split(","),
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


def extract_hard_and_soft(texts) -> [List[str], List[str]]:
    job_description_texts = list(texts)

    hard_keywords = keyword_extractor.extract_keywords(texts=job_description_texts, keywords_list=hard_skills_keywords)
    hard_keywords = [Keywords(id=k, count=int(v)) for k, v in hard_keywords.items()]

    soft_keywords = keyword_extractor.extract_keywords(texts=job_description_texts, keywords_list=soft_skills_keywords)
    soft_keywords = [Keywords(id=k, count=int(v)) for k, v in soft_keywords.items()]

    return hard_keywords, soft_keywords


def extract_sections_found(sections: dict) -> Searchability:
    sections_found = Searchability()
    if "Abstract" in sections:
        sections_found.abstract_section = True
    if "WorkExperience" in sections:
        sections_found.work_experience_section = True
    if "Skills" in sections:
        sections_found.skill_section = True
    if "Education" in sections:
        sections_found.education_section = True

    if "ContactInformation" in sections:
        if "Email" in sections["ContactInformation"]:
            sections_found.contact_email = True
        if "LinkedIn" in sections["ContactInformation"]:
            sections_found.contact_linkedin = True
        if "Phone" in sections["ContactInformation"]:
            sections_found.contact_phone = True
        if "Address" in sections["ContactInformation"]:
            sections_found.contact_address = True

    return sections_found


@app.post("/parseResumeJD")
async def parse_resume(resume_file: UploadFile = File(...), job_description: str = Form(...)) -> ParseResumeResponse:
    logger.info('START')
    logger.info('Start Parser')
    content = await resume_file.read()
    resume_parser = ResumeParser(resume_file_bytes=content)
    sections = resume_parser.get_sections()
    logger.info('End Parser')

    logger.info('Start Adapter')
    resume_texts = ResumeAdapter(
        resume=sections,
        resume_keys=[("Abstract", "str"), ("Skills", "dict"), ("WorkExperience", "list")]
    ).get_text()
    logger.info('End Adapter')

    logger.info('Start CV keywords and Sections extraction')
    hard_keywords, soft_keywords = extract_hard_and_soft(resume_texts)
    searchability = extract_sections_found(sections)

    resume_payload = ResumePayload(
        sections=sections, hard_keywords=hard_keywords, soft_keywords=soft_keywords, searchability=searchability
    )
    logger.info('End CV keywords and sections extraction')

    logger.info('Start JD keywords extraction')
    jd_request = JobDescriptionRequest(job_description=job_description)
    job_description_texts = JobDescriptionAdapter(
        job_description=jd_request.job_description
    ).get_text()

    hard_keywords, soft_keywords = extract_hard_and_soft(job_description_texts)
    jd_payload = JobDescriptionPayload(hard_keywords=hard_keywords, soft_keywords=soft_keywords)
    logger.info('End JD keywords extraction')
    logger.info('END')
    return ParseResumeResponse(resume=resume_payload, job_description=jd_payload)

# if __name__ == '__main__':
#     uvicorn.run(app, host='0.0.0.0', port=8000)
