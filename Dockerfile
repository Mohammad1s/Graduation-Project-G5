# Build:  docker build -t graduation-g5-demo .
# Run:    docker run -p 8501:8501 graduation-g5-demo
FROM python:3.11-slim

WORKDIR /app

ENV PYTHONUNBUFFERED=1

# Copy dependencies first to preserve the install layer when app files change.
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY app/ ./app/
COPY outputs/ ./outputs/

EXPOSE 8501
CMD ["python", "-m", "streamlit", "run", "app/streamlit_app.py", "--server.port", "8501", "--server.address", "0.0.0.0"]
