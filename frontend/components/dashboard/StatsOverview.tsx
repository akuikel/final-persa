'use client';

import { useState, useEffect } from 'react';
import { Phone, Clock, TrendingUp } from 'lucide-react';

interface DashboardStats {
  callsCompleted: number;
  timeSaved: number;
  successRate: number;
}

export function StatsOverview() {
  const [stats, setStats] = useState<DashboardStats>({
    callsCompleted: 0,
    timeSaved: 0,
    successRate: 0,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await fetch('/api/dashboard/stats');

        if (!response.ok) {
          throw new Error('Failed to fetch stats');
        }

        const data = await response.json();

        if (data.success) {
          setStats(data.data);
        } else {
          throw new Error(data.error || 'Failed to fetch stats');
        }
      } catch (error) {
        console.error('Error fetching dashboard stats:', error);
        setError(error instanceof Error ? error.message : 'Failed to load stats');
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mb-6 lg:mb-8">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-700 p-4 lg:p-6 rounded-lg animate-pulse"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-20 mb-2"></div>
                <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-16"></div>
              </div>
              <div className="h-6 w-6 lg:h-8 lg:w-8 bg-gray-300 dark:bg-gray-600 rounded"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mb-6 lg:mb-8">
        <div className="md:col-span-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 p-4 rounded-lg">
          <p className="text-red-600 dark:text-red-400 text-sm">Failed to load dashboard stats: {error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <div className="bg-card border border-border shadow-sm rounded-2xl p-8 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-2">Calls Completed</p>
            <p className="text-5xl font-black text-foreground">{stats.callsCompleted}</p>
          </div>
          <div className="p-4 bg-muted rounded-2xl">
            <Phone className="h-8 w-8 text-muted-foreground" />
          </div>
        </div>
      </div>

      <div className="bg-card border border-border shadow-sm rounded-2xl p-8 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-2">Time Saved</p>
            <p className="text-5xl font-black text-foreground">{stats.timeSaved}h</p>
          </div>
          <div className="p-4 bg-muted rounded-2xl">
            <Clock className="h-8 w-8 text-muted-foreground" />
          </div>
        </div>
      </div>

      <div className="bg-card border border-border shadow-sm rounded-2xl p-8 hover:shadow-md transition-shadow">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em] mb-2">Success Rate</p>
            <p className="text-5xl font-black text-foreground">{stats.successRate}%</p>
          </div>
          <div className="p-4 bg-muted rounded-2xl">
            <TrendingUp className="h-8 w-8 text-muted-foreground" />
          </div>
        </div>
      </div>
    </div>
  );
}
