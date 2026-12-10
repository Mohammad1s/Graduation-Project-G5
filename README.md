# Graduation-Project-G5
# Real-Time Traffic / Safety Object Detection System

A computer-vision pipeline that detects traffic-related objects (cars, buses, trucks, motorcycles, bicycles, pedestrians, traffic lights, stop signs) in images and video using **YOLO**, and produces annotated outputs plus structured detection results.


## Features

- Data preparation for **BDD100K** (Supervisely format): image dimension and color-space analysis (BGR / RGB / HSV / grayscale), letterbox resizing, normalization, video frame extraction
- Conversion of BDD100K annotations to **YOLO format** with a train/val split
- Object detection with a pretrained **YOLO11s** model, filtered to the selected traffic classes
- Bounding boxes and labels drawn on images and video
- Structured results exported to CSV (image/frame, class, confidence, box coordinates)
- Demo GIF / annotated video generation

## Project structure

```
├── README.md
├── requirements.txt
├── .gitignore
├── data/            # not committed, see "Data" below
├── notebooks/       # Colab notebooks (Part 1 and Part 2)
├── src/
│   ├── preprocess.py   # Part 1: analysis, preprocessing, YOLO conversion, frame extraction
│   ├── detect.py       # Part 2: YOLO inference on images and video
│   ├── evaluate.py     # Part 3: metrics (planned)
│   └── utils.py
├── outputs/         # sample detections, GIFs, CSVs
├── docs/
│   ├── architecture.png
│   └── report.md    # technical documentation
└── app/
    ├── streamlit_app.py   # Streamlit demo interface (image/video upload + CSV)
    ├── startup.txt        # launch command for Azure App Service
    └── requirements.txt   # app dependencies (see also root requirements.txt)
```

## Setup

```bash
git clone <repo-url>
cd <repo-folder>
pip install -r requirements.txt
```

Main dependencies: `ultralytics`, `opencv-python`, `numpy`, `pandas`, `matplotlib`, `tqdm`, `imageio`. A GPU is recommended for video (Google Colab T4 works well). `ffmpeg` is used to re-encode output video to H.264.

## Data

The dataset is not stored in this repository.

1. Open [Dataset Ninja](https://datasetninja.com) and search for **BDD100K: Images 100K**.
2. Download the **sample (about 88 MB)** for development, or the full dataset (about 5.4 GB).
3. Extract it into `data/bdd100k_sample/`.

BDD100K is released by UC Berkeley under its own license; check the dataset terms before redistributing.

## Usage

### Command line

```bash
# Part 1: preprocessing
python src/preprocess.py all --data data/bdd100k_sample
python src/preprocess.py frames --video my_video.mp4 --every 10

# Part 2: detection
python src/detect.py images --src data/yolo_dataset/images/val
python src/detect.py video --src my_video.mp4 --seconds 15
```

Results are written to `outputs/`.

### Google Colab

Open the notebooks in `notebooks/` and run them in order:

| Notebook | Purpose |
|---|---|
| `part1_data_preprocessing.ipynb` | Load data, analysis, preprocessing, YOLO conversion, saves a `yolo_dataset.zip` to Drive |
| `part2_model_inference.ipynb` | Loads the YOLO dataset, runs detection on images and video, saves outputs to Drive (set the runtime to GPU) |

## Detection configuration

| Parameter | Value |
|---|---|
| Model | `yolo11s.pt` (COCO pretrained) |
| Input size | 960 |
| Confidence threshold | 0.35 |
| NMS IoU threshold | 0.5 |
| Classes | person, bicycle, car, motorcycle, bus, truck, traffic light, stop sign |

> **Note:** the COCO-pretrained model has no `rider` or `traffic sign` class. `stop sign` is used as the closest available class. Fine-tuning on BDD100K would remove this limitation.

## Results

Sample outputs are in `outputs/` (annotated images, `demo.gif`, `detections.csv`).

Quantitative evaluation (precision, recall, mAP@0.5, confusion matrix) is part of the next stage and will be reported in `docs/report.md`.

## Project status

- [x] Part 1: data and preprocessing
- [x] Part 2: model and inference
- [ ] Part 3: evaluation (precision, recall, mAP@0.5, confusion matrix, FP/FN analysis)
- [x] Part 4: final docs and optional Streamlit / Gradio interface or Azure deployment

## Documentation

- [Architecture diagram](docs/architecture.png)
- [Technical report](docs/report.md)

## Acknowledgements

- [BDD100K](https://www.vis.xyz/bdd100k/) dataset (UC Berkeley)
- [Ultralytics YOLO](https://github.com/ultralytics/ultralytics)
- [Dataset Ninja](https://datasetninja.com) for the Supervisely-format version of the dataset
