import mongoose from 'mongoose';

const podcastSchema = new mongoose.Schema({
  id: {
    type: String,
    required: true,
    unique: true
  },
  // user_id: {
  //   type: String,
  //   required: true
  // },
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // must match your User model name
    required: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
    maxlength: 100
  },
  input_text: {
    type: String,
    required: true
  },
  audio_url: {
    type: String,
    required: true
  },
  thumbnail_url: {
    type: String
  },
  voice_model: {
    type: String,
    required: true
  },
  background_music: {
    type: String
  },
  duration: {
    type: Number,
    default: 0
  },
  category_id: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Category',
    required: true
  },
  likes_count: {
    type: Number,
    default: 0
  },
  plays_count: {
    type: Number,
    default: 0
  },
  comments_count: {
    type: Number,
    default: 0
  },
  is_explicit: {
    type: Boolean,
    default: false
  },
  publish_status: {
    type: String,
    enum: ['draft', 'published', 'scheduled'],
    default: 'draft'
  },
  published_at: {
    type: Date
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

podcastSchema.index({ title: 'text', input_text: 'text' });
const Podcast = mongoose.model('Podcast', podcastSchema);
export default Podcast;