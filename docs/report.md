# Technical Report — Graduation Project G5

**Real-Time Traffic / Safety Object Detection System**  
Parts 1–4 complete.  
Course: DEPI 5 | Team G5

---

## 1. Overview

This pipeline detects traffic-related objects — cars, buses, trucks, motorcycles,
bicycles, pedestrians, traffic lights, and stop signs — in images and video using
**YOLO11s** (COCO-pretrained). It produces annotated images/videos plus structured
detection results (CSV), and provides a Streamlit demo interface with optional
Azure deployment.

The work is split into four stages:

| Part | Stage | Status | Summary |
|------|-------|--------|---------|
| 1 | Data & preprocessing | Done | BDD100K analysis, color-space/resizing/normalization, YOLO-format conversion, frame extraction |
| 2 | Model & inference | Done | YOLO11s load, selected-class filtering, box/label drawing, image & video run |
| 3 | Evaluation | Pending (teammate) | Precision, recall, mAP@0.5, confusion matrix, FP/FN analysis |
| 4 | Docs & deliverables | Done (this report) | Architecture diagram, README, demo app, Azure deployment |

---

## 2. Architecture

The end-to-end flow:

```
[Dataset / upload] → [Preprocess] → [YOLO inference] → [Annotated output + CSV]
```

1. **Data & preprocessing** — BDD100K (Supervisely format): dimension & color-space
   analysis (BGR/RGB/HSV/grayscale), letterbox resizing, normalization, video frame
   extraction, annotation conversion to YOLO format with train/val split.
2. **Model & inference** — load YOLO11s (COCO), filter to 8 traffic classes,
   draw boxes + labels on images/video, export CSV with box coordinates & confidence.
3. **Evaluation** (planned) — precision/recall/mAP@0.5, confusion matrix, FP/FN analysis
   with example images.
4. **Docs & deliverables** — architecture diagram, technical documentation, README,
   demo GIF/video, Streamlit/Gradio interface, optional Azure deployment.

See `docs/architecture.png` for the component diagram.

---

## 3. Detection configuration

| Parameter | Value |
|-----------|-------|
| Model | `yolo11s.pt` (Ultralytics, COCO-pretrained) |
| Input size | 960 px |
| Confidence threshold | 0.35 |
| NMS IoU threshold | 0.5 |
| Classes | person, bicycle, car, motorcycle, bus, truck, traffic light, stop sign |

> **Note:** the COCO-pretrained model has no `rider` class, and `stop sign` is used
> as the closest match for traffic signs. Fine-tuning on BDD100K would remove these
> limitations (future work).

COCO class ids used: person=0, bicycle=1, car=2, motorcycle=3, bus=5, truck=7,
traffic light=9, stop sign=11.

---

## 4. Results

Sample outputs are committed under `outputs/`:

- `sample_detections (1).png` — annotated image from the demo
- `demo (1).gif` — annotated video / GIF
- `detected_video (1).mp4` — full annotated video
- `detections (1).csv` / `video_detections (1).csv` — structured per-frame results

Quantitative evaluation metrics (precision, recall, mAP@0.5, confusion matrix) will
be filled in by the teammate completing Part 3, and reported here once available.

### Data analysis (Part 1 artifacts)

Committed under `data/`:

- `image_stats.csv` — per-image dimension and statistics
- `color_spaces.png` — BGR / RGB / HSV / grayscale analysis
- `histograms.png` — pixel intensity histograms
- `class_distribution.png` — class balance across the sample
- `preprocessing_demo.png` — before/after preprocessing example

---

## 5. Demo interface (Step 4)

A Streamlit web app at `app/streamlit_app.py` runs detection on uploaded images or
short video clips, shows annotated results in the browser, and offers CSV download.

### Local run

```bash
pip install -r requirements.txt
streamlit run app/streamlit_app.py
```

Controls match Part 2 defaults (conf=0.35, IoU=0.5, size=960) and can be tuned from
the sidebar.

### Deployment

See `docs/AZURE_DEPLOYMENT.md` for deploying to Azure App Service (Windows container)
using your education benefits — includes Dockerfile, `startup.txt`, and the exact
`az` CLI commands.

---

## 6. Project structure

```
Graduation-Project-G5/
├── README.md
├── requirements.txt
├── .gitignore
├── app/
│   └── streamlit_app.py          # Step 4 demo interface
├── data/                         # analysis artifacts (not committed)
├── docs/
│   ├── architecture.png          # component diagram
│   ├── report.md                 # this document
│   └── AZURE_DEPLOYMENT.md       # Azure deployment guide
├── notebooks/                    # Colab notebooks (Part 1 & Part 2)
├── outputs/                      # sample detections, GIFs, CSVs
└── src/
    ├── preprocess.py             # Part 1 (planned port from notebook)
    ├── detect.py                 # Part 2 (planned port from notebook)
    ├── evaluate.py               # Part 3 (pending teammate)
    └── utils.py
```

### What is / isn't committed

- **Committed:** source, docs, requirements, README, sample outputs
- **Not committed (gitignored):** `data/*`, `*.mp4`/`*.avi`/`*.mov`, model weights
  (`*.pt`, `*.pth`, `*.onnx`), Python cache/venv, Jupyter checkpoints, `.env`, YOLO
  `runs/`

The dataset is not stored in the repo. Download the BDD100K sample (~88 MB) from
[Dataset Ninja](https://datasetninja.com) and extract it into `data/bdd100k_sample/`.
BDD100K is released by UC Berkeley under its own license — check the terms before
redistributing.

---

## 7. Team roles

| Part | Stage | Owner |
|------|-------|-------|
| 1 | Data & preprocessing | Team member 1 |
| 2 | Model & inference | Team member 2 |
| 3 | Evaluation | Team member 3 (pending push) |
| 4 | Docs & deliverables | This member (Step 4 owner) |

---

## 8. References

- [BDD100K dataset (UC Berkeley)](https://www.vis.xyz/bdd100k/)
- [Ultralytics YOLO](https://github.com/ultralytics/ultralytics)
- [Dataset Ninja — BDD100K Supervisely format](https://datasetninja.com)
- [Streamlit](https://streamlit.io)
- [Azure App Service](https://learn.microsoft.com/azure/app-service)
