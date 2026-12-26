FROM python:3.12-slim
WORKDIR /ap
RUN pip install --no-cache-dir fastapi uvicorn, COPY . ., CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "10000"]
