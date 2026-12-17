const pptx = require('pptxgenjs');
const pres = new pptx();
pres.layout = 'LAYOUT_16x9';

const THEME = {
  name: 'DepiTheme',
  headFontFace: 'Arial',
  bodyFontFace: 'Arial',
  colors: {
    dk1: '1E2761',
    lt1: 'FFFFFF',
    dk2: '212121',
    lt2: 'F2F2F2',
    accent1: '028090',
    accent2: 'F96167',
  }
};

pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };

const baseDir = 'D:/DEPI 5/PROJECTS/Graduation-Project-G5/.claude/worktrees/frosty-bouman-2c9e61';
const archPath = `${baseDir}/docs/architecture.png`;
const prepPath = `${baseDir}/data/preprocessing_demo.png`;
const distPath = `${baseDir}/data/class_distribution.png`;
const samplePath = `${baseDir}/outputs/sample_detections (1).png`;

// Helper: Header & Footer with DEPI Branding
function addHeaderFooter(slide, titleText) {
  // Header title
  slide.addText(titleText, {
    x: 0.8, y: 0.4, w: 8.5, h: 0.8,
    fontSize: 28, bold: true, color: THEME.colors.dk1
  });
  // Top-right DEPI text badge
  slide.addText('DEPI | Graduation Project', {
    x: 9.5, y: 0.4, w: 3.3, h: 0.5,
    fontSize: 12, bold: true, color: THEME.colors.accent1, align: 'right'
  });
  // Footer text
  slide.addText('Group G5 • Traffic / Safety Detection • YOLO11s & Azure', {
    x: 0.8, y: 7.0, w: 10, h: 0.3,
    fontSize: 10, color: '888888'
  });
}

// --- Slide 1: Title ---
const slide1 = pres.addSlide();
slide1.background = { color: THEME.colors.dk1 };

slide1.addText('Digital Egypt Pioneers Initiative (DEPI)', {
  x: 1.0, y: 1.8, w: 11.3, h: 0.6,
  fontSize: 22, bold: true, color: THEME.colors.accent1, align: 'center'
});
slide1.addText('Graduation Project — Group G5', {
  x: 1.0, y: 2.5, w: 11.3, h: 0.5,
  fontSize: 18, color: 'CADCFC', align: 'center'
});
slide1.addText('Real-Time Traffic & Safety Object Detection', {
  x: 1.0, y: 3.2, w: 11.3, h: 1.2,
  fontSize: 40, bold: true, color: THEME.colors.lt1, align: 'center'
});
slide1.addText('YOLO11s Pipeline, Streamlit Interactive UI & Azure Cloud Deployment', {
  x: 1.0, y: 4.5, w: 11.3, h: 0.6,
  fontSize: 18, color: 'E0E0E0', align: 'center'
});
slide1.addText('Ministry of Communications and Information Technology (MCIT) Egypt', {
  x: 1.0, y: 6.2, w: 11.3, h: 0.5,
  fontSize: 12, color: 'A0A0A0', align: 'center'
});

// --- Slide 2: Executive Summary & Overview ---
const slide2 = pres.addSlide();
addHeaderFooter(slide2, 'Executive Summary & Project Objectives');

slide2.addShape(pres.ShapeType.rect, {
  x: 0.8, y: 1.5, w: 3.6, h: 5.0, fill: { color: 'F5F7FA' }, line: { color: 'E2E8F0', width: 1 }
});
slide2.addText('The Challenge', { x: 1.0, y: 1.7, w: 3.2, h: 0.4, fontSize: 18, bold: true, color: THEME.colors.dk1 });
slide2.addText('• Urban traffic congestion & road safety hazards require intelligent monitoring.\n• Legacy systems lack real-time multi-class granularity.\n• Need an automated edge/cloud-ready system detecting vehicles and vulnerable pedestrians.', {
  x: 1.0, y: 2.2, w: 3.2, h: 4.0, fontSize: 13, color: THEME.colors.dk2, bullet: true, paraSpaceAfter: 8
});

slide2.addShape(pres.ShapeType.rect, {
  x: 4.8, y: 1.5, w: 3.6, h: 5.0, fill: { color: 'F5F7FA' }, line: { color: 'E2E8F0', width: 1 }
});
slide2.addText('The Solution', { x: 5.0, y: 1.7, w: 3.2, h: 0.4, fontSize: 18, bold: true, color: THEME.colors.dk1 });
slide2.addText('• State-of-the-art YOLO11s architecture tuned for road domains.\n• Filtered 8 critical traffic classes.\n• Sub-second batch & stream inference.\n• Structured data export (CSV) for downstream analytics & alert systems.', {
  x: 5.0, y: 2.2, w: 3.2, h: 4.0, fontSize: 13, color: THEME.colors.dk2, bullet: true, paraSpaceAfter: 8
});

