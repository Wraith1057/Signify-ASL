# 🤟 Signify - Real-Time ASL Recognition System

![Python](https://img.shields.io/badge/Python-3.10+-blue)
![Flask](https://img.shields.io/badge/Flask-Web_App-green)
![TensorFlow](https://img.shields.io/badge/TensorFlow-Deep_Learning-orange)
![MediaPipe](https://img.shields.io/badge/MediaPipe-Hand_Tracking-red)
![OpenCV](https://img.shields.io/badge/OpenCV-Computer_Vision-purple)

Signify is a Real-Time American Sign Language (ASL) Alphabet Recognition and Voice Conversion System designed to bridge communication gaps between Deaf, Blind, and Hearing individuals.

The system uses Computer Vision, Machine Learning, and Accessibility Technologies to recognize ASL hand gestures in real time and convert them into readable text and audible speech.

Unlike hardware-based solutions that require special gloves or sensors, Signify works using only a standard webcam, making it affordable, accessible, and easy to deploy.

---

## ✨ Key Features

### 🤟 Real-Time ASL Recognition

* Detects hand gestures using MediaPipe Hand Tracking.
* Extracts 21 hand landmarks.
* Recognizes ASL alphabets in real time.

### 🔊 Text-to-Speech Conversion

* Converts recognized signs into speech.
* Helps blind users understand signed communication.

### 🎤 Voice-to-Text Support

* Accepts voice input.
* Converts speech into text for deaf users.

### 🧠 Intelligent Word Prediction

* Suggests words based on recognized letters.
* Improves communication speed and accuracy.

### 📊 Confidence Visualization

* Displays prediction confidence graphs.
* Provides transparency and trust in recognition results.

### 🌙 Light & Dark Theme

* User-friendly interface with theme switching.

### 📜 Recognition History

* Maintains a history of recognized gestures.

---

## 🏗️ System Architecture

Input Webcam
↓
MediaPipe Hand Detection
↓
Landmark Extraction (21 Points)
↓
Data Preprocessing
↓
Deep Learning Model
↓
ASL Prediction
↓
Text Generation
↓
Text-to-Speech / Voice-to-Text
↓
User Interface

---

## 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3
* JavaScript
* Bootstrap 5
* Chart.js

### Backend

* Python
* Flask

### Machine Learning

* TensorFlow / Keras
* MediaPipe
* OpenCV
* NumPy

### Accessibility

* Speech Synthesis API
* Speech Recognition API

---

## 📂 Project Structure

```text
SIGNIFY_ASL-MAIN/
│
├── data/
├── static/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── main.js
│
├── templates/
│   ├── index.html
│   └── layout.html
│
├── app.py
├── model.py
├── Data_preprocessing.py
├── final_model.h5
├── asl_data_augmented.pickle
├── requirements.txt
└── README.md
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/Wraith1057/Signify-ASL.git
cd Signify-ASL
```

### Create Virtual Environment

```bash
python -m venv venv
```

### Activate Virtual Environment

Windows:

```bash
venv\Scripts\activate
```

Linux/macOS:

```bash
source venv/bin/activate
```

### Install Dependencies

```bash
pip install -r requirements.txt
```

---

## ▶️ Running the Application

```bash
python app.py
```

Open your browser and visit:

```text
http://127.0.0.1:5000
```

---

## 🧠 How It Works

1. Webcam captures hand gestures.
2. MediaPipe extracts 21 hand landmarks.
3. Landmark data is processed and normalized.
4. Trained Deep Learning model predicts the ASL character.
5. Prediction is displayed on screen.
6. Optional speech output converts text into voice.
7. Confidence graphs provide prediction transparency.

---

## 📊 Core Technologies

| Technology       | Purpose                      |
| ---------------- | ---------------------------- |
| MediaPipe        | Hand landmark detection      |
| OpenCV           | Image processing             |
| TensorFlow/Keras | Model training and inference |
| Flask            | Backend web server           |
| Chart.js         | Confidence visualization     |
| JavaScript       | Interactive frontend         |

---

## 🎯 Applications

* Assistive communication tools
* Accessibility solutions
* Educational platforms
* Sign language learning
* Human-computer interaction research

---

## 🔮 Future Improvements

* Sentence-level recognition
* Real-time word formation
* Mobile application support
* Multi-language support
* Cloud deployment
* Improved gesture vocabulary

---

## ⭐ Contributing

Contributions, feature requests, and suggestions are welcome.

Feel free to fork the repository and submit a pull request.

---

## 📄 License

This project is available for educational and research purposes.
