import React, { useEffect, useState } from "react";
import { Clock, Heart, Play } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { formatLastPlayed, formatTime } from "../utils/time";
import { PodcastService } from "../services/podcast";
import { AiFillHeart } from "react-icons/ai";

interface Podcast {
  _id: string;
  id: string;
  title: string;
  input_text: string;
  thumbnail_url: string;
  plays_count: number;
  likes_count: number;
  duration: number;
  category_id:
    | {
        name: string;
      }
    | string;
  user_id: {
    username: string;
    profilePhoto?: string;
  };
}

interface PodcastHistory {
  podcast_id: Podcast;
  created_at: string;
}

const LikedPodcast: React.FC = () => {
  const [historyData, setHistoryData] = useState<PodcastHistory[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchLikedPodcast() {
      try {
        const res = await PodcastService.likedPodcast();
        setHistoryData(res.data);
      } catch (error) {
        toast.error("Failed to load history");
      }
    }

    fetchLikedPodcast();
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold mb-6 text-white">Liked Podcast</h2>

      {historyData.length === 0 ? (
        <div className="text-center text-gray-400">
          <p>You haven't Liked any podcasts yet.</p>
          <button
            onClick={() => navigate("/")}
            className="mt-4 bg-primary-500 text-white px-4 py-2 rounded hover:bg-primary-600"
          >
            Explore Podcasts
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {historyData.map(({ podcast_id,created_at }) => (
            <div
              key={podcast_id._id}
              className="flex bg-gray-800 rounded-xl overflow-hidden shadow hover:shadow-lg hover:bg-gray-700 transition"
            >
              {/* Thumbnail - landscape style */}
              <div className="flex-shrink-0 w-40 h-auto">
                <img
                  src={
                    podcast_id.thumbnail_url
                      ? `${import.meta.env.VITE_APP_FILE_URL}${
                          podcast_id.thumbnail_url
                        }`
                      : "/default-thumbnail.jpg"
                  }
                  alt={podcast_id.title}
                  className="w-full h-full object-cover aspect-video"
                />
              </div>

              {/* Content */}
              <div
                className="p-4 flex flex-col justify-between flex-1 cursor-pointer"
                onClick={() => navigate(`/podcast/${podcast_id.id}`)}
              >
                <div>
                  <h3 className="text-lg font-semibold text-white mb-1">
                    {podcast_id.title}
                  </h3>

                  <p className="text-sm text-gray-400 line-clamp-2 mb-2">
                    {podcast_id.input_text}
                  </p>

                  {/* Creator */}
                  <div className="flex items-center gap-2">
                    <img
                      src={
                        podcast_id.user_id?.profilePhoto
                          ? `${import.meta.env.VITE_APP_FILE_URL}${
                              podcast_id?.user_id?.profilePhoto
                            }`
                          : "/default-profile.jpg"
                      }
                      alt="creator"
                      className="w-6 h-6 rounded-full object-cover"
                    />
                    <span className="text-xs text-gray-300 font-medium">
                      {podcast_id?.user_id?.username}
                    </span>
                  </div>
                  {/* <span className="text-xs text-gray-500">
                      Last Played: {formatLastPlayed(lastPlayed)}
                    </span> */}
                  <div className="flex justify-end"><AiFillHeart className="w-5 h-5 text-blue-500" /></div>
                </div>

                {/* Stats + Play Button */}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LikedPodcast;
