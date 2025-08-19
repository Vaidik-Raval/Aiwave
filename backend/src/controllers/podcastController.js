import Podcast from "../models/Podcast.js";
import { v4 as uuidv4 } from "uuid";
// import { uploadToCloudinary } from '../utils/cloudinary';
import AppError from "../utils/AppError.js";
import catchAsync from "../utils/catchAsync.js";
import PodcastLike from "../models/PodcastLike.js";
import PodcastView from "../models/PodcastView.js";
import Comment from "../models/Comment.js";
import { ObjectId } from "mongodb";
export const createPodcast = async (req, res) => {
  try {
    const {
      title,
      input_text,
      category_id,
      voice_model,
      is_explicit,
      publish_status,
      background_music,
      duration,
    } = req.body;

    const audioFile = req.files?.["audio"]?.[0];
    const thumbnailFile = req.files?.["thumbnail"]?.[0];
    const user_id = req.user.id;

    if (
      !audioFile ||
      !title ||
      !input_text ||
      !category_id ||
      !voice_model ||
      !user_id
    ) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const podcast = new Podcast({
      id: uuidv4(),
      user_id,
      title,
      input_text,
      duration,
      audio_url: `/uploads/audio/${audioFile.filename}`,
      thumbnail_url: thumbnailFile
        ? `/uploads/thumbnails/${thumbnailFile.filename}`
        : null,
      voice_model,
      background_music: background_music || "",
      category_id,
      is_explicit: is_explicit === "true",
      publish_status: "published",
      published_at: new Date(),
    });

    await podcast.save();
    res.status(201).json({ message: "Podcast created", podcast });
  } catch (err) {
    console.error("Podcast upload error:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const generateAudio = catchAsync(async (req, res, next) => {
  const { text, voice } = req.body;

  // Simulate TTS generation (replace with actual TTS service)
  const audioUrl = `https://example.com/audio/${Date.now()}.mp3`;

  res.status(200).json({
    status: "success",
    data: {
      audioUrl,
    },
  });
});

// Get logged-in user's podcasts
export const getMyPodcasts = async (req, res) => {
  try {
    const podcasts = await Podcast.find({ user_id: req.user.id })
      .populate("category_id", "name")
      .sort({
        createdAt: -1,
      });
    res.json(podcasts);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

export const getUserLikedPodcasts = async (req, res) => {
  try {
    const userId = req.user.id;
    const likedPodcasts = await PodcastLike.find({ user_id: userId })
      .populate({
        path: "podcast_id",
        select: "title thumbnail_url input_text audio_url duration id user_id",
        populate: {
          path: "user_id",
          select: "username profilePhoto",
        },
      })
      .sort({ created_at: -1 }) // optional
      .limit(50); // optional
    res.json({ data: likedPodcasts });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get another user's public podcasts
export const getUserPodcasts = async (req, res) => {
  try {
    const { userId } = req.params;
    const podcasts = await Podcast.find({
      user_id: userId,
      publish_status: "published",
    }).sort({ createdAt: -1 });
    res.json(podcasts);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
};

// Get home page podcasts (e.g., all published)
// export const getHomePodcasts = async (req, res) => {
//   try {
//     const { cat_id } = req.query;

//     const query = {
//       publish_status: "published",
//     };

//     if (cat_id) {
//       query.category_id = cat_id; // filter by category if provided
//     }

//     const podcasts = await Podcast.find(query)
//       .populate("user_id", "username email")
//       .populate("category_id", "name")
//       .sort({ createdAt: -1 })
//       .limit(20);

//     res.json(podcasts);
//   } catch (err) {
//     console.error("Error fetching podcasts:", err);
//     res.status(500).json({ message: "Server error" });
//   }
// };

export const getHomePodcasts = async (req, res) => {
  try {
    const { cat_id } = req.query;
    const userId = req.user?.id;

    const query = {
      publish_status: "published",
    };

    if (cat_id) {
      query.category_id = cat_id;
    }

    // Step 1: Get podcasts
    const podcasts = await Podcast.find(query)
      .populate("user_id", "username email")
      .populate("category_id", "name")
      .sort({ createdAt: -1 })
      .limit(20)
      .lean(); // use .lean() to allow modifying the returned objects

    if (!userId) {
      // If no logged-in user, just return plain results with is_liked: false
      const result = podcasts.map((p) => ({ ...p, is_liked: false }));
      return res.json(result);
    }

    const podcastIds = podcasts.map((p) => p._id);

    // Step 2: Get all likes by this user for these podcasts
    const liked = await PodcastLike.find({
      user_id: userId,
      podcast_id: { $in: podcastIds },
    }).select("podcast_id");

    const likedSet = new Set(liked.map((like) => like.podcast_id.toString()));

    // Step 3: Attach is_liked flag
    const enriched = podcasts.map((p) => ({
      ...p,
      is_liked: likedSet.has(p._id.toString()),
    }));

    res.json(enriched);
  } catch (err) {
    console.error("Error fetching podcasts:", err);
    res.status(500).json({ message: "Server error" });
  }
};

export const viewPodcast = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const podcast = await Podcast.findOne({ id })
      .populate("user_id", "username profilePhoto")
      .lean(); // if user_id is ref

    if (!podcast) {
      return res.status(404).json({ message: "Podcast not found" });
    }

    const liked = await PodcastLike.find({
      user_id: userId,
      podcast_id: podcast._id,
    });

    podcast.is_liked = liked.length > 0;

    return res
      .status(200)
      .json({ status: true, data: podcast, msg: "success" });
  } catch (error) {
    console.error("Error fetching podcast:", error);
    return res.status(500).json({ msg: "Server error" });
  }
};

export const logPodcastView = async (req, res) => {
  try {
    const podcastId = req.params.id;
    const userId = req.user?.id || null;
    const ip = req.ip;
    const userAgent = req.headers["user-agent"];

    const filter = userId
      ? { podcast_id: podcastId, user_id: userId }
      : { podcast_id: podcastId, ip_address: ip, user_agent: userAgent };

    const existingView = await PodcastView.findOne(filter);

    if (existingView) {
      existingView.viewed_at = new Date();
      await existingView.save();
    } else {
      await PodcastView.create({
        podcast_id: podcastId,
        user_id: userId,
        ip_address: ip,
        user_agent: userAgent,
      });

      await Podcast.findByIdAndUpdate(podcastId, {
        $inc: { plays_count: 1 },
      });
    }

    res.status(200).json({ message: "View logged" });
  } catch (err) {
    console.error("View logging failed", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const getUserPlayHistory = async (req, res) => {
  try {
    const userId = req.user.id;

    const views = await PodcastView.find({ user_id: userId })
      .populate({
        path: "podcast_id",
        select:
          "title thumbnail_url input_text audio_url duration id user_id plays_count likes_count",
        populate: {
          path: "user_id",
          select: "username profilePhoto",
        },
      })
      .sort({ viewed_at: -1 })
      .limit(50);

    const history = views.map((view) => ({
      podcast: view.podcast_id,
      lastPlayed: view.viewed_at,
    }));

    res.status(200).json({ data: history });
  } catch (err) {
    console.error("Failed to fetch history", err);
    res.status(500).json({ message: "Server error" });
  }
};

// GET /api/v1/podcast/:id/suggestions
export const getSuggestedPodcasts = async (req, res) => {
  const { id } = req.params;

  const currentPodcast = await Podcast.findOne({ id });
  if (!currentPodcast) {
    return res.status(404).json({ message: "Podcast not found" });
  }

  const excludedId = currentPodcast._id;

  // Step 1: Fetch from same category (limit 6)
  const sameCategory = await Podcast.find({
    _id: { $ne: excludedId },
    category_id: currentPodcast.category_id,
    publish_status: "published",
  })
    .sort({ createdAt: -1 })
    .limit(6)
    .select("title thumbnail_url id user_id duration")
    .populate("user_id", "username profilePhoto");

  // Step 2: Fetch from other categories, sorted by reach (limit remaining)
  const remaining = 10 - sameCategory.length;

  let otherCategory = [];
  if (remaining > 0) {
    otherCategory = await Podcast.find({
      _id: { $ne: excludedId },
      category_id: { $ne: currentPodcast.category_id },
      publish_status: "published",
    })
      .sort({ plays_count: -1 }) // Popular
      .limit(remaining)
      .select("title thumbnail_url id user_id duration")
      .populate("user_id", "username profilePhoto");
  }

  // Step 3: Merge both
  const suggestions = [...sameCategory, ...otherCategory];

  res.status(200).json({ data: suggestions });
};

// export const searchPodcasts = async (req, res) => {
//   const { q } = req.query;

//   if (!q || q.trim() === "") {
//     return res.status(400).json({ message: "Search query is required" });
//   }

//   try {
//     const searchRegex = new RegExp(q, "i"); // i = case-insensitive

//     const podcasts = await Podcast.find({
//       $or: [
//         { title: { $regex: searchRegex } },
//         { input_text: { $regex: searchRegex } },
//       ],
//       publish_status: "published",
//     })
//       .limit(50)
//       .select("title input_text id thumbnail_url user_id duration")
//       .populate("user_id", "username profilePhoto");

//     res.status(200).json({ data: podcasts });
//   } catch (error) {
//     console.error("Search error:", error);
//     res.status(500).json({ message: "Server error during search" });
//   }
// };
export const searchPodcasts = async (req, res) => {
  const { q } = req.query;

  if (!q || q.trim().length === 0) {
    return res.status(400).json({ message: "Query cannot be empty" });
  }

  const results = await Podcast.find(
    { $text: { $search: q }, publish_status: "published" },
    { score: { $meta: "textScore" } }
  )
    .sort({ score: { $meta: "textScore" } })
    .limit(20)
    .select("title thumbnail_url id user_id duration")
    .populate("user_id", "username profilePhoto");

  res.status(200).json({ data: results });
};

// export const getDashboardSummary = async (req, res) => {
//   try {
//     const userId = req.user.id;

//     // Get all podcasts created by the user
//     const userPodcasts = await Podcast.find(
//       { user_id: userId },
//       "_id plays_count"
//     );
//     const podcastIds = userPodcasts.map((p) => p._id);

//     // Total plays from user's podcasts
//     const totalPlays = userPodcasts.reduce(
//       (sum, p) => sum + (p.plays_count || 0),
//       0
//     );

//     // Total likes on user's podcasts
//     const totalLikes = await PodcastLike.countDocuments({
//       podcast_id: { $in: podcastIds },
//     });

//     // Total comments on user's podcasts
//     const totalComments = await Comment.countDocuments({
//       podcast_id: { $in: podcastIds },
//     });

//     // (Optional) Weekly growth comparison
//     const oneWeekAgo = new Date();
//     oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);

//     const playsLastWeek = await Podcast.aggregate([
//       { $match: { user_id: userId, createdAt: { $gte: oneWeekAgo } } },
//       { $group: { _id: null, plays: { $sum: "$plays_count" } } },
//     ]);

//     const currentWeekPlays = totalPlays;
//     const lastWeekPlays = playsLastWeek[0]?.plays || 0;

//     const playsGrowthPercent =
//       lastWeekPlays > 0
//         ? Math.round(((currentWeekPlays - lastWeekPlays) / lastWeekPlays) * 100)
//         : null;

//     res.json({
//       data: {
//         total_plays: totalPlays,
//         total_likes: totalLikes,
//         total_comments: totalComments,
//         plays_growth_percent: playsGrowthPercent,
//       },
//     });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ message: "Server Error" });
//   }
// };

export const getDashboardSummary = async (req, res) => {
  try {
    const userId = req.user.id;

    const now = new Date();
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(now.getDate() - 7);
    const twoWeeksAgo = new Date();
    twoWeeksAgo.setDate(now.getDate() - 14);

    // 1. Plays
    const userPodcasts = await Podcast.find(
      { user_id: userId },
      "_id plays_count createdAt"
    );
    const podcastIds = userPodcasts.map((p) => p._id);

    const totalPlays = userPodcasts.reduce(
      (sum, p) => sum + (p.plays_count || 0),
      0
    );
    const playsThisWeek = userPodcasts
      .filter((p) => new Date(p.createdAt) >= oneWeekAgo)
      .reduce((sum, p) => sum + (p.plays_count || 0), 0);
    const playsLastWeek = userPodcasts
      .filter(
        (p) =>
          new Date(p.createdAt) >= twoWeeksAgo &&
          new Date(p.createdAt) < oneWeekAgo
      )
      .reduce((sum, p) => sum + (p.plays_count || 0), 0);

    const playsGrowth = getGrowthPercent(playsThisWeek, playsLastWeek);

    // 2. Likes
    const likesThisWeek = await PodcastLike.countDocuments({
      podcast_id: { $in: podcastIds },
      createdAt: { $gte: oneWeekAgo },
    });

    const likesLastWeek = await PodcastLike.countDocuments({
      podcast_id: { $in: podcastIds },
      createdAt: { $gte: twoWeeksAgo, $lt: oneWeekAgo },
    });

    const totalLikes = await PodcastLike.countDocuments({
      podcast_id: { $in: podcastIds },
    });
    const likesGrowth = getGrowthPercent(likesThisWeek, likesLastWeek);

    // 3. Comments
    const commentsThisWeek = await Comment.countDocuments({
      podcast_id: { $in: podcastIds },
      createdAt: { $gte: oneWeekAgo },
    });

    const commentsLastWeek = await Comment.countDocuments({
      podcast_id: { $in: podcastIds },
      createdAt: { $gte: twoWeeksAgo, $lt: oneWeekAgo },
    });

    const totalComments = await Comment.countDocuments({
      podcast_id: { $in: podcastIds },
    });
    const commentsGrowth = getGrowthPercent(commentsThisWeek, commentsLastWeek);

    const top = await Podcast.aggregate([
      {
        $match: {
          user_id:  new ObjectId(userId),
        },
      },
      {
        $addFields: {
          score: {
            $add: [
              { $multiply: [{ $ifNull: ["$plays_count", 0] }, 1] },
              { $multiply: [{ $ifNull: ["$likes_count", 0] }, 2] },
              { $multiply: [{ $ifNull: ["$comments_count", 0] }, 1.5] },
            ],
          },
        },
      },
      { $sort: { score: -1 } },
      { $limit: 1 },
    ]);

    res.json({
      data: {
        plays: {
          total: totalPlays,
          growth: playsGrowth,
        },
        likes: {
          total: totalLikes,
          growth: likesGrowth,
        },
        comments: {
          total: totalComments,
          growth: commentsGrowth,
        },
        topPerforming: top[0],
      },
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Utility function
function getGrowthPercent(current, previous) {
  if (previous === 0) return current === 0 ? 0 : 100;
  return Math.round(((current - previous) / previous) * 100);
}