slide2.addShape(pres.ShapeType.rect, {
  x: 8.8, y: 1.5, w: 3.7, h: 5.0, fill: { color: 'F5F7FA' }, line: { color: 'E2E8F0', width: 1 }
});
slide2.addText('Key Deliverables', { x: 9.0, y: 1.7, w: 3.3, h: 0.4, fontSize: 18, bold: true, color: THEME.colors.dk1 });
slide2.addText('• Data pipeline for BDD100K.\n• Standalone detection CLI & Colab notebooks.\n• Interactive Streamlit dashboard.\n• Fully containerized Docker image running on Azure App Service.', {
  x: 9.0, y: 2.2, w: 3.3, h: 4.0, fontSize: 13, color: THEME.colors.dk2, bullet: true, paraSpaceAfter: 8
});

// --- Slide 3: Architecture ---
const slide3 = pres.addSlide();
addHeaderFooter(slide3, 'End-to-End System Architecture');
slide3.addImage({ path: archPath, x: 0.8, y: 1.4, w: 7.2, h: 5.2 });

slide3.addShape(pres.ShapeType.rect, {
  x: 8.3, y: 1.4, w: 4.2, h: 5.2, fill: { color: 'F8FAFC' }, line: { color: 'CBD5E1', width: 1 }
});
slide3.addText('Four Pipeline Stages', { x: 8.5, y: 1.6, w: 3.8, h: 0.4, fontSize: 16, bold: true, color: THEME.colors.dk1 });
slide3.addText('1. Data Preparation:\n   BDD100K Supervisely labels converted to YOLO format; letterbox resizing & color-space normalization.\n\n2. Model Inference:\n   YOLO11s neural backbone; filtered NMS and multi-scale prediction.\n\n3. Evaluation & Metrics:\n   Precision, Recall, mAP@0.5 validation.\n\n4. Deployment & UI:\n   Streamlit GUI wrapped in Linux Docker and hosted on Azure Cloud.', {
  x: 8.5, y: 2.1, w: 3.8, h: 4.3, fontSize: 12, color: THEME.colors.dk2, paraSpaceAfter: 6
});

// --- Slide 4: Data Preprocessing ---
const slide4 = pres.addSlide();
addHeaderFooter(slide4, 'Dataset Pipeline & Preprocessing (BDD100K)');
slide4.addImage({ path: prepPath, x: 0.8, y: 1.5, w: 5.8, h: 3.2 });
slide4.addImage({ path: distPath, x: 6.9, y: 1.5, w: 5.6, h: 3.2 });

slide4.addShape(pres.ShapeType.rect, {
  x: 0.8, y: 4.9, w: 11.7, h: 1.9, fill: { color: 'F1F5F9' }, line: { color: 'CBD5E1', width: 1 }
});
slide4.addText('Data Pipeline Highlights', { x: 1.0, y: 5.0, w: 11.3, h: 0.35, fontSize: 15, bold: true, color: THEME.colors.dk1 });
slide4.addText('• BDD100K Dataset: Real-world diverse driving conditions (day, night, rainy, highway, urban streets).\n• Supervisely Conversion: Parsed complex JSON polygons/boxes into standardized normalized YOLO TXT labels.\n• Letterbox Resizing: Maintained aspect ratios at 960px without distortion; padded boundaries.\n• Class Balancing: Identified high car/person dominance; fine-tuned confidence thresholds to safeguard smaller classes.', {
  x: 1.0, y: 5.4, w: 11.3, h: 1.3, fontSize: 12, color: THEME.colors.dk2, bullet: true, paraSpaceAfter: 4
});

// --- Slide 5: Model Details ---
const slide5 = pres.addSlide();
addHeaderFooter(slide5, 'YOLO11s Detection Model Specifications');

slide5.addShape(pres.ShapeType.rect, {
  x: 0.8, y: 1.5, w: 5.6, h: 5.2, fill: { color: 'F8FAFC' }, line: { color: 'E2E8F0', width: 1 }
});
slide5.addText('Hyperparameter Configuration', { x: 1.1, y: 1.7, w: 5.0, h: 0.4, fontSize: 16, bold: true, color: THEME.colors.dk1 });
slide5.addTable([
  [{ text: 'Parameter', options: { bold: true, fill: '1E2761', color: 'FFFFFF' } }, { text: 'Value', options: { bold: true, fill: '1E2761', color: 'FFFFFF' } }, { text: 'Purpose', options: { bold: true, fill: '1E2761', color: 'FFFFFF' } }],
  ['Architecture', 'YOLO11s (Small)', 'Optimized speed/accuracy balance'],
  ['Input Resolution', '960 × 960 px', 'Higher detail for small traffic signs'],
  ['Confidence (conf)', '0.35', 'Filters noisy false positives'],
  ['IoU Threshold', '0.50', 'NMS overlap suppression'],
  ['Weight Checkpoint', 'yolo11s.pt', 'Pretrained COCO baseline']
], { x: 1.0, y: 2.3, w: 5.2, colW: [1.6, 1.4, 2.2], fontSize: 11, border: { pt: 0.5, color: 'CBD5E1' } });

