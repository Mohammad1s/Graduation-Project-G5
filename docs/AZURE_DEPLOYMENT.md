# Azure Deployment — Graduation Project G5

Deploy the Streamlit YOLO demo to **Azure App Service** using a **Windows container**,
free for students via **Azure for Students** (education benefits).

---

## Prerequisites

1. **Azure for Students** — sign up at https://azure.microsoft.com/free/students  
   No credit card required; includes $100 Azure credit + free App Service (F1/B1
   tiers) and Container Registry.
2. **Azure CLI** — install from https://learn.microsoft.com/cli/azure/install-azure-cli
3. **Docker Desktop** — to build & test the container locally
4. Git + a repo (this repository, pushed to GitHub/Azure DevOps)

---

## 1. Files added for deployment

| File | Purpose |
|------|---------|
| `Dockerfile` | Windows-container image: Python + Streamlit + app deps |
| `app/startup.txt` | Streamlit launch command for App Service |
| `docs/AZURE_DEPLOYMENT.md` | this guide |

> **Why a Windows container:** Azure App Service on **Linux** can run Streamlit too,
> but the Windows container path keeps `ultralytics`/`opencv` behavior identical to
> local dev and matches the education-benefit free tier (B1/F1) availability.

---

## 2. Build & test locally

```bash
# From the repo root
docker build -t graduation-g5-demo .

# Run locally
docker run -p 8501:8501 graduation-g5-demo

# Open http://localhost:8501
```

Test the demo (upload an image/video, confirm detections + CSV download), then stop
the container.

---

## 3. Deploy to Azure App Service

### 3.1 Login & create a resource group

```bash
az login
az account set --subscription <your-subscription-id>

az group create --name rg-graduation-g5 --location eastus
```

> Pick a region near you (education benefits are region-scoped; `eastus` / `westus2`
> are common free-tier regions).

### 3.2 Create an App Service plan (free tier for students)

```bash
az appservice plan create \
  --name plan-graduation-g5 \
  --resource-group rg-graduation-g5 \
  --sku B1 \
  --is-linux \
  --hyper-v
```

- `--sku B1` — Basic B1, covered by Azure for Students free allowance.
- `--is-linux --hyper-v` — Windows container on App Service.

### 3.3 Create the web app (Windows container)

```bash
az webapp create \
  --resource-group rg-graduation-g5 \
  --plan plan-graduation-g5 \
  --name graduation-g5-demo-<your-initials> \
  --deployment-container-image-name graduationg5.azurecr.io/graduation-g5-demo:latest
```

`<your-initials>` must be globally unique (it becomes `...azurewebsites.net`).

### 3.4 Configure for Streamlit on port 8501

App Service expects the app to listen on port `8080` by default. Streamlit runs on
`8501`, so set the `WEBSITES_PORT` app setting:

```bash
az webapp config appsettings set \
  --resource-group rg-graduation-g5 \
  --name graduation-g5-demo-<your-initials> \
  --settings WEBSITES_PORT=8501
```

Also set the startup command (tells App Service how to launch Streamlit):

```bash
az webapp config set \
  --resource-group rg-graduation-g5 \
  --name graduation-g5-demo-<your-initials> \
  --startup-file "streamlit run app/streamlit_app.py --server.port 8501 --server.address 0.0.0.0"
```

### 3.5 (Recommended) Push your own image to Azure Container Registry

Using a public Docker Hub image works, but a private ACR is cleaner for a student
project:

```bash
az acr create --resource-group rg-graduation-g5 --name graduationg5 --sku Basic
az acr login --name graduationg5

docker tag graduation-g5-demo graduationg5.azurecr.io/graduation-g5-demo:latest
docker push graduationg5.azurecr.io/graduation-g5-demo:latest
```

Then re-run `az webapp create` (above) pointing at your ACR image, or update an
existing app:

```bash
az webapp config container set \
  --resource-group rg-graduation-g5 \
  --name graduation-g5-demo-<your-initials> \
  --docker-custom-image-name graduationg5.azurecr.io/graduation-g5-demo:latest \
  --docker-registry-server-url https://graduationg5.azurecr.io
```

### 3.6 Open it

```bash
az webapp browse \
  --resource-group rg-graduation-g5 \
  --name graduation-g5-demo-<your-initials>
```

Your demo is live at `https://graduation-g5-demo-<your-initials>.azurewebsites.net`.

---

## 4. One-click deploy (GitHub Actions alternative)

If you push this repo to GitHub, add `.github/workflows/deploy.yml` to build the
Docker image on push and deploy to App Service. This keeps the live site in sync
with your code without manual `docker push`. (Template available on request.)

---

## 5. Cost & cleanup (education benefits)

Azure for Students gives ~$100 credit + free App Service B1. A B1 plan running
24/7 consumes credit quickly — **stop or delete the app when you're not demoing**:

```bash
# Stop (keeps the app, stops billing for the plan)
az webapp stop --resource-group rg-graduation-g5 --name graduation-g5-demo-<your-initials>

# Delete everything when the project is done
az group delete --name rg-graduation-g5 --yes --no-wait
```

---

## 6. Troubleshooting

| Symptom | Fix |
|---------|-----|
| App fails to start / crashes | Check `WEBSITES_PORT=8501` is set; Streamlit must bind `0.0.0.0` |
| `ultralytics` can't download `yolo11s.pt` at runtime | Pre-download weights in the Dockerfile, or bundle `yolo11s.pt` in the image (add `COPY *.pt ./` before build) |
| Video processing slow / timeouts | App Service B1 has limited CPU; keep demo clips short (≤ 15 s) |
| 502/503 on first load | Streamlit + model download on cold start can take ~1–2 min; refresh |
