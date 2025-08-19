import React from 'react';
import { Play, Plus, ListMusic, Clock, Heart, Trash2 } from 'lucide-react';

const Playlists = () => {
  const playlists = [
    {
      id: 1,
      name: 'Tech Favorites',
      description: 'Best tech podcasts collection',
      podcastCount: 12,
      totalDuration: '4h 32m',
      thumbnail: 'https://images.unsplash.com/photo-1677442136019-21780ecad995'
    },
    {
      id: 2,
      name: 'AI & ML',
      description: 'Artificial Intelligence insights',
      podcastCount: 8,
      totalDuration: '3h 15m',
      thumbnail: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485'
    },
    {
      id: 3,
      name: 'Web Dev',
      description: 'Web development tutorials',
      podcastCount: 15,
      totalDuration: '5h 45m',
      thumbnail: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479'
    }
  ];

  const autoPlaylists = [
    {
      id: 'recent',
      name: 'Recently Played',
      icon: Clock,
      count: 24
    },
    {
      id: 'liked',
      name: 'Liked Podcasts',
      icon: Heart,
      count: 48
    },
    {
      id: 'ai-recommended',
      name: 'AI Recommended',
      icon: ListMusic,
      count: 15
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Your Playlists</h1>
        <button className="flex items-center gap-2 px-4 py-2 bg-primary-500 rounded-lg hover:bg-primary-600">
          <Plus className="w-5 h-5" />
          <span>Create Playlist</span>
        </button>
      </div>

      {/* Auto-Generated Playlists */}
      <div className="mb-12">
        <h2 className="text-xl font-semibold mb-4">Auto Playlists</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {autoPlaylists.map((playlist) => (
            <div
              key={playlist.id}
              className="bg-gray-800 rounded-lg p-4 hover:bg-gray-700 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gray-700 rounded-lg">
                  <playlist.icon className="w-6 h-6 text-primary-500" />
                </div>
                <div>
                  <h3 className="font-medium">{playlist.name}</h3>
                  <p className="text-sm text-gray-400">{playlist.count} podcasts</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Custom Playlists */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Custom Playlists</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {playlists.map((playlist) => (
            <div
              key={playlist.id}
              className="bg-gray-800 rounded-lg overflow-hidden group hover:transform hover:scale-105 transition-all duration-200"
            >
              <div className="relative aspect-video">
                <img
                  src={playlist.thumbnail}
                  alt={playlist.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <button className="p-4 rounded-full bg-primary-500 hover:bg-primary-600">
                    <Play className="w-6 h-6" />
                  </button>
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-medium">{playlist.name}</h3>
                  <button className="p-2 text-gray-400 hover:text-red-500 rounded-lg hover:bg-gray-700">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
                <p className="text-sm text-gray-400 mb-3">{playlist.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-400">
                  <span>{playlist.podcastCount} podcasts</span>
                  <span>{playlist.totalDuration}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Playlists;