FROM python:3.13-slim

RUN adduser --no-create-home --system unicorn

RUN mkdir -p /usr/src/server
WORKDIR /usr/src/server

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
RUN python -m spacy download en_core_web_sm

COPY src .

USER unicorn

EXPOSE 80
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "80", "--workers", "4"]
