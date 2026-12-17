# Evaluation summary

- Model: `yolo11s.pt` | imgsz 960 | images: 201 (val) | rider: `merge` | signs: `False`
- GT boxes per class: {'traffic light': 515, 'car': 1607, 'truck': 92, 'person': 320, 'bus': 39, 'bicycle': 28, 'motorcycle': 8}

## 1. mAP (conf 0.001, NMS IoU 0.6)

| class_name | precision | recall | AP50 | AP50_95 |
|---|---|---|---|---|
| person | 0.767 | 0.487 | 0.557 | 0.253 |
| bicycle | 0.511 | 0.357 | 0.338 | 0.124 |
| car | 0.693 | 0.524 | 0.557 | 0.323 |
| motorcycle | 0.411 | 0.250 | 0.230 | 0.137 |
| bus | 0.443 | 0.487 | 0.470 | 0.365 |
| truck | 0.271 | 0.467 | 0.308 | 0.215 |
| traffic light | 0.553 | 0.233 | 0.275 | 0.107 |
| ALL (mean) | 0.521 | 0.401 | 0.391 | 0.218 |

## 2. Operating point (conf 0.35, IoU 0.5)

| class_name | GT | TP | FP | FN | precision | recall | F1 |
|---|---|---|---|---|---|---|---|
| person | 320 | 134 | 32 | 186 | 0.807 | 0.419 | 0.551 |
| bicycle | 28 | 9 | 7 | 19 | 0.562 | 0.321 | 0.409 |
| car | 1607 | 755 | 273 | 852 | 0.734 | 0.470 | 0.573 |
| motorcycle | 8 | 2 | 2 | 6 | 0.500 | 0.250 | 0.333 |
| bus | 39 | 19 | 19 | 20 | 0.500 | 0.487 | 0.494 |
| truck | 92 | 39 | 86 | 53 | 0.312 | 0.424 | 0.359 |
| traffic light | 515 | 100 | 55 | 415 | 0.645 | 0.194 | 0.299 |
| ALL (micro) | 2609 | 1058 | 474 | 1551 | 0.691 | 0.406 | 0.511 |

## 3. Errors by object size / brightness / density

| slice | group | GT | recall | Dets | precision |
|---|---|---|---|---|---|
| size | large (>96²) | 372 | 0.782 | 452 | 0.637 |
| size | medium (32²-96²) | 901 | 0.604 | 737 | 0.725 |
| size | small (<32²) | 1336 | 0.167 | 343 | 0.688 |
| brightness | bright | 1919 | 0.470 | 1266 | 0.712 |
| brightness | dark | 690 | 0.228 | 266 | 0.590 |
| density | crowded (>=15 GT) | 1922 | 0.395 | 897 | 0.847 |
| density | sparse (<15 GT) | 687 | 0.434 | 635 | 0.469 |

## 4. Top class confusions

| ground truth | predicted as | count |
|---|---|---|
| car | truck | 35 |
| truck | car | 7 |
| car | bus | 3 |
| bus | truck | 2 |
| truck | bus | 2 |
| bus | car | 1 |
| bicycle | motorcycle | 1 |

## 5. Misses and background FPs per class

| class | missed (no detection) | FP on background |
|---|---|---|
| bicycle | 18 | 7 |
| bus | 17 | 14 |
| car | 814 | 265 |
| motorcycle | 6 | 1 |
| person | 186 | 32 |
| traffic light | 415 | 55 |
| truck | 44 | 49 |