slide5.addShape(pres.ShapeType.rect, {
  x: 6.8, y: 1.5, w: 5.7, h: 5.2, fill: { color: 'F8FAFC' }, line: { color: 'E2E8F0', width: 1 }
});
slide5.addText('Target Traffic Classes (8 Filtered)', { x: 7.1, y: 1.7, w: 5.0, h: 0.4, fontSize: 16, bold: true, color: THEME.colors.dk1 });
slide5.addText('1. Person: Pedestrians, road workers, crossing children\n2. Bicycle: Cyclists on roads and lanes\n3. Car: Standard passenger vehicles and taxis\n4. Motorcycle: High-speed two-wheelers\n5. Bus: Public transport and school buses\n6. Truck: Cargo and delivery vehicles\n7. Traffic Light: Signal status & intersection awareness\n8. Stop Sign: Regulatory stop enforcement', {
  x: 7.1, y: 2.3, w: 5.0, h: 4.2, fontSize: 13, color: THEME.colors.dk2, paraSpaceAfter: 8
});

// --- Slide 6: Streamlit Interactive Demo UI ---
const slide6 = pres.addSlide();
addHeaderFooter(slide6, 'Interactive Web Application (Streamlit)');
slide6.addImage({ path: samplePath, x: 0.8, y: 1.5, w: 7.0, h: 4.3 });

slide6.addShape(pres.ShapeType.rect, {
  x: 8.1, y: 1.5, w: 4.4, h: 5.2, fill: { color: 'F8FAFC' }, line: { color: 'CBD5E1', width: 1 }
});
slide6.addText('User Interface Features', { x: 8.3, y: 1.7, w: 4.0, h: 0.4, fontSize: 16, bold: true, color: THEME.colors.dk1 });
slide6.addText('• Dual-Mode Input: Full support for both static image upload and video files (MP4/AVI).\n• Dynamic Sliders: Real-time controls for confidence threshold, NMS IoU, and input image resolution.\n• Side-by-Side Comparison: Visualizes original vs. annotated output.\n• Detection Dataframe: Tabular display of bounding box coordinates (xyxy), class name, and confidence scores.\n• CSV Export: Instant one-click download of all detections.', {
  x: 8.3, y: 2.2, w: 4.0, h: 4.3, fontSize: 12, color: THEME.colors.dk2, bullet: true, paraSpaceAfter: 8
});

// --- Slide 7: Technical Stack ---
const slide7 = pres.addSlide();
addHeaderFooter(slide7, 'Comprehensive Technology Stack');

const cards = [
  { title: 'Computer Vision & AI', content: '• Ultralytics YOLO11s\n• OpenCV (Headless)\n• PyTorch runtime\n• Pillow & NumPy', x: 0.8, y: 1.5 },
  { title: 'Web Framework', content: '• Streamlit (Python)\n• Dynamic UI Widgets\n• CSV & Dataframe Engine\n• Caching (@st.cache_resource)', x: 6.8, y: 1.5 },
  { title: 'Containerization', content: '• Docker Linux Containers\n• python:3.11-slim base\n• Multi-layer caching\n• System GL/X11 dependencies', x: 0.8, y: 4.2 },
  { title: 'Cloud Infrastructure', content: '• Azure App Service (Linux)\n• Basic B1 Plan (Students)\n• Docker Hub Container Registry\n• Environment Configuration', x: 6.8, y: 4.2 }
];

cards.forEach(c => {
  slide7.addShape(pres.ShapeType.rect, {
    x: c.x, y: c.y, w: 5.7, h: 2.4, fill: { color: 'F8FAFC' }, line: { color: 'CBD5E1', width: 1 }
  });
  slide7.addText(c.title, { x: c.x + 0.3, y: c.y + 0.2, w: 5.1, h: 0.35, fontSize: 16, bold: true, color: THEME.colors.dk1 });
  slide7.addText(c.content, { x: c.x + 0.3, y: c.y + 0.65, w: 5.1, h: 1.6, fontSize: 12, color: THEME.colors.dk2 });
});

