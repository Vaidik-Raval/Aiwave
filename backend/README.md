# 🎧 AI Wave Podcast - Backend

This is the backend API service for the **AI Wave Podcast** project. It powers podcast content, episodes, user management, and integrates with AI services for content generation and recommendations.

---

## 🚀 Tech Stack

- **Node.js** with Express.js – REST API backend
- **MongoDB** – Data storage
- **JWT Authentication** – Secure user auth
- **dotenv** – Environment variable management
- **Multer** – File upload handling (e.g. podcast audio)
- **OpenAI API** – (Optional) For summaries or title suggestions
- **Python (Flask)** – For Text-to-Speech (TTS) service using gTTS

---

## 📁 Project Structure

/ai-wave-podcast-be
├── controllers/ # Business logic
├── routes/ # API routes
├── models/ # MongoDB schemas
├── middlewares/ # Auth, validation
├── services/ # AI, external integrations
├── tts-python/ # Python-based TTS microservice
├── .env
├── app.js
└── README.md

---

## 🧠 Python TTS Service (Flask + gTTS)

This is a microservice that converts text to speech and returns an MP3 file.

### `tts-python/app.py`

```python
from flask import Flask, request, send_file
from gtts import gTTS
import uuid
import os

app = Flask(__name__)
AUDIO_DIR = "audio"
os.makedirs(AUDIO_DIR, exist_ok=True)

@app.route("/tts", methods=["POST"])
def tts():
    text = request.json.get("text", "")
    filename = f"{uuid.uuid4().hex}.mp3"
    filepath = os.path.join(AUDIO_DIR, filename)

    tts = gTTS(text=text, lang='en')
    tts.save(filepath)
    return send_file(filepath, mimetype="audio/mpeg", as_attachment=False)

if __name__ == "__main__":
    app.run(port=5001)
