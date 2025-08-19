import React from 'react';
import { Outlet } from 'react-router-dom';
import { LayoutDashboard, Mic2, BarChart2, Upload } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const DashboardLayout = () => {
  const location = useLocation();
  
  const navItems = [
    { icon: LayoutDashboard, label: 'Overview', path: '/dashboard' },
    { icon: Mic2, label: 'My Podcasts', path: '/dashboard/mypodcasts' },
    { icon: Upload, label: 'Upload New', path: '/dashboard/upload' },
    // { icon: BarChart2, label: 'Analytics', path: '/dashboard/analytics' },
  ];

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-gray-900/50 backdrop-blur-sm">
      <div className="container mx-auto py-6 px-4">
        <div className="flex flex-col gap-6">
          {/* Dashboard Navigation */}
          <nav className="flex items-center gap-2 p-1 bg-gray-800 rounded-lg w-fit">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-primary-500 text-white'
                      : 'hover:bg-gray-700 text-gray-400'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Dashboard Content */}
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;