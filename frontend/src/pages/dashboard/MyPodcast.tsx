import React, { useEffect, useState } from "react";
import { Clock, Heart, Play } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { formatTime } from "../../utils/time";
import { PodcastService } from "../../services/podcast";

interface Podcast {
  _id: string;
  id: string;
  title: string;
  input_text: string;
  thumbnail_url: string;
  plays_count: number;
  likes_count: number;
  duration: number;
  category_id: {
    name: string;
  } | string;
  user_id: {
    username: string;
  };
}

const MyPodcast: React.FC = () => {
  const [podcasts, setPodcasts] = useState<Podcast[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchMyPodcasts() {
      try {
        const res = await PodcastService.my();
        setPodcasts(res);
      } catch (error) {
        toast.error("Failed to load podcasts");
      }
    }

    fetchMyPodcasts();
  }, []);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <h2 className="text-2xl font-bold mb-6">🎙️ My Podcasts</h2>

      {podcasts.length === 0 ? (
        <p className="text-gray-400">You haven’t created any podcasts yet.</p>
      ) : (
        <div className="space-y-6">
          {podcasts.map((podcast) => (
            <div
              key={podcast._id}
              className="flex flex-col sm:flex-row bg-gray-800 rounded-lg overflow-hidden shadow-md"
            >
              {/* Thumbnail */}
              <img
                src={`${import.meta.env.VITE_APP_FILE_URL}${podcast.thumbnail_url}`}
                alt={podcast.title}
                className="w-full sm:w-48 h-48 object-cover"
              />

              {/* Details */}
              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-lg font-semibold mb-1">
                    {podcast.title}
                  </h3>
                  <span className="text-xs font-semibold uppercase text-primary-400">
                    {typeof podcast.category_id === "string"
                      ? podcast.category_id
                      : podcast.category_id.name}
                  </span>

                  <p className="text-sm text-gray-400 mt-2 line-clamp-2">
                    {podcast.input_text}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between text-sm text-gray-400">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <Play className="w-4 h-4" />
                      <span>{podcast.plays_count}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{formatTime(podcast.duration)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Heart className="w-4 h-4" />
                      <span>{podcast.likes_count}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => navigate(`/podcast/${podcast.id}`)}
                    className="bg-primary-500 hover:bg-primary-600 text-white px-2 py-2 rounded-full text-sm"
                  >
                    <Play className="w-5 h-5" />
                    {/* Play */}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyPodcast;
