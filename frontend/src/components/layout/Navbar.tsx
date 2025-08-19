import React, { useState } from 'react';
import { Search, Upload, Bell, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && searchQuery.trim()) {
      navigate(`/?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery(""); // optional: clear input
    }
  };

  return (
    <div className="fixed top-0 right-0 left-0 lg:left-64 h-16 bg-gray-900/95 backdrop-blur-sm z-30 border-b border-white/10">
      <div className="flex items-center justify-between h-full px-4">
        <div className="flex-1 max-w-2xl mx-auto">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Search podcasts..."
              className="w-full bg-gray-800 text-white rounded-full py-2 pl-10 pr-4 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          </div>
        </div>
        
        <div className="flex items-center gap-4 ml-4">
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors" onClick={()=>{navigate('/dashboard/upload')}}>
            <Upload className="w-5 h-5" />
          </button>
          {/* <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <Bell className="w-5 h-5" />
          </button> */}
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors" onClick={()=>{navigate('/profile')}}>
            <User className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Navbar;