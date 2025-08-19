import React from "react";
import {
  Home,
  Library,
  ListMusic,
  Heart,
  Upload,
  LayoutDashboard,
  Settings,
  Menu,
  History,
} from "lucide-react";
import { Link } from "react-router-dom";

const Sidebar = ({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}) => {
  const navItems = [
    { icon: Home, label: "Home", path: "/" },
    // { icon: Library, label: 'Categories', path: '/categories' },
    { icon: History, label: "History", path: "/history" },
    // { icon: ListMusic, label: 'Playlists', path: '/playlists' },
    { icon: Heart, label: "Liked Podcasts", path: "/liked" },
    { icon: Upload, label: "My Uploads", path: "/dashboard/mypodcasts" },
    { icon: LayoutDashboard, label: "Dashboard", path: "/dashboard" },
    { icon: Settings, label: "Settings", path: "/settings" },
  ];

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 rounded-lg bg-white/10 backdrop-blur-sm"
      >
        <Menu className="w-6 h-6" />
      </button>

      <div
        className={`fixed top-0 left-0 h-full bg-gray-900 text-white transition-all duration-300 ease-in-out z-40
        ${isOpen ? "w-64" : "w-0 lg:w-64"} overflow-hidden`}
      >
        <div className="flex flex-col h-full">
          <div className="p-5">
            <h1 className="text-4xl font-extrabold bg-gradient-to-r from-purple-500 to-blue-500 bg-clip-text text-transparent">
              {/* AI Wave */}

              <div className="inline-flex items-center bg-gray-800 rounded-xl p-2 border border-gray-700">
                <div className="bg-gradient-to-br from-purple-500 to-blue-600 text-white rounded-md px-2 py-1.5 font-bold text-base">
                  AI
                </div>
                <div className="ml-2 pr-1.5">
                  <div className="text-xs font-medium text-primary-400 leading-none tracking-tight">
                    WAVE
                  </div>
                  <div className="text-xs text-gray-400 leading-none tracking-tight">
                    PODCAST
                  </div>
                </div>
              </div>
            </h1>
          </div>

          <nav className="flex-1">
            <ul className="space-y-2 px-3">
              {navItems.map((item) => (
                <li key={item.label}>
                  <Link
                    to={item.path}
                    className="flex items-center gap-4 px-4 py-3 rounded-lg hover:bg-white/10 transition-colors"
                  >
                    <item.icon className="w-5 h-5" />
                    <span>{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="p-5 border-t border-white/10">
            <p className="text-sm text-gray-400">© 2025 AI Wave Podcast</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
