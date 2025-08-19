import React, { useEffect, useState } from "react";
import {
  Play,
  Heart,
  MessageSquare,
  TrendingUp,
  Award,
  Users,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Podcast } from "../../types/Podcast";
import { PodcastService } from "../../services/podcast";
import { toast } from "react-toastify";
import { UserService } from "../../services/user";

const DashboardHome = () => {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();
  const [recentPodcasts, setRecentPodcasts] = useState<Podcast[]>([]);
  const [quickStats, setquickStats] = useState([]);
  const [topPodcast, setTopPodcast] = useState<Podcast | null>(null);

  console.log("recentPodcasts", recentPodcasts);
  console.log("quickStats", quickStats);
  // const quickStats = [
  //   { icon: Play, label: "Total Plays", value: "12.5K", trend: "+15%" },
  //   { icon: Heart, label: "Total Likes", value: "2.8K", trend: "+8%" },
  //   { icon: MessageSquare, label: "Comments", value: "856", trend: "+12%" },
  //   { icon: Users, label: "Followers", value: "1.2K", trend: "+20%" },
  // ];

  useEffect(() => {
    async function fetchRecentPodcast() {
      try {
        const res = await PodcastService.my();
        const recentPodcasts = res.slice(0, 3);
        setRecentPodcasts(recentPodcasts);
      } catch (error) {
        toast.error("Failed to load podcasts");
      }
    }

    async function fetchDashboardSummary() {
      try {
        const res = await UserService.getDashboardSummery();
        const data = res.data;
        setquickStats([
          {
            icon: Play,
            label: "Total Plays",
            value: data.plays.total,
            trend: `+${data.plays.growth}%`,
          },
          {
            icon: Heart,
            label: "Total Likes",
            value: data.likes.total,
            trend: `+${data.likes.growth}%`,
          },
          {
            icon: MessageSquare,
            label: "Comments",
            value: data.comments.total,
            trend: `+${data.comments.growth}%`,
          },
        ]);

        setTopPodcast(data.topPerforming);
      } catch (error) {
        // toast.error("Failed to load podcasts");
      }
    }

    fetchRecentPodcast();
    fetchDashboardSummary();
  }, []);

  // const recentPodcasts = [
  //   {
  //     title: 'The Future of AI in 2025',
  //     plays: 1250,
  //     likes: 342,
  //     thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995',
  //     date: '2 days ago'
  //   },
  //   {
  //     title: 'Machine Learning Basics',
  //     plays: 890,
  //     likes: 245,
  //     thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485',
  //     date: '4 days ago'
  //   },
  //   {
  //     title: 'Web Development Trends',
  //     plays: 756,
  //     likes: 189,
  //     thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479',
  //     date: '1 week ago'
  //   },
  // ];

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-purple-600 to-blue-500 rounded-xl p-6 text-white">
        <div className="flex items-center gap-4">
          <img
            src={
              import.meta.env.VITE_APP_FILE_URL + user?.profilePhoto ||
              "/default-profile.jpg"
            }
            alt="Profile"
            className="w-16 h-16 rounded-full border-2 border-white/20"
          />
          <div>
            <h1 className="text-2xl font-bold">
              Welcome back, {user.username}
            </h1>
            <p className="text-white/80">
              Here's what's happening with your podcasts
            </p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {quickStats.map((stat) => (
          <div key={stat.label} className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div className="p-2 bg-primary-500/10 rounded-lg">
                <stat.icon className="w-6 h-6 text-primary-500" />
              </div>
              <span className="text-sm px-2 py-1 rounded-full bg-green-500/10 text-green-500">
                {stat.trend}
              </span>
            </div>
            <h3 className="text-2xl font-bold mt-2">{stat.value}</h3>
            <p className="text-gray-400">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Recent Podcasts</h2>
            <button
              className="text-primary-500 hover:text-primary-400"
              onClick={() => {
                navigate("/dashboard/mypodcasts");
              }}
            >
              View All
            </button>
          </div>
          <div className="space-y-4">
            {recentPodcasts.length == 0 ? (
  <span className="text-gray-500">  You haven't uploaded any podcasts yet. Start by creating your first one!</span>
            ):""}
            {recentPodcasts.map((podcast) => (
              <div
                key={podcast.title}
                className="flex items-center gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors"
              >
                <img
                  src={`${import.meta.env.VITE_APP_FILE_URL}${
                    podcast.thumbnail_url
                  }`}
                  alt={podcast.title}
                  className="w-16 h-16 rounded-lg object-cover"
                />
                <div className="flex-1">
                  <h3
                    className="font-medium cursor-pointer"
                    onClick={() => navigate(`/podcast/${podcast.id}`)}
                  >
                    {podcast.title}
                  </h3>
                  <p className="text-sm text-gray-400">{podcast.created_at}</p>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-2 text-gray-400">
                    <Play className="w-4 h-4" />
                    <span>{podcast.plays_count}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-400">
                    <Heart className="w-4 h-4" />
                    <span>{podcast.likes_count}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold">Top Performing</h2>
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-yellow-500" />
              <span className="text-yellow-500">Best Content</span>
            </div>
          </div>
          <div className="space-y-4">
            {topPodcast == null ? (
            <span className="text-gray-500">There is nothing to show</span>
            ) : (
              <div className="p-4 rounded-lg bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20">
                <div className="flex items-center gap-3 mb-2">
                  <TrendingUp className="w-5 h-5 text-yellow-500" />
                  <span className="text-yellow-500 font-medium">
                    Most Played
                  </span>
                </div>
                <h3 className="font-medium mb-1">{topPodcast?.title}</h3>
                <div className="flex items-center gap-4 text-sm text-gray-400">
                  <span>{topPodcast?.plays_count} plays</span>
                  <span>{topPodcast?.likes_count} likes</span>
                  <span>{topPodcast?.comments_count} comments</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
