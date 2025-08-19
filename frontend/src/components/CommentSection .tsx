import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { formatLastPlayed } from "../utils/time";
import { PodcastService } from "../services/podcast";

const CommentSection = ({ podcastId, user, commentsData ,commentRef}) => {
  const [comments, setComments] = useState([]);
  const [repliesMap, setRepliesMap] = useState({});
  const [commentText, setCommentText] = useState("");
  const [replyingTo, setReplyingTo] = useState(null);

  // sync from props when available
  useEffect(() => {
    if (commentsData) {
      setComments(commentsData.rootComments || []);
      setRepliesMap(commentsData.replies || {});
    }
  }, [commentsData]);
console.log("podcastId, user, commentsData",podcastId, user, commentsData)
console.log("CommentSection",comments)
  const handleSubmitComment = async () => {
    console.log("inserting comment",commentText)
    if (!commentText.trim()) return;

    const payload = {
      podcast_id: podcastId,
      content: commentText,
      parent_id: replyingTo || null,
    };

    const res = await PodcastService.addComment(payload);
    const newComment = res;

    if (replyingTo) {
      // Add to replies
      setRepliesMap((prev) => ({
        ...prev,
        [replyingTo]: [newComment, ...(prev[replyingTo] || [])],
      }));
    } else {
      setComments((prev) => [newComment, ...prev]);
    }

    setCommentText("");
    setReplyingTo(null);
  };

  const renderReplies = (parentId) => {
    const replies = repliesMap[parentId] || [];
    return replies.map((reply) => (
      <div key={reply._id} className="mt-4 flex gap-4">
        <img
        src={`${import.meta.env.VITE_APP_FILE_URL}${
                  reply.user_id.profilePhoto
                }`}
          alt={reply.user_id.username}
          className="w-8 h-8 rounded-full"
        />
        <div>
          <div className="flex items-center gap-2 text-sm">
            <span className="font-medium">{reply.user_id.username}</span>
            <span className="text-xs text-gray-400">{formatLastPlayed(reply.createdAt)}</span>
          </div>
          <p className="text-gray-300 mt-1">{reply.content}</p>
          <div className="text-sm text-gray-500 mt-1 flex gap-4">
            <button className="flex items-center gap-1 hover:text-white">
              <Heart className="w-4 h-4" />
              {reply.likes?.length || 0}
            </button>
            {/* <button onClick={() => setReplyingTo(reply._id)} className="hover:text-white">Reply</button> */}
          </div>
        </div>
      </div>
    ));
  };

  return (
    <div className="bg-gray-800 rounded-xl p-6">
      <h2 className="text-xl font-semibold mb-6" ref={commentRef}>Comments</h2>

      {/* Comment Input */}
      <div className="flex gap-4 mb-8">
        <img
           src={`${import.meta.env.VITE_APP_FILE_URL}${
                  user?.profilePhoto
                }`}
          alt={user?.username}
          className="w-10 h-10 rounded-full"
        />
        <div className="flex-1">
          <textarea
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder={replyingTo ? "Write a reply..." : "Add a comment..."}
            className="w-full px-4 py-2 rounded-lg bg-gray-700 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500"
            rows={3}
          />
          <div className="flex justify-between items-center mt-2">
            {replyingTo && (
              <button
                onClick={() => setReplyingTo(null)}
                className="text-sm text-gray-400 hover:text-white"
              >
                Cancel reply
              </button>
            )}
            <button
              onClick={handleSubmitComment}
              className="px-4 py-2 bg-primary-500 rounded-lg hover:bg-primary-600"
            >
              {replyingTo ? "Reply" : "Comment"}
            </button>
          </div>
        </div>
      </div>

      {/* Comment List */}
      <div className="space-y-6">
        {comments.map((comment) => (
          <div key={comment._id} className="flex gap-4">
            <img
            src={`${import.meta.env.VITE_APP_FILE_URL}${
                  comment?.user_id.profilePhoto
                }`}
              alt={comment?.user_id.username}
              className="w-10 h-10 rounded-full"
            />
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1 text-sm">
                <span className="font-medium">{comment?.user_id.username}</span>
                <span className="text-xs text-gray-400">
                  {formatLastPlayed(comment?.createdAt)}
                </span>
              </div>
              <p className="text-gray-300 mb-2">{comment.content}</p>
              <div className="flex items-center gap-4 text-sm text-gray-400">
                <button className="flex items-center gap-1 hover:text-white">
                  <Heart className="w-4 h-4" />
                  <span>{comment.likes?.length || 0}</span>
                </button>
                <button
                  className="hover:text-white"
                  onClick={() => setReplyingTo(comment._id)}
                >
                  Reply
                </button>
              </div>

              {/* Replies */}
              {renderReplies(comment._id)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommentSection;
