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