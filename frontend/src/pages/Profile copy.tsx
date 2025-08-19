import React from 'react';
import { Settings, Edit3, Share2, Users, Mic2, Heart, Play } from 'lucide-react';

const Profile = () => {
  const userStats = [
    { icon: Mic2, label: 'Podcasts', value: '24' },
    { icon: Users, label: 'Followers', value: '1.2K' },
    { icon: Heart, label: 'Likes', value: '4.8K' },
    { icon: Play, label: 'Total Plays', value: '28.5K' },
  ];

  const userPodcasts = [
    {
      id: 1,
      title: 'The Future of AI in 2025',
      thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995',
      plays: '12.5K',
      likes: '2.8K',
      date: '2 days ago'
    },
    {
      id: 2,
      title: 'Machine Learning Basics',
      thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485',
      plays: '8.2K',
      likes: '1.5K',
      date: '1 week ago'
    },
    {
      id: 3,
      title: 'Web Development Trends',
      thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479',
      plays: '6.7K',
      likes: '1.2K',
      date: '2 weeks ago'
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Profile Header */}
      <div className="relative mb-8">
        {/* Cover Image */}
        <div className="h-48 md:h-64 rounded-xl overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1579546929518-9e396f3cc809"
            alt="Cover"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Profile Info */}
        <div className="absolute left-8 -bottom-16 flex items-end gap-6">
          <img
            src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde"
            alt="Profile"
            className="w-32 h-32 rounded-full border-4 border-gray-900"
          />
          <div className="mb-4">
            <h1 className="text-2xl font-bold">Alex Johnson</h1>
            <p className="text-gray-400">Tech Enthusiast & Podcast Creator</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="absolute right-8 bottom-4 flex gap-4">
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700">
            <Edit3 className="w-4 h-4" />
            <span>Edit Profile</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-gray-800 rounded-lg hover:bg-gray-700">
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>
          <button className="p-2 bg-gray-800 rounded-lg hover:bg-gray-700">
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8 mt-20">
        {userStats.map((stat) => (
          <div key={stat.label} className="bg-gray-800 rounded-lg p-4">
            <div className="flex items-center gap-3 mb-2">
              <stat.icon className="w-5 h-5 text-primary-500" />
              <span className="text-gray-400">{stat.label}</span>
            </div>
            <div className="text-2xl font-bold">{stat.value}</div>
          </div>
        ))}
      </div>

      {/* Bio */}
      <div className="bg-gray-800 rounded-xl p-6 mb-8">
        <h2 className="text-xl font-semibold mb-4">About Me</h2>
        <p className="text-gray-300 leading-relaxed">
          Tech enthusiast and podcast creator focused on making complex topics accessible
          to everyone. Specializing in AI, machine learning, and web development content.
          Join me on this journey of continuous learning and discovery.
        </p>
      </div>

      {/* User's Podcasts */}
      <div>
        <h2 className="text-xl font-semibold mb-6">My Podcasts</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {userPodcasts.map((podcast) => (
            <div
              key={podcast.id}
              className="bg-gray-800 rounded-lg overflow-hidden hover:transform hover:scale-105 transition-all duration-200"
            >
              <div className="relative aspect-video">
                <img
                  src={podcast.thumbnail}
                  alt={podcast.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <button className="p-4 rounded-full bg-primary-500 hover:bg-primary-600">
                    <Play className="w-6 h-6" />
                  </button>
                </div>
              </div>
              
              <div className="p-4">
                <h3 className="font-medium mb-2">{podcast.title}</h3>
                <div className="flex items-center justify-between text-sm text-gray-400">
                  <div className="flex items-center gap-2">
                    <Play className="w-4 h-4" />
                    <span>{podcast.plays}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Heart className="w-4 h-4" />
                    <span>{podcast.likes}</span>
                  </div>
                  <span>{podcast.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;