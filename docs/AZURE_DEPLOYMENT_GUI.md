# Azure Deployment — Step-by-Step (GUI-First)

**Target audience:** Beginners / students using **Azure for Students**.  
**Goal:** Get your Streamlit YOLO demo live on Azure App Service using the Azure Portal as much as possible.  
**Commands only where the portal can't do it** (building & pushing the Docker image).

---

## Prerequisites (do these once)

| What | Why | How |
|------|-----|-----|
| Azure for Students account | $100 credit + free tiers, no credit card | https://azure.microsoft.com/free/students — sign in with your school email |
| Docker Desktop | Build the container image locally | https://www.docker.com/products/docker-desktop/ |
| GitHub account (optional) | Host your code / continuous deployment | https://github.com |

Log into the **Azure Portal**: https://portal.azure.com

---

## Phase 1 — Build & push your Docker image (commands needed)

Azure App Service needs to pull a container image from somewhere. The simplest beginner option is **Docker Hub** (free, public). If you prefer a private registry, use Azure Container Registry instead (see note at the end).

### 1.1 Log in to Docker Hub

Open a terminal (PowerShell or Git Bash) in the **repo root** (`D:/DEPI 5/PROJECTS/Graduation-Project-G5`) and run:

```powershell
docker login
```
Enter your Docker Hub username and personal access token (not your password — generate a token at Docker Hub → Account Settings → Security).

### 1.2 Build the image

```powershell
docker build -t <your-dockerhub-username>/graduation-g5-demo:latest .
```

### 1.3 Push the image

```powershell
docker push <your-dockerhub-username>/graduation-g5-demo:latest
```

> If you get a "denied" error, make sure you're logged in (`docker login`) and that the image name matches your Docker Hub username exactly.

---

## Phase 2 — Create the Web App (Azure Portal GUI)

### 2.1 Create a resource group

Keep everything in one place so you can delete it later.

1. Portal home → **Resource groups** → **Create**
2. **Resource group name:** `rg-graduation-g5`
3. **Region:** pick one near you (e.g., **East US**)
4. **Review + create** → **Create**

### 2.2 Create the Web App

1. Portal home → **Create a resource** → search **Web App** → **Create**
2. **Basics tab:**
   - **Subscription:** your Azure for Students subscription
   - **Resource group:** `rg-graduation-g5`
   - **Name:** `graduation-g5-demo-<your-initials>` (must be globally unique; becomes `....azurewebsites.net`)
   - **Publish:** **Docker Container**
   - **Operating system:** **Linux**
   - **Region:** same as resource group (e.g., East US)
   - **App Service plan:** select your existing **plan-graduation-g5** (Basic B1) → **Apply**

   > Basic B1 is enough for this demo and is covered by Azure for Students education benefits. If you already created the plan, just select it — no need to create a new one.

3. **Container tab:**
   - **Image source:** **Docker Hub**
   - **Image and tag:** `<your-dockerhub-username>/graduation-g5-demo:latest`
   - **Startup command:** leave blank for now (we set it next)
4. **Review + create** → **Create**

Wait ~2–3 minutes for deployment.

---

## Phase 3 — Configure Streamlit (GUI)

Your app is created, but it needs two settings to run Streamlit correctly.

### 3.1 Set the startup command

1. Go to your Web App resource → **Settings** → **Configuration**
2. **General settings** tab
3. Find **Startup command** (Microsoft sometimes labels it **"Command line arguments"** or **"Startup file"** — same field):
   ```
   streamlit run app/streamlit_app.py --server.port 8501 --server.address 0.0.0.0
   ```
4. **Save**

> If you don't see any field named Startup command / Command line arguments / Startup file on the General settings tab, use the CLI fallback in your other guide (`az webapp config set --startup-file ...`) — it sets the same thing reliably.

### 3.2 Tell App Service which port Streamlit uses

Still in **Configuration**, switch to the **Application settings** tab:

1. **New application setting**
   - **Name:** `WEBSITES_PORT`
   - **Value:** `8501`
   - **Slot setting:** unchecked
2. **OK** → **Save**

> App Service listens on port 8080 by default; Streamlit runs on 8501, so this mapping is required.

---

## Phase 4 — Test your live app

1. Go to your Web App → **Overview**
2. Click the **Default domain** link (e.g., `https://graduation-g5-demo-xyz.azurewebsites.net`)
3. Wait ~1–2 minutes on first visit — the container pulls the image and downloads `yolo11s.pt` (~25 MB) on cold start
4. Upload an image or short video → you should see annotated detections + CSV download

---

## Phase 5 — Cost & cleanup (important for students)

Azure for Students gives you **$100 credit**, but a running B1 plan burns it 24/7.

**Stop when not demoing:**
- Web App → **Overview** → **Stop**

**Delete everything when the project is done:**
- Resource groups → `rg-graduation-g5` → **Delete resource group** → type the name to confirm

This removes the web app, plan, and any container registry in one click.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| **502 / 503 on first load** | Cold start + model download. Wait 1–2 min and refresh. |
| **App crashes on start** | Check `WEBSITES_PORT=8501` is set; startup command must bind `0.0.0.0`. |
| **`yolo11s.pt` not found** | Ultralytics downloads it at runtime on first prediction — may add 30–60 s to first upload. |
| **Video too slow / times out** | B1 is CPU-only. Keep demo clips short (≤ 15 s). |
| **Image pull fails** | Make sure you `docker push`ed to Docker Hub and the image name/tag in the portal matches exactly. |

---

## Alternative: Azure Container Registry (private)

If you don't want a public Docker Hub image:

1. Portal → **Create a resource** → **Container Registry** → SKU **Basic** → in `rg-graduation-g5`
2. Registry → **Access keys** → enable **Admin user** (note username/password)
3. Terminal:
   ```powershell
   az acr login --name <your-registry-name>
   docker tag graduation-g5-demo <your-registry>.azurecr.io/graduation-g5-demo:latest
   docker push <your-registry>.azurecr.io/graduation-g5-demo:latest
   ```
4. In the Web App **Docker tab**, choose **Azure Container Registry**, select your registry, image `graduation-g5-demo:latest`.

---

## Your live URL

`https://graduation-g5-demo-<your-initials>.azurewebsites.net`

Save that link — it's what you show in your demo.