// --- Slide 8: Azure Deployment Workflow ---
const slide8 = pres.addSlide();
addHeaderFooter(slide8, 'Azure Cloud Deployment Workflow');

const steps = [
  { num: '01', title: 'Containerize App', desc: 'Package Streamlit, dependencies, and headless OpenCV into a Linux Dockerfile.' },
  { num: '02', title: 'Push to Docker Hub', desc: 'Tag image (imohammads/graduation-g5-demo) and push layers to public registry.' },
  { num: '03', title: 'Create Azure Web App', desc: 'Deploy Azure App Service (Linux B1) linked to the Docker Hub image repository.' },
  { num: '04', title: 'Portal Configuration', desc: 'Map WEBSITES_PORT=8501 and startup time limits for seamless cloud booting.' }
];

steps.forEach((s, i) => {
  const x = 0.8 + i * 2.95;
  slide8.addShape(pres.ShapeType.rect, {
    x: x, y: 1.8, w: 2.8, h: 4.6, fill: { color: 'F1F5F9' }, line: { color: 'CBD5E1', width: 1 }
  });
  slide8.addText(s.num, { x: x + 0.2, y: 2.0, w: 2.4, h: 0.6, fontSize: 28, bold: true, color: THEME.colors.accent1 });
  slide8.addText(s.title, { x: x + 0.2, y: 2.7, w: 2.4, h: 0.5, fontSize: 15, bold: true, color: THEME.colors.dk1 });
  slide8.addText(s.desc, { x: x + 0.2, y: 3.3, w: 2.4, h: 2.8, fontSize: 12, color: THEME.colors.dk2 });
});

// --- Slide 9: Deployment Challenges & Engineering Solutions ---
const slide9 = pres.addSlide();
addHeaderFooter(slide9, 'Key Troubleshooting & Solutions');

slide9.addTable([
  [
    { text: 'Encountered Issue', options: { bold: true, fill: '1E2761', color: 'FFFFFF' } },
    { text: 'Root Cause', options: { bold: true, fill: '1E2761', color: 'FFFFFF' } },
    { text: 'Engineering Resolution', options: { bold: true, fill: '1E2761', color: 'FFFFFF' } }
  ],
  [
    'OS Container Mismatch',
    'Base image configured for Windows Server Core on Linux App Plan',
    'Switched Dockerfile to python:3.11-slim Linux environment'
  ],
  [
    'Port 80/8080 Routing Failure',
    'Azure App Service probes port 80 by default; Streamlit runs on 8501',
    'Set application setting WEBSITES_PORT=8501 in Azure Configuration'
  ],
  [
    'Container Startup Timeout',
    'YOLO model weight download and slow container pull caused cold-start timeout',
    'Added WEBSITES_CONTAINER_START_TIME_LIMIT=1800 (30 min grace)'
  ],
  [
    'Missing OpenCV Shared Libs',
    'ImportError: libGL.so.1 / libxcb.so.1 in minimal Debian slim image',
    'Switched to opencv-python-headless & installed libgl1, libglib2.0-0, libxcb1'
  ],
  [
    'Bandwidth Quota Limitations',
    'Repeated 3GB+ Docker rebuilds exhausting student internet quota',
    'Created Dockerfile.fix minimal overlay layer saving ~90% rebuild bandwidth'
  ]
], { x: 0.8, y: 1.6, w: 11.7, colW: [3.2, 4.2, 4.3], fontSize: 11, border: { pt: 0.5, color: 'CBD5E1' } });

// --- Slide 10: Financial & Resource Governance ---
const slide10 = pres.addSlide();
addHeaderFooter(slide10, 'Cost Management & Lifecycle Governance');

slide10.addShape(pres.ShapeType.rect, {
  x: 0.8, y: 1.6, w: 5.6, h: 5.0, fill: { color: 'F8FAFC' }, line: { color: 'CBD5E1', width: 1 }
});
slide10.addText('Azure for Students Optimization', { x: 1.1, y: 1.8, w: 5.0, h: 0.4, fontSize: 16, bold: true, color: THEME.colors.dk1 });
slide10.addText('• $100 Credit Protection: Free student credits burn quickly if instances run 24/7 unmonitored.\n• Basic B1 Tier Selection: 1 Core, 1.75 GB RAM is sufficient for CPU inference and demo testing.\n• On-Demand Execution: Toggle the Web App "Stop" state when not actively testing or presenting.\n• Auto-Tear Down Strategy: Full resource group deletion (rg-graduation-g5) immediately removes all incurring billing.', {
  x: 1.1, y: 2.4, w: 5.0, h: 4.0, fontSize: 13, color: THEME.colors.dk2, bullet: true, paraSpaceAfter: 10
});

