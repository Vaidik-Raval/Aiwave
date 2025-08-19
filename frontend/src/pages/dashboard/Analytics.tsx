import React from 'react';
import { BarChart, Activity, Users, Clock, Globe2 } from 'lucide-react';

const Analytics = () => {
  const performanceData = [
    { date: 'Mon', plays: 1200 },
    { date: 'Tue', plays: 1800 },
    { date: 'Wed', plays: 1400 },
    { date: 'Thu', plays: 2200 },
    { date: 'Fri', plays: 1900 },
    { date: 'Sat', plays: 2400 },
    { date: 'Sun', plays: 2100 },
  ];

  const maxPlays = Math.max(...performanceData.map(d => d.plays));

  return (
    <div className="space-y-6">
      {/* Performance Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gray-800 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-3">
            <Activity className="w-5 h-5 text-primary-500" />
            <span className="text-sm text-gray-400">Total Plays</span>
          </div>
          <div className="text-2xl font-bold">13.2K</div>
          <div className="text-sm text-green-500">+12% from last week</div>
        </div>
        <div className="bg-gray-800 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-3">
            <Users className="w-5 h-5 text-primary-500" />
            <span className="text-sm text-gray-400">Unique Listeners</span>
          </div>
          <div className="text-2xl font-bold">4.8K</div>
          <div className="text-sm text-green-500">+8% from last week</div>
        </div>
        <div className="bg-gray-800 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-3">
            <Clock className="w-5 h-5 text-primary-500" />
            <span className="text-sm text-gray-400">Avg. Listen Time</span>
          </div>
          <div className="text-2xl font-bold">12:45</div>
          <div className="text-sm text-green-500">+2m from last week</div>
        </div>
        <div className="bg-gray-800 rounded-lg p-4">
          <div className="flex items-center gap-3 mb-3">
            <Globe2 className="w-5 h-5 text-primary-500" />
            <span className="text-sm text-gray-400">Countries</span>
          </div>
          <div className="text-2xl font-bold">32</div>
          <div className="text-sm text-green-500">+3 new countries</div>
        </div>
      </div>

      {/* Weekly Performance Chart */}
      <div className="bg-gray-800 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-4">Weekly Performance</h3>
        <div className="h-64 flex items-end gap-2">
          {performanceData.map((data) => (
            <div key={data.date} className="flex-1 flex flex-col items-center gap-2">
              <div 
                className="w-full bg-primary-500/20 rounded-t-lg hover:bg-primary-500/30 transition-colors"
                style={{ height: `${(data.plays / maxPlays) * 100}%` }}
              >
                <div
                  className="w-full bg-primary-500 rounded-t-lg"
                  style={{ height: `${(data.plays / maxPlays) * 100}%` }}
                />
              </div>
              <span className="text-sm text-gray-400">{data.date}</span>
              <span className="text-sm font-medium">{data.plays}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Top Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Top Performing Content</h3>
          <div className="space-y-4">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-lg bg-gray-700/50">
                <div className="text-2xl font-bold text-primary-500">#{i + 1}</div>
                <div className="flex-1">
                  <h4 className="font-medium">The Future of AI in 2025</h4>
                  <div className="text-sm text-gray-400">2.4K plays • 342 likes</div>
                </div>
                <BarChart className="w-5 h-5 text-gray-400" />
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gray-800 rounded-lg p-6">
          <h3 className="text-lg font-semibold mb-4">Listener Demographics</h3>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>United States</span>
                <span>45%</span>
              </div>
              <div className="h-2 bg-gray-700 rounded-full">
                <div className="h-full w-[45%] bg-primary-500 rounded-full" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>United Kingdom</span>
                <span>25%</span>
              </div>
              <div className="h-2 bg-gray-700 rounded-full">
                <div className="h-full w-[25%] bg-primary-500 rounded-full" />
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Canada</span>
                <span>15%</span>
              </div>
              <div className="h-2 bg-gray-700 rounded-full">
                <div className="h-full w-[15%] bg-primary-500 rounded-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;