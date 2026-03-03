import { request } from 'state/API';

export type Keyword = {
  id: string;
  count: number;
};

export type Keywords = {
  hard: Keyword[];
  soft: Keyword[];
};

export type Searchability = {
  contact: {
    address: boolean;
    email: boolean;
    linkedin: boolean;
    phone: boolean;
  },
  sections: {
    abstract: boolean;
    education: boolean;
    experience: boolean;
    skills: boolean;
  },
};

let cv = $state<{
  keywords: Keywords;
  searchability: Searchability;
  sections: { Abstract: string; Name: string };
}>(null!);
let job = $state<{
  keywords: Keywords;
  text: string;
}>(null!);
let hasParsedCV = $state(false);
let isParsingCV = $state<AbortController | null>(null);
let hasSentFeedback = $state(false);
let isSendingFeedback = $state<AbortController | null>(null);
let isShowingReupload = $state(false);

const sortKeywords = (keywords: Keyword[]) => (
  keywords.sort((a, b) => (b.count - a.count) || a.id.localeCompare(b.id))
);

export const Analyze = {
  get cv() { return cv },
  get job() { return job },
  get hasParsedCV() { return hasParsedCV },
  get isParsingCV() { return isParsingCV },
  get hasSentFeedback() { return hasSentFeedback },
  get isSendingFeedback() { return isSendingFeedback },
  get isShowingReupload() { return isShowingReupload },
  set isShowingReupload(value) { isShowingReupload = value },
  async parseCV(file: File, text: string) {
    if (isParsingCV) isParsingCV.abort();
    isParsingCV = new AbortController();
    const payload = new FormData();
    payload.append('job_description', text);
    payload.append('resume_file', file);
    try {
      const { resume, job_description } = await request({
        body: payload,
        endpoint: 'parseResumeJD',
        method: 'POST',
        signal: isParsingCV.signal,
      });
      cv = {
        keywords: {
          hard: resume.hard_keywords,
          soft: resume.soft_keywords,
        },
        searchability: {
          contact: {
            address: resume.searchability.contact_address,
            email: resume.searchability.contact_email,
            linkedin: resume.searchability.contact_linkedin,
            phone: resume.searchability.contact_phone,
          },
          sections: {
            abstract: resume.searchability.abstract_section,
            education: resume.searchability.education_section,
            experience: resume.searchability.work_experience_section,
            skills: resume.searchability.skill_section,
          },
        },
        sections: resume.sections,
      };
      job = {
        keywords: {
          hard: sortKeywords(job_description.hard_keywords),
          soft: sortKeywords(job_description.soft_keywords),
        },
        text,
      };
      isParsingCV = null;
      hasParsedCV = true;
    } catch (e) {
      if (e instanceof Error && e.name === "AbortError") {
        return;
      }
      console.error(e);
      isParsingCV = null;
    }
  },
  async sendFeedback(message: string) {
    if (isSendingFeedback) isSendingFeedback.abort();
    isSendingFeedback = new AbortController();
    try {
      await request({
        body: { message },
        endpoint: 'feedback',
        method: 'POST',
        signal: isSendingFeedback.signal,
      });
      isSendingFeedback = null;
      hasSentFeedback = true;
    } catch (e) {
      if (e instanceof Error && e.name === "AbortError") {
        return;
      }
      console.error(e);
      isSendingFeedback = null;
    }
  },
  reset() {
    if (isParsingCV) {
      isParsingCV.abort();
      isParsingCV = null;
    }
    hasParsedCV = false;
    if (isSendingFeedback) {
      isSendingFeedback.abort();
      isSendingFeedback = null;
    }
    hasSentFeedback = false;
    isShowingReupload = false;
    cv = null!;
    job = null!;
  }
};
