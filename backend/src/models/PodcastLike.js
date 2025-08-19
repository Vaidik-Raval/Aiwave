import mongoose from 'mongoose';

const podcastLikeSchema = new mongoose.Schema({
  podcast_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Podcast',
    required: true
  },
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  created_at: {
    type: Date,
    default: Date.now
  }
});

podcastLikeSchema.index({ podcast_id: 1, user_id: 1 }, { unique: true }); // to prevent duplicate likes

const PodcastLike = mongoose.model('PodcastLike', podcastLikeSchema);
export default PodcastLike;
