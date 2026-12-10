# Windows Server Core container for Azure App Service (free tier / education benefits)
# Build:  docker build -t graduation-g5-demo .
# Run:    docker run -p 8501:8501 graduation-g5-demo
FROM mcr.microsoft.com/windows/servercore:ltsc2022

WORKDIR /app

# Python (official Windows MSI silent install)
RUN powershell -Command `
    Invoke-WebRequest -Uri https://www.python.org/ftp/python/3.11.9/python-3.11.9-amd64.exe `
      -OutFile C:\python-installer.exe ; `
    Start-Process C:\python-installer.exe -ArgumentList '/quiet InstallAllUsers=1 PrependPath=1 Include_test=0' -Wait ; `
    Remove-Item C:\python-installer.exe

ENV PYTHONUNBUFFERED=1

# Copy deps first (better layer caching)
COPY requirements.txt .
COPY app/ ./app/
COPY outputs/ ./outputs/

RUN pip install --no-cache-dir -r requirements.txt

EXPOSE 8501
CMD ["python", "-m", "streamlit", "run", "app/streamlit_app.py", "--server.port", "8501", "--server.address", "0.0.0.0"]
