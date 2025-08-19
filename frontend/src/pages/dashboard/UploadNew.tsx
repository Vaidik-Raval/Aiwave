import React, { useState, useRef, ChangeEvent, useEffect } from "react";
import { Play, Pause, Upload, Music, Wand2, Image, Mic2 } from "lucide-react";
import axios from "axios";
import { toast } from "react-toastify";
import { PodcastService } from "../../services/podcast";
import { CategoryService } from "../../services/category";

interface VoiceOption {
  id: string;
  name: string;
}

interface Category {
  id: string;
  value: string;
  label: string;
}

const UploadNew = () => {
  const [formData, setFormData] = useState({
    title: "",
    input_text: "",
    category_id: "",
    voice_model: "male1",
    background_music: "",
    is_explicit: false,
    publish_status: "draft",
  });
  const [thumbnail, setThumbnail] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [audioBlob, setaudioBlob] = useState<Blob | null>(null); // store actual blob
  const [isGenerating, setIsGenerating] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setduration] = useState(false);
  const [categories, setcategories] = useState<Category[]>([]);
  const audioRef = useRef<HTMLAudioElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const voices: VoiceOption[] = [
    { id: "male1", name: "James (Male)" },
    { id: "male2", name: "John (Male)" },
    { id: "female1", name: "Emma (Female)" },
    { id: "female2", name: "Sarah (Female)" },
  ];

  // const categories: Category[] = [
  //   { id: "tech", name: "Technology" },
  //   { id: "business", name: "Business" },
  //   { id: "health", name: "Health & Wellness" },
  //   { id: "entertainment", name: "Entertainment" },
  //   { id: "education", name: "Education" },
  // ];

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked =
      type === "checkbox" ? (e.target as HTMLInputElement).checked : undefined;

    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleThumbnailChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setThumbnail(e.target.files[0]);
    }
  };

  const handleGenerate = async () => {
    if (!formData.input_text) {
      toast.error("Please enter podcast script");
      return;
    }

    setIsGenerating(true);
    try {
      // Simulate TTS generation
      // const response = await axios.post('http://localhost:5000/api/v1/generate-tts', {
      //   text: formData.input_text,
      //   voice: formData.voice_model
      // });

      // setPreviewUrl(response.data.audioUrl);

      const res = await fetch(
        "http://localhost:5000/api/v1/podcast/generate-tts",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text: formData.input_text,
            voice: formData.voice_model,
          }),
        }
      );

      const blob = await res.blob();
      setaudioBlob(blob);
      const duration = await getAudioDuration(blob);
      setduration(duration);
      const audioUrl = URL.createObjectURL(blob);
      setPreviewUrl(audioUrl); // for playback

      toast.success("Audio generated successfully!");
    } catch (error) {
      toast.error("Failed to generate audio");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleSubmit = async () => {
    if (!formData.title || !formData.input_text || !formData.category_id) {
      toast.error("Please fill all required fields");
      return;
    }

    const formPayload = new FormData();
    formPayload.append("title", formData.title);
    formPayload.append("input_text", formData.input_text);
    formPayload.append("category_id", formData.category_id);
    formPayload.append("voice_model", formData.voice_model);
    formPayload.append("duration", duration);
    formPayload.append("is_explicit", String(formData.is_explicit));
    formPayload.append("publish_status", formData.publish_status);
    if (thumbnail) formPayload.append("thumbnail", thumbnail);
    if (formData.background_music)
      formPayload.append("background_music", formData.background_music);

    const audioFile = new File([audioBlob], "audio.mp3", {
      type: "audio/mpeg",
    });

    if (audioFile) formPayload.append("audio", audioFile);

    try {
      const response = await PodcastService.create(formPayload);

      toast.success("Podcast uploaded successfully!");
      setFormData({
        title: "",
        input_text: "",
        category_id: "",
        voice_model: "male1",
        background_music: "",
        is_explicit: false,
        publish_status: "draft",
      });
      setPreviewUrl("");
      setThumbnail(null);
      // Redirect or clear form
    } catch (error) {
      toast.error("Failed to upload podcast");
    }
  };

  const getAudioDuration = (blob: Blob): Promise<number> => {
    return new Promise((resolve, reject) => {
      const audio = document.createElement("audio");
      const url = URL.createObjectURL(blob);

      audio.src = url;
      audio.addEventListener("loadedmetadata", () => {
        resolve(audio.duration); // duration in seconds
        URL.revokeObjectURL(url); // cleanup
      });

      audio.addEventListener("error", () => {
        reject(new Error("Failed to load audio"));
      });
    });
  };

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  async function getCategory(): Promise<void> {
    try {
      const response = await CategoryService.list();
      console.log("podcast response", response);
      setcategories(response);
      // handle response if needed
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    getCategory();
  }, []);
  const [generatingTextIndex, setGeneratingTextIndex] = useState(0);
  const generatingMessages = [
    "Generating audio",
    "This might take a while",
    "Please be patient",
  ];

  // Rotate messages every 2.5 seconds when generating
  useEffect(() => {
    if (!isGenerating) return;

    const interval = setInterval(() => {
      setGeneratingTextIndex((prev) => (prev + 1) % generatingMessages.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [isGenerating]);

  return (
    <div className="max-w-4xl w-full  mx-auto p-6 space-y-6 bg-gray-800 rounded-xl">
      <h2 className="text-2xl font-bold text-white">Create New Podcast</h2>

      {/* Title */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-300">
          Title*
        </label>
        <input
          name="title"
          value={formData.title}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white"
          placeholder="Enter podcast title"
          required
        />
      </div>

      {/* Script */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-300">
          Script*
        </label>
        <textarea
          name="input_text"
          value={formData.input_text}
          onChange={handleChange}
          className="w-full h-48 px-4 py-2 rounded-lg bg-gray-700 text-white"
          placeholder="Enter your podcast script here..."
          required
        />
      </div>

      {/* Thumbnail Upload */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-300">
          Thumbnail
        </label>
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex items-center gap-2 px-4 py-2 bg-gray-700 rounded-lg hover:bg-gray-600"
          >
            <Image className="w-5 h-5" />
            {thumbnail ? thumbnail.name : "Upload Thumbnail"}
          </button>
          <input
            type="file"
            ref={fileInputRef}
            onChange={handleThumbnailChange}
            accept="image/*"
            className="hidden"
          />
          {thumbnail && (
            <div className="w-16 h-16 rounded-lg overflow-hidden">
              <img
                src={URL.createObjectURL(thumbnail)}
                alt="Thumbnail preview"
                className="w-full h-full object-cover"
              />
            </div>
          )}
        </div>
      </div>

      {/* Category Selection */}
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-300">
          Category*
        </label>
        <select
          name="category_id"
          value={formData.category_id}
          onChange={handleChange}
          className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white"
          required
        >
          <option value="">Select a category</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.label}
            </option>
          ))}
        </select>
      </div>

      {/* Voice Selection */}
      {/* <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-300">
          Voice Model
        </label>
        <div className="grid grid-cols-2 gap-3">
          {voices.map((voice) => (
            <button
              key={voice.id}
              type="button"
              onClick={() =>
                setFormData({ ...formData, voice_model: voice.id })
              }
              className={`flex items-center gap-2 p-3 rounded-lg border ${
                formData.voice_model === voice.id
                  ? "border-blue-500 bg-blue-500/10"
                  : "border-gray-600 hover:border-gray-500"
              }`}
            >
              <Mic2 className="w-4 h-4" />
              <span>{voice.name}</span>
            </button>
          ))}
        </div>
      </div> */}

      {/* Explicit Content */}
      {/* <div className="flex items-center gap-2">
        <input
          type="checkbox"
          name="is_explicit"
          checked={formData.is_explicit}
          onChange={handleChange}
          className="w-4 h-4 rounded bg-gray-700"
        />
        <label className="text-sm text-gray-300">
          Mark as explicit content
        </label>
      </div> */}

      {/* Audio Preview */}
      {previewUrl && (
        <div className="p-4 rounded-lg bg-gray-700/50">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-medium text-white">Audio Preview</h3>
            <button
              onClick={togglePlay}
              className="p-2 rounded-full bg-gray-800 hover:bg-gray-700"
            >
              {isPlaying ? (
                <Pause className="w-5 h-5" />
              ) : (
                <Play className="w-5 h-5" />
              )}
            </button>
          </div>
          <audio
            ref={audioRef}
            src={previewUrl}
            controls
            className="w-full"
            onEnded={() => setIsPlaying(false)}
          />
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-4 pt-4">
        <button
          onClick={handleGenerate}
          disabled={isGenerating || !formData.input_text}
          className={`glass-shine-btn relative overflow-hidden flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg text-white transition-all duration-300 ${
            isGenerating || !formData.input_text
              ? "bg-gray-700 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          } ${isGenerating ? "shine" : ""}`}
        >
          <Wand2 className="w-5 h-5 animate-pulse" />
          {isGenerating
            ? generatingMessages[generatingTextIndex]
            : "Generate Audio"}
        </button>

        <button
          onClick={handleSubmit}
          disabled={!previewUrl}
          className={`flex-1 flex items-center justify-center gap-2 px-6 py-3 rounded-lg ${
            !previewUrl
              ? "bg-gray-700 cursor-not-allowed"
              : "bg-green-600 hover:bg-green-700"
          }`}
        >
          <Upload className="w-5 h-5" />
          Publish Podcast
        </button>
      </div>
    </div>
  );
};

export default UploadNew;