slide10.addShape(pres.ShapeType.rect, {
  x: 6.8, y: 1.6, w: 5.7, h: 5.0, fill: { color: 'F8FAFC' }, line: { color: 'CBD5E1', width: 1 }
});
slide10.addText('Resource Group Cleanup Protocol', { x: 7.1, y: 1.8, w: 5.0, h: 0.4, fontSize: 16, bold: true, color: THEME.colors.dk1 });
slide10.addText('1. Stop App Instance:\n   Overview → Stop (halts compute billing instantly).\n\n2. Resource Group Deletion:\n   Navigate to rg-graduation-g5 → Click "Delete resource group".\n\n3. Single-Action Teardown:\n   Removes App Service Plan, Web App, storage blobs, and linked networks with zero orphaned charges.\n\n4. Verified Zero-Balance Drain:\n   Ensures student education credit lasts across semester milestones.', {
  x: 7.1, y: 2.4, w: 5.0, h: 4.0, fontSize: 13, color: THEME.colors.dk2, paraSpaceAfter: 8
});

// --- Slide 11: Team Collaboration & Roadmap ---
const slide11 = pres.addSlide();
addHeaderFooter(slide11, 'Project Contributions & Future Roadmap');

slide11.addShape(pres.ShapeType.rect, {
  x: 0.8, y: 1.6, w: 5.6, h: 5.0, fill: { color: 'F8FAFC' }, line: { color: 'CBD5E1', width: 1 }
});
slide11.addText('Collaborative Team Roles', { x: 1.1, y: 1.8, w: 5.0, h: 0.4, fontSize: 16, bold: true, color: THEME.colors.dk1 });
slide11.addText('• Part 1 (Data Engineering): Dataset extraction, format conversion (Supervisely → YOLO), preprocessing.\n• Part 2 (Model Development): YOLO11s pipeline setup, multi-frame inference engine, Colab notebooks.\n• Part 3 (Model Evaluation): Quantitative metrics (mAP@0.5, Precision/Recall curves, confusion matrices).\n• Part 4 (Deployment & UI): Streamlit application, Docker containerization, Azure deployment guide & docs.', {
  x: 1.1, y: 2.4, w: 5.0, h: 4.0, fontSize: 13, color: THEME.colors.dk2, bullet: true, paraSpaceAfter: 8
});

slide11.addShape(pres.ShapeType.rect, {
  x: 6.8, y: 1.6, w: 5.7, h: 5.0, fill: { color: 'F8FAFC' }, line: { color: 'CBD5E1', width: 1 }
});
slide11.addText('Future Enhancements', { x: 7.1, y: 1.8, w: 5.0, h: 0.4, fontSize: 16, bold: true, color: THEME.colors.dk1 });
slide11.addText('• Full Dataset Fine-Tuning: Train directly on 100K images to add native "rider" and specialized signs.\n• Live Video Streaming: Integrate RTSP/WebRTC camera feeds for intersection monitoring.\n• Hardware Edge Inference: Deploy via ONNX / TensorRT to NVIDIA Jetson edge devices.\n• Automated Incident Alerts: Trigger automated webhook notifications for traffic congestion and stopped vehicles.', {
  x: 7.1, y: 2.4, w: 5.0, h: 4.0, fontSize: 13, color: THEME.colors.dk2, bullet: true, paraSpaceAfter: 8
});

// --- Slide 12: Q&A ---
const slide12 = pres.addSlide();
slide12.background = { color: THEME.colors.dk1 };

slide12.addText('Questions & Discussion', {
  x: 1.0, y: 2.2, w: 11.3, h: 1.0,
  fontSize: 44, bold: true, color: THEME.colors.lt1, align: 'center'
});
slide12.addText('Thank you for your time and guidance!', {
  x: 1.0, y: 3.3, w: 11.3, h: 0.6,
  fontSize: 22, color: THEME.colors.accent1, align: 'center'
});
slide12.addText('Digital Egypt Pioneers Initiative (DEPI) • Graduation Project G5\nLive Demo & Codebase Available in GitHub Repository', {
  x: 1.0, y: 4.4, w: 11.3, h: 0.8,
  fontSize: 16, color: 'CBD5E1', align: 'center'
});

pres.writeFile({ fileName: 'Graduation-Project-G5-Presentation.pptx' }).then(() => {
  console.log('PPTX created successfully: Graduation-Project-G5-Presentation.pptx');
}).catch(err => {
  console.error('Error generating PPTX:', err);
});
