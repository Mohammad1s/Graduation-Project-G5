"""
Real-Time Traffic / Safety Object Detection — Streamlit Demo (Step 4)

Runs YOLO11s (COCO-pretrained) on uploaded images / video frames,
filtered to the 8 traffic classes used in Parts 1-2.

Local run:
    pip install -r requirements.txt
    streamlit run app/streamlit_app.py

Azure (App Service / Container Apps):
    see docs/AZURE_DEPLOYMENT.md
"""

import csv
import io
import os
from pathlib import Path

import cv2
import numpy as np
import streamlit as st
from PIL import Image
from ultralytics import YOLO

# --------------------------------------------------------------------------
# Config (single source of truth — matches README "Detection configuration")
# --------------------------------------------------------------------------
MODEL_NAME = os.environ.get("YOLO_MODEL", "yolo11s.pt")
DEFAULT_IMGSZ = 960
DEFAULT_CONF = 0.35
DEFAULT_IOU = 0.5

# COCO ids: person=0, bicycle=1, car=2, motorcycle=3, bus=5, truck=7,
#           traffic light=9, stop sign=11
TRAFFIC_CLASS_NAMES = [
    "person", "bicycle", "car", "motorcycle",
    "bus", "truck", "traffic light", "stop sign",
]
CLASS_COLORS_BGR = {
    "person": (0, 0, 255),
    "bicycle": (255, 0, 0),
    "car": (0, 255, 0),
    "motorcycle": (255, 255, 0),
    "bus": (255, 0, 255),
    "truck": (0, 255, 255),
    "traffic light": (0, 165, 255),
    "stop sign": (128, 0, 255),
}

APP_DIR = Path(__file__).resolve().parent
REPO_ROOT = APP_DIR.parent
SAMPLE_IMAGE = REPO_ROOT / "outputs" / "sample_detections (1).png"


# --------------------------------------------------------------------------
# Model (cached — load once per process)
# --------------------------------------------------------------------------
@st.cache_resource(show_spinner="Loading YOLO11s model (first run downloads weights)…")
def load_model(name: str = MODEL_NAME) -> YOLO:
    return YOLO(name)


def class_ids_for(names: list[str]) -> list[int]:
    model_names = load_model().names  # {id: name}
    inv = {v: k for k, v in model_names.items()}
    return [inv[n] for n in names if n in inv]


# --------------------------------------------------------------------------
# Detection helpers
# --------------------------------------------------------------------------
def run_detection(model: YOLO, img_bgr: np.ndarray, conf: float, iou: float, imgsz: int):
    """Run detection on one BGR image. Returns (annotated_bgr, rows)."""
    allowed_ids = class_ids_for(TRAFFIC_CLASS_NAMES)
    results = model.predict(
        img_bgr, conf=conf, iou=iou, imgsz=imgsz, classes=allowed_ids, verbose=False
    )[0]

    annotated = img_bgr.copy()
    rows = []
    names = model.names
    if results.boxes is None:
        return annotated, rows

    for box in results.boxes:
        cls_id = int(box.cls[0])
        cls_name = names[cls_id]
        conf_val = float(box.conf[0])
        x1, y1, x2, y2 = map(int, box.xyxy[0].tolist())
        color = CLASS_COLORS_BGR.get(cls_name, (0, 255, 0))
        cv2.rectangle(annotated, (x1, y1), (x2, y2), color, 2)
        label = f"{cls_name} {conf_val:.2f}"
        (tw, th), _ = cv2.getTextSize(label, cv2.FONT_HERSHEY_SIMPLEX, 0.55, 2)
        cv2.rectangle(annotated, (x1, y1 - th - 8), (x1 + tw + 4, y1), color, -1)
        cv2.putText(annotated, label, (x1 + 2, y1 - 4),
                    cv2.FONT_HERSHEY_SIMPLEX, 0.55, (0, 0, 0), 2)
        rows.append({
            "image": "uploaded",
            "class": cls_name,
            "confidence": round(conf_val, 4),
            "x_min": x1, "y_min": y1, "x_max": x2, "y_max": y2,
        })
    return annotated, rows


