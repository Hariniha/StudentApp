import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

const colorClasses = {
  blue: 'bg-blue-500 text-white',
  purple: 'bg-purple-500 text-white',
  teal: 'bg-teal-500 text-white',
  green: 'bg-green-500 text-white',
  yellow: 'bg-yellow-500 text-white',
  red: 'bg-red-500 text-white',
};

import { User, Book, Star, TrendingUp } from 'lucide-react';

export const StatsCard = () => {
  // Mock data for demonstration
  const mockStats = [
    {
      title: 'Total Students',
      value: 120,
      
      trend: { isPositive: true, value: '+5%' },
      color: 'blue',
    },
    {
      title: 'Courses Completed',
      value: 34,
      
      trend: { isPositive: true, value: '+2%' },
      color: 'teal',
    },
    {
      title: 'Average Score',
      value: '78%',
      
      trend: { isPositive: false, value: '-1%' },
      color: 'yellow',
    },
    {
      title: 'Progress',
      value: 'Good',
      
      trend: { isPositive: true, value: '+3%' },
      color: 'green',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {mockStats.map((stat, idx) => (
        <div key={idx} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-shadow">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">{stat.title}</p>
              <p className="text-2xl font-bold text-gray-900 mt-2">{stat.value}</p>
              {stat.trend && (
                <p className={`text-sm mt-2 ${
                  stat.trend.isPositive ? 'text-green-600' : 'text-red-600'
                }`}>
                  {stat.trend.isPositive ? '↗' : '↘'} {stat.trend.value}
                </p>
              )}
            </div>
            
          </div>
        </div>
      ))}
    </div>
  );
};
