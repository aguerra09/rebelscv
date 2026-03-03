import json

import pymupdf4llm
from pymupdf import Document
from openai import OpenAI

import logging

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
    datefmt="%Y-%m-%d %H:%M:%S",
)

logger = logging.getLogger(__name__)
logger.setLevel(logging.CRITICAL)


class ResumeParser:
    def __init__(self, resume_file_bytes: bytes):
        self.resume_document = Document(stream=resume_file_bytes)
        self.openai_client = OpenAI()

    def __pdf_resume_to_markdown(self) -> str:
        return pymupdf4llm.to_markdown(doc=self.resume_document)

    def __parse_resume_into_sections(self, resume_markdown: str) -> dict:
        prompt = f"""
        **Your main goal is to extract the sections and their content from a resume given in Markdown format**
    
        *Instructions*
        1. Analyze carefully the markdown text provided and identify the sections (e.g. "Name", "Abstract", "Skills", "Work experience", etc.). Usually the beginning of a section is written as markdown header.
        2. From each section extract the content (e.g. for Name "Robert Garcia", for abstract "I'm passionate about helping developers build scalable, maintainable applications using AWS.", for Skills "Languages: Python, Go. Cloud providers: GCP, AWS.")
        3. Return a json with the sections as keys and the content as values. Extract always the sections 'Name', 'Title', 'Abstract', 'Contact Information', 'Skills', 'Work Experience' and 'Education'.
            -Output JSON example:
            <example_json>
                "Name" : "Robert Garcia",
                "Title" : "DATA ARCHITECT | SENIOR DATA ENGINEER",
                "Abstract" : "Data Architect with proven expertise....",
                "ContactInformation" : <dict>
                    "Email": "email@gmail.es",
                    "LinkedIn": "https://www.linkedin.com/in/robertgarcia",
                    "Phone": "+34 876876435"
                    "Address": "Madrid"
                </dict>",
                "Skills" : <dict>"LANGUAGES": "Python, SQL, Bash", "DATA ENGINEERING": "Airflow, dbt, Spark", "CLOUD PLATFORMS": "GCP > AWS > Azure. Databricks"]</dict>,
                "WorkExperience" : [
                    "Position" : "Data Architect",
                    "Company" : "Google",
                    "Duration" : "2023 - Present",
                    "Description" : "Principal Data Architect...."
                ],
                "Education" : [
                    "Degree": "Software Engineering",
                    "Duration": "2023 - Present",
                    "Institution": "Standford University"
                ]
            </example_json>
    
        *Output*
        JSON format with the sections as keys and the content as values.
    
        Resume:
        <start_resume>
        {resume_markdown}
        <end_resume>
        """

        response = self.openai_client.chat.completions.create(
            model="gpt-4o-mini",
            temperature=0,
            messages=[{"role": "user", "content": prompt}],
            response_format={"type": "json_object"}
        )

        return json.loads(response.choices[0].message.content)

    def get_sections(self) -> dict:
        logger.info("Start MD conversion")
        resume_markdown = self.__pdf_resume_to_markdown()
        logger.info("End MD conversion")
        logger.info("Start LLM call to OpenAI")
        sections = self.__parse_resume_into_sections(resume_markdown)
        logger.info("End LLM call to OpenAI")
        return sections