def rows_to_csv_bytes(rows: list[dict]) -> bytes:
    if not rows:
        return b"image,class,confidence,x_min,y_min,x_max,y_max\n"
    buf = io.StringIO()
    writer = csv.DictWriter(buf, fieldnames=list(rows[0].keys()))
    writer.writeheader()
    writer.writerows(rows)
    return buf.getvalue().encode("utf-8")


def process_image(pil_img: Image.Image, conf: float, iou: float, imgsz: int):
    rgb = np.array(pil_img.convert("RGB"))
    bgr = cv2.cvtColor(rgb, cv2.COLOR_RGB2BGR)
    annotated_bgr, rows = run_detection(load_model(), bgr, conf, iou, imgsz)
    annotated_rgb = cv2.cvtColor(annotated_bgr, cv2.COLOR_BGR2RGB)
    return Image.fromarray(annotated_rgb), rows


def process_video(video_bytes: bytes, conf: float, iou: float, imgsz: int, skip: int, max_frames: int = 450):
    """Detect on uploaded video; returns (annotated_frames_rgb, rows, fps, output_path)."""
    model = load_model()
    allowed_ids = class_ids_for(TRAFFIC_CLASS_NAMES)
    tmp_in = APP_DIR / "_upload.mp4"
    tmp_in.write_bytes(video_bytes)
    cap = cv2.VideoCapture(str(tmp_in))
    fps = cap.get(cv2.CAP_PROP_FPS) or 25.0
    frames_rgb, rows = [], []
    frame_idx = 0
    output_path = APP_DIR / "_output.mp4"
    writer = None
    try:
        while frame_idx < max_frames:
            ok, frame = cap.read()
            if not ok:
                break

            # Skip frames
            if frame_idx % skip != 0:
                frame_idx += 1
                continue

            res = model.predict(frame, conf=conf, iou=iou, imgsz=imgsz,
                                classes=allowed_ids, verbose=False)[0]
            ann = frame.copy()
            if res.boxes is not None:
                for box in res.boxes:
                    cls_id = int(box.cls[0])
                    cls_name = model.names[cls_id]
                    conf_val = float(box.conf[0])
                    x1, y1, x2, y2 = map(int, box.xyxy[0].tolist())
                    color = CLASS_COLORS_BGR.get(cls_name, (0, 255, 0))
                    cv2.rectangle(ann, (x1, y1), (x2, y2), color, 2)
                    cv2.putText(ann, f"{cls_name} {conf_val:.2f}", (x1, max(0, y1 - 5)),
                                cv2.FONT_HERSHEY_SIMPLEX, 0.5, color, 2)
                    rows.append({
                        "image": f"frame_{frame_idx}",
                        "class": cls_name,
                        "confidence": round(conf_val, 4),
                        "x_min": x1, "y_min": y1, "x_max": x2, "y_max": y2,
                    })
            frames_rgb.append(cv2.cvtColor(ann, cv2.COLOR_BGR2RGB))
            if writer is None:
                h, w = ann.shape[:2]
                fourcc = cv2.VideoWriter_fourcc(*'mp4v')
                writer = cv2.VideoWriter(str(output_path), fourcc, fps, (w, h))
            writer.write(ann)
            frame_idx += 1
    finally:
        cap.release()
        if writer is not None:
            writer.release()
        tmp_in.unlink(missing_ok=True)
    return frames_rgb, rows, fps, output_path


