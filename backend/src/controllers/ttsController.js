import axios from 'axios';
import AppError from '../utils/AppError.js';
import catchAsync from '../utils/catchAsync.js';

export const genrateTts = catchAsync(async (req, res) => {
  try {
    console.log("hey here");
    const { text } = req.body;

    console.log("text",text)

    const response = await axios.post("http://localhost:5001/tts", { text }, {
      responseType: "stream",
    });
    console.log("hey here1");

    // Stream audio back to frontend
    res.setHeader("Content-Type", "audio/mpeg");
    console.log("hey here2");

    response.data.pipe(res);
  } catch (err) {
    console.error("TTS error:", err.message);
    res.status(500).json({ error: "TTS service failed" });
  }
});
