// src/controllers/authController.js
import Comment from "../models/Comment.js";
import Podcast from "../models/Podcast.js";

export const addComment = async (req, res, next) => {
  try {
    const { podcast_id, content, parent_id = null } = req.body;
    const userId = req.user.id;

    if (!content?.trim()) {
      return next(new AppError("Comment cannot be empty", 400));
    }

    const comment = await Comment.create({
      podcast_id,
      user_id: userId,
      content,
      parent_id,
    });

    await Podcast.findByIdAndUpdate(podcast_id, {
      $inc: { comments_count: 1 },
    });

    const populated = await comment.populate(
      "user_id",
      "username profilePhoto"
    );

    res.status(201).json(populated);
  } catch (err) {
    next(err);
  }
};

export const getComments = async (req, res, next) => {
  try {
    const { podcast_id } = req.params;

    const allComments = await Comment.find({ podcast_id })
      .populate("user_id", "username profilePhoto")
      .sort({ createdAt: -1 });

    const rootComments = [];
    const replies = {};

    for (const comment of allComments) {
      if (!comment.parent_id) {
        rootComments.push(comment);
      } else {
        if (!replies[comment.parent_id]) {
          replies[comment.parent_id] = [];
        }
        replies[comment.parent_id].push(comment);
      }
    }

    res.json({ rootComments, replies });
  } catch (err) {
    next(err);
  }
};
export const toggleLikeComment = async (req, res, next) => {
  const { comment_id } = req.body;
  const userId = req.user.id;

  const comment = await Comment.findById(comment_id);
  if (!comment) return next(new AppError("Comment not found", 404));

  const index = comment.likes.indexOf(userId);
  if (index >= 0) {
    comment.likes.splice(index, 1); // unlike
  } else {
    comment.likes.push(userId); // like
  }

  await comment.save();
  res.status(200).json({ liked: index < 0, totalLikes: comment.likes.length });
};
