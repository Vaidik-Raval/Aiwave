// models/PodcastView.js
import mongoose from "mongoose";

const podcastViewSchema = new mongoose.Schema(
  {
    podcast_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Podcast",
      required: true,
      index: true,
    },
    user_id: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
      index: true,
    },
    ip_address: {
      type: String,
    },
    user_agent: {
      type: String,
    },
    viewed_at: {
      type: Date,
      default: Date.now,
      index: true,
    }
  },
  {
    timestamps: true
  }
);

// Optional compound index for deduplication
podcastViewSchema.index(
  { podcast_id: 1, user_id: 1 },
  { unique: true, sparse: true }
);

export default mongoose.model("PodcastView", podcastViewSchema);
