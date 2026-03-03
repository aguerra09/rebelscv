from typing import List
from pydantic import BaseModel

class Keywords(BaseModel):
    id: str
    count: int


class JobDescriptionRequest(BaseModel):
    job_description: str


class JobDescriptionPayload(BaseModel):
    hard_keywords: List[Keywords]
    soft_keywords: List[Keywords]


class Searchability(BaseModel):
    abstract_section: bool = False
    work_experience_section: bool = False
    skill_section: bool = False
    education_section: bool = False
    contact_email: bool = False
    contact_phone: bool = False
    contact_linkedin: bool = False
    contact_address: bool = False


class ResumePayload(BaseModel):
    sections: dict
    hard_keywords: List[Keywords]
    soft_keywords: List[Keywords]
    searchability: Searchability


class ParseResumeResponse(BaseModel):
    resume: ResumePayload
    job_description: JobDescriptionPayload