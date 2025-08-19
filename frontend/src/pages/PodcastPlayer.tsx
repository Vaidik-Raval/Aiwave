import React, { useEffect, useRef, useState } from "react";
import {
  Play,
  Pause,
  Volume2,
  SkipBack,
  SkipForward,
  Heart,
  Share2,
  MessageSquare,
  Clock,
  User,
} from "lucide-react";
import { PodcastService } from "../services/podcast";
import { useNavigate, useParams } from "react-router-dom";
import { formatLastPlayed, formatTime } from "../utils/time";
import { EpisodeDescription } from "../components/EpisodeDescription";
import { Podcast } from "../types/Podcast";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
import CommentSection from "../components/CommentSection ";

const PodcastPlayer = () => {
  const navigate = useNavigate();

  const { id } = useParams<{ id: string }>();
  const user = JSON.parse(localStorage.getItem("user"));
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(80);
  const [progress, setProgress] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [comment, setComment] = useState("");
  const [podcastdetail, setpodcastdetail] = useState([]);
  const audioRef = useRef<HTMLAudioElement>(null);
  const [duration, setDuration] = useState(0);
  const [commentsData, setCommentsData] = useState(null);
  const [suggestedPodcasts, setSuggestedPodcasts] = useState<Podcast[]>([]);
   const commentRef = useRef(null);


  const comments = [
    {
      id: 1,
      user: {
        name: "Sarah Johnson",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
      },
      text: "This was incredibly insightful! Looking forward to more content like this.",
      likes: 24,
      time: "2 hours ago",
    },
    {
      id: 2,
      user: {
        name: "Michael Chen",
        avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36",
      },
      text: "Great explanation of complex topics in a simple way.",
      likes: 18,
      time: "5 hours ago",
    },
  ];

  async function fetchPodcast(id: string): Promise<void> {
    try {
      const response = await PodcastService.view(id);
      console.log("podcastdetail response", response);
      setpodcastdetail(response.data);
      // handle response if needed
    } catch (error) {
      console.error(error);
    }
  }

  async function logPodcastView(id: string): Promise<void> {
    try {
      const response = await PodcastService.logView(id);
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    fetchPodcast(id);
  }, [id]);

  useEffect(() => {
    if (podcastdetail?._id) {
      logPodcastView(podcastdetail._id);
    }
  }, [podcastdetail]);
  // Play / Pause Toggle
  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  // Handle progress update
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleTimeUpdate = () => {
      setProgress((audio.currentTime / audio.duration) * 100);
    };

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
    };

    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("loadedmetadata", handleLoadedMetadata);

    return () => {
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
    };
  }, []);

  // Volume Sync
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume / 100;
    }
  }, [volume]);

  async function handleLikeEvent(podcastId: string, isLiked: boolean) {
    setpodcastdetail((prev) => ({
      ...prev,
      is_liked: !isLiked,
      likes_count: isLiked ? prev.likes_count - 1 : prev.likes_count + 1,
    }));
    const response = (await isLiked)
      ? PodcastService.unlike({ podcastId })
      : PodcastService.like({ podcastId });
    console.log("handleLikeEvent response", response);
  }

  console.log("commentsData", commentsData);
  useEffect(() => {
    if (podcastdetail?._id) {
      console.log("comment called", podcastdetail);
      async function fetchComments() {
        const res = await PodcastService.getComment(podcastdetail._id);
        setCommentsData(res);
      }
      fetchComments();
    }
  }, [podcastdetail?._id]);

  useEffect(() => {
    if (podcastdetail?.id) {
      async function fetchSuggestedPodcast() {
        const res = await PodcastService.suggestedPodcast(podcastdetail.id);
        setSuggestedPodcasts(res.data);
      }
      fetchSuggestedPodcast();
    }
  }, [podcastdetail]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {/* Main Player */}
          <div className="bg-gray-800 rounded-xl p-6">
            <div className="aspect-video rounded-lg overflow-hidden mb-6">
              <img
                src={`${import.meta.env.VITE_APP_FILE_URL}${
                  podcastdetail?.thumbnail_url
                }`}
                alt="Podcast Cover"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Title and Creator */}
            <div className="mb-6">
              <h1 className="text-2xl font-bold mb-2">
                {podcastdetail?.title}
              </h1>
              <div className="flex items-center gap-4">
                <img
                  src={
                    import.meta.env.VITE_APP_FILE_URL +
                    podcastdetail?.user_id?.profilePhoto
                  }
                  alt="Creator"
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <p className="font-medium">
                    {podcastdetail?.user_id?.username}
                  </p>
                  <p className="text-sm text-gray-400">
                    Published {formatLastPlayed(podcastdetail?.published_at)}
                  </p>
                </div>
              </div>
            </div>

            {/* Player Controls */}
            <div className="space-y-4">
              <audio
                ref={audioRef}
                src={`${import.meta.env.VITE_APP_FILE_URL}${
                  podcastdetail?.audio_url
                }`}
                onEnded={() => setIsPlaying(false)}
              />

              {/* Progress Bar */}
              <div className="relative">
                <div className="h-1 bg-gray-700 rounded-full">
                  <div
                    className="absolute h-1 bg-primary-500 rounded-full"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <div className="flex justify-between text-sm mt-1">
                  <span>
                    {" "}
                    {isFinite(progress) && isFinite(duration)
                      ? formatTime((progress / 100) * duration)
                      : "00:00:00"}
                  </span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>

              {/* Controls */}
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <button className="p-2 hover:bg-gray-700 rounded-full">
                    <SkipBack className="w-5 h-5" />
                  </button>
                  <button
                    onClick={togglePlay}
                    className="p-4 bg-primary-500 rounded-full hover:bg-primary-600"
                  >
                    {isPlaying ? (
                      <Pause className="w-6 h-6" />
                    ) : (
                      <Play className="w-6 h-6" />
                    )}
                  </button>
                  <button className="p-2 hover:bg-gray-700 rounded-full">
                    <SkipForward className="w-5 h-5" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <Volume2 className="w-5 h-5" />
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={volume}
                    onChange={(e) => setVolume(parseInt(e.target.value))}
                    className="w-24 h-1 rounded-lg appearance-none cursor-pointer"
                    style={{
                      background: `linear-gradient(to right, #3b82f6 0%, #3b82f6 ${volume}%, #374151 ${volume}%, #374151 100%)`,
                    }}
                  />
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-4 mt-6 pt-6 border-t border-gray-700">
              <button
                onClick={() =>
                  handleLikeEvent(podcastdetail._id, podcastdetail.is_liked)
                }
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  podcastdetail.is_liked
                    ? "text-blue-500"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                {/* <Heart
                  className="w-5 h-5"
                  fill={isLiked ? "currentColor" : "none"}
                /> */}
                {podcastdetail.is_liked ? (
                  <AiFillHeart className="w-5 h-5 text-blue-500" />
                ) : (
                  <AiOutlineHeart className="w-5 h-5 text-gray-500 hover:text-blue-500" />
                )}

                <span>{podcastdetail?.likes_count}</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-400 hover:text-white" onClick={()=>{
                 commentRef.current?.scrollIntoView({ behavior: "smooth" });
              }}>
                <MessageSquare className="w-5 h-5" />
                <span>{podcastdetail?.comments_count}</span>
              </button>
              <button className="flex items-center gap-2 px-4 py-2 rounded-lg text-gray-400 hover:text-white">
                <Play className="w-5 h-5" />
                <span>{podcastdetail.plays_count}</span>
              </button>
            </div>
          </div>

          {/* Description */}
          {/* <div className="bg-gray-800 rounded-xl p-6">
            <h2 className="text-xl font-semibold mb-4">About this episode</h2>
            <p className="text-gray-300 leading-relaxed">
              {podcastdetail.input_text}
            </p>
          </div> */}
          <EpisodeDescription text={podcastdetail.input_text} />

          {/* Comments */}
          {typeof commentsData === "object" && (
            <CommentSection
              podcastId={podcastdetail._id}
              user={user}
              commentsData={commentsData}
              commentRef={commentRef}
            />
          )}
        </div>

        {/* Suggested Podcasts */}
        <div className="space-y-6">
          <h2 className="text-xl font-semibold">Suggested Podcasts</h2>
          <div className="space-y-4">
            {suggestedPodcasts.map((podcast) => (
              <div
                key={podcast.id}
                onClick={() => navigate(`/podcast/${podcast.id}`)}
                className="bg-gray-800 cursor-pointer rounded-lg overflow-hidden hover:bg-gray-700 transition-colors"
              >
                <div className="flex gap-4 p-3">
                  <img
                    src={`${import.meta.env.VITE_APP_FILE_URL}${
                      podcast?.thumbnail_url
                    }`}
                    alt={podcast.title}
                    className="w-24 h-24 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h3 className="font-medium mb-1">{podcast.title}</h3>
                    <p className="text-sm text-gray-400 mb-2">
                      {podcast?.user_id.username}
                    </p>
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <Clock className="w-4 h-4" />
                      <span>{formatTime(podcast.duration)}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PodcastPlayer;
