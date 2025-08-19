import Podcast from '../models/Podcast.js';
import PodcastLike from '../models/PodcastLike.js';

export const likePodcast = async (req, res) => {
  const userId = req.user.id;
  const { podcastId } = req.body;

  try {
    // Check if already liked
    const existing = await PodcastLike.findOne({ podcast_id: podcastId, user_id: userId });

    if (existing) {
      return res.status(400).json({ message: 'Podcast already liked' });
    }

    // Create like
    await PodcastLike.create({
      podcast_id: podcastId,
      user_id: userId
    });

    // Increment like count in Podcast
    await Podcast.findByIdAndUpdate(podcastId, { $inc: { likes_count: 1 } });

    res.status(200).json({ message: 'Podcast liked successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const unlikePodcast = async (req, res) => {
  const userId = req.user.id;
  const { podcastId } = req.body;

  try {
    const deleted = await PodcastLike.findOneAndDelete({
      podcast_id: podcastId,
      user_id: userId
    });

    if (!deleted) {
      return res.status(404).json({ message: 'Like not found' });
    }

    // Decrement like count
    await Podcast.findByIdAndUpdate(podcastId, { $inc: { likes_count: -1 } });

    res.status(200).json({ message: 'Podcast unliked successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Internal server error' });
  }
};
