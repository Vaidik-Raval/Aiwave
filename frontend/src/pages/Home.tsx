import React, { useEffect, useState } from "react";
import { Play, Heart, Clock, Filter, HeartOff } from "lucide-react";
import { PodcastService } from "../services/podcast";
import { formatTime } from "../utils/time";
import { useLocation, useNavigate } from "react-router-dom";
import { CategoryService } from "../services/category";
import { Category, Podcast } from "../types/Podcast";
import { AiFillHeart, AiOutlineHeart } from "react-icons/ai";
function useQuery() {
  return new URLSearchParams(useLocation().search);
}

const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [Podcast, setPodcast] = useState<Podcast[]>([]);
  const [categories, setcategories] = useState<Category[]>([]);
  const navigate = useNavigate();

  const query = useQuery();
  const q = query.get("q");
  const [searchResults, setSearchResults] = useState([]);

  useEffect(() => {
    if (q) {
      setSelectedCategory(0);
      PodcastService.searchPodcast(q).then((res) => {
        setPodcast(res.data); // adjust based on your API response
      });
    } else {
      setSelectedCategory(null);
    }
  }, [q]);

  // const categories = [
  //   { id: "all", name: "All" },
  //   { id: "technology", name: "Technology" },
  //   { id: "business", name: "Business" },
  //   { id: "science", name: "Science" },
  //   { id: "education", name: "Education" },
  //   { id: "entertainment", name: "Entertainment" },
  // ];

  const podcasts = [
    {
      id: 1,
      title: "The Future of AI in 2025",
      creator: "Tech Insights",
      thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995",
      plays: "12.5K",
      duration: "15:30",
      category: "technology",
    },
    {
      id: 2,
      title: "Startup Success Stories",
      creator: "Business Weekly",
      thumbnail: "https://images.unsplash.com/photo-1664575602276-acd073f104c1",
      plays: "8.2K",
      duration: "22:15",
      category: "business",
    },
    {
      id: 3,
      title: "Space Exploration Updates",
      creator: "Science Today",
      thumbnail: "https://images.unsplash.com/photo-1614728894747-a83421e2b9c9",
      plays: "5.7K",
      duration: "18:45",
      category: "science",
    },
    // Add more podcasts...
  ];

  async function fetchHomePodcast(
    selectedCategory: string | null = null
  ): Promise<void> {
    try {
      if (q) {
        return;
      }
      const response = await PodcastService.home({ cat_id: selectedCategory });
      console.log("podcast response", response);
      setPodcast(response);
      // handle response if needed
    } catch (error) {
      console.error(error);
    }
  }
  async function getCategory(): Promise<void> {
    try {
      const response = await CategoryService.list();
      console.log("podcast response", response);
      const allCategory = { id: null, label: "All" };
      const updatedCategories = [allCategory, ...response];
      setcategories(updatedCategories);
      // handle response if needed
    } catch (error) {
      console.error(error);
    }
  }
  useEffect(() => {
    fetchHomePodcast(selectedCategory);
    // getCategory();
  }, [selectedCategory]);

  useEffect(() => {
    fetchHomePodcast();
    getCategory();
  }, []);

  async function handleLikeEvent(podcastId: string, isLiked: boolean) {
    setPodcast((prev) =>
      prev.map((p) => (p._id === podcastId ? { ...p, is_liked: !isLiked } : p))
    );

    const response = (await isLiked)
      ? PodcastService.unlike({ podcastId })
      : PodcastService.like({ podcastId });
    console.log("handleLikeEvent response", response);
  }

  if (Podcast.length == 0)
    return (
      <div className="text-center text-gray-400 mt-12">
            <h3 className="text-xl font-semibold text-white mb-2">No Podcasts Found</h3>
        {q ? (
          <p>Try searching with a different keyword.</p>
        ) : (
          <p>There are no podcasts in this category yet.</p>
        )}
      </div>
    );

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Categories */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-5 h-5" />
          <h2 className="text-xl font-semibold">Categories</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => {
                setSelectedCategory(category.id);
                const params = new URLSearchParams(window.location.search);
                params.delete("q");
                navigate({ search: params.toString() });
              }}
              className={`px-4 py-2 rounded-full transition-colors ${
                selectedCategory === category.id
                  ? "bg-primary-500 text-white"
                  : "bg-gray-800 hover:bg-gray-700"
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      {/* Podcasts Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {Podcast.map((podcast) => (
          <div
            key={podcast._id}
            className="bg-gray-800 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-transform duration-200"
          >
            <div className="relative group">
              <img
                src={`${import.meta.env.VITE_APP_FILE_URL}${
                  podcast.thumbnail_url
                }`}
                alt={podcast.title}
                className="w-full aspect-video object-cover"
              />
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  className="p-4 rounded-full bg-primary-500 hover:bg-primary-600 transition-colors"
                  onClick={() => navigate("/podcast/" + podcast.id)}
                >
                  <Play className="w-6 h-6" />
                </button>
              </div>
            </div>

            <div className="p-4">
              {/* Category name label */}
              {podcast.category_id && (
                <span className="inline-block mb-2 text-xs font-semibold uppercase text-primary-400">
                  <span>{podcast.category_id.name}</span>
                </span>
              )}

              <h3 className="font-medium mb-1 line-clamp-1">{podcast.title}</h3>
              <p className="text-sm text-gray-400 mb-3">
                {podcast.user_id.username}
              </p>

              <div className="flex items-center justify-between text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <Play className="w-4 h-4" />
                  <span>{podcast.plays_count}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  <span>{formatTime(podcast.duration)}</span>
                </div>
                <button
                  className="hover:text-red-500 transition-colors"
                  key={podcast._id}
                  onClick={() => handleLikeEvent(podcast._id, podcast.is_liked)}
                >
                  {podcast.is_liked ? (
                    <AiFillHeart className="w-5 h-5 text-blue-500" />
                  ) : (
                    <AiOutlineHeart className="w-5 h-5 text-gray-500 hover:text-blue-500" />
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;