# --------------------------------------------------------------------------
# UI
# --------------------------------------------------------------------------
def main() -> None:
    st.set_page_config(page_title="Traffic Object Detection — YOLO11s", page_icon="🚗", layout="wide")
    st.title("🚗 Real-Time Traffic / Safety Object Detection")
    st.caption(
        "YOLO11s (COCO-pretrained) filtered to 8 traffic classes: "
        "person · bicycle · car · motorcycle · bus · truck · traffic light · stop sign."
    )

    # --- sidebar controls (mirror Part 2 defaults) ---
    st.sidebar.header("Detection settings")
    conf = st.sidebar.slider("Confidence threshold", 0.05, 0.95, DEFAULT_CONF, 0.05)
    iou = st.sidebar.slider("NMS IoU threshold", 0.1, 0.9, DEFAULT_IOU, 0.05)
    # Reduced default input size for better performance on B1 plan
    imgsz = st.sidebar.select_slider("Input size (px)", [320, 480, 640, 960, 1280], value=640)
    # Added frame skipping option for video
    frame_skip = st.sidebar.slider("Video frame skipping (process 1 in N)", 1, 10, 5)
    st.sidebar.info(
        "Defaults changed for performance: size=640, skip=5.\n"
        "Lower confidence → more detections.\n"
        "Larger size → better small-object recall, slower."
    )
    st.sidebar.markdown(
        "**Sample output** (from repo `outputs/`) is shown below the tabs\n"
        "so you can verify the pipeline without uploading anything."
    )

    mode = st.radio("Input type", ["Image", "Video"], horizontal=True)

    if mode == "Image":
        uploaded = st.file_uploader("Upload an image (jpg / png / bmp)", type=["jpg", "jpeg", "png", "bmp"])
        if uploaded is None:
            st.info("Upload an image to run detection, or scroll down to see the sample output.")
            return
        pil = Image.open(uploaded)
        col_in, col_out = st.columns(2)
        col_in.subheader("Original")
        col_in.image(pil, use_container_width=True)
        with st.spinner("Running YOLO…"):
            annotated, rows = process_image(pil, conf, iou, imgsz)
        col_out.subheader("Detections")
        col_out.image(annotated, use_container_width=True)
        st.metric("Objects detected", len(rows))
        if rows:
            st.dataframe(rows, use_container_width=True)
            st.download_button("⬇ Download detections CSV", rows_to_csv_bytes(rows),
                                 file_name="detections.csv", mime="text/csv")
        else:
            st.warning("No traffic objects above the confidence threshold. Try lowering it.")

    else:  # Video
        uploaded = st.file_uploader("Upload a video (mp4 / avi / mov)", type=["mp4", "avi", "mov"])
        if uploaded is None:
            st.info("Upload a short clip (≤ ~15s recommended on CPU). Frames are sampled for preview.")
            return
        with st.spinner("Processing video frames…"):
            frames, rows, fps, output_path = process_video(uploaded.read(), conf, iou, imgsz, frame_skip)
        if not frames:
            st.error("Could not read any frames from that video.")
            return
        st.success(f"Processed {len(frames)} frames @ {fps:.1f} fps · {len(rows)} total detections")
        # preview strip: first + middle + last frame
        preview = [frames[0], frames[len(frames) // 2], frames[-1]]
        cols = st.columns(len(preview))
        for col, fr in zip(cols, preview):
            col.image(fr, use_container_width=True)
        # download annotated video
        if output_path.exists():
            st.download_button(
                "⬇ Download annotated video (MP4)",
                data=output_path.read_bytes(),
                file_name="annotated_output.mp4",
                mime="video/mp4",
            )
        if rows:
            st.dataframe(rows[:200], use_container_width=True)
            st.download_button("⬇ Download all detections CSV", rows_to_csv_bytes(rows),
                                 file_name="video_detections.csv", mime="text/csv")

    # --- bundled sample output (always visible) ---
    st.divider()
    st.subheader("Sample output from the repo")
    if SAMPLE_IMAGE.exists():
        st.image(str(SAMPLE_IMAGE), caption="outputs/sample_detections (1).png — Part 2 result")
    else:
        st.caption("No bundled sample found in outputs/ — the pipeline above still works on uploads.")


if __name__ == "__main__":
    main()
