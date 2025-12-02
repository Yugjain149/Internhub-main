import React from 'react';
import { Card, CardContent } from './Card';
import type { LucideIcon } from 'lucide-react';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  trend?: {
    value: string;
    isPositive: boolean;
  };
  color?: 'primary' | 'success' | 'warning' | 'danger' | 'info';
  loading?: boolean;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon: Icon,
  trend,
  color = 'primary',
  loading = false,
}) => {
  const gradientClasses = {
    primary: 'from-blue-500 to-blue-600',
    success: 'from-green-500 to-emerald-600',
    warning: 'from-amber-500 to-orange-600',
    danger: 'from-red-500 to-rose-600',
    info: 'from-cyan-500 to-blue-600',
  };

  return (
    <Card className="overflow-hidden hover:shadow-xl transform hover:-translate-y-1 transition-all duration-300 group border-0">
      <div className={`absolute inset-0 bg-gradient-to-br ${gradientClasses[color]} opacity-5 group-hover:opacity-10 transition-opacity duration-300`}></div>
      <CardContent className="p-6 relative">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">{title}</p>
            {loading ? (
              <div className="h-10 w-28 bg-gray-200 dark:bg-gray-700 animate-pulse rounded-lg"></div>
            ) : (
              <p className="text-4xl font-bold bg-gradient-to-r bg-clip-text text-transparent from-gray-900 to-gray-600 dark:from-white dark:to-gray-300 animate-fadeIn">
                {value}
              </p>
            )}
          </div>
          <div className={`p-4 rounded-2xl bg-gradient-to-br ${gradientClasses[color]} shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
            <Icon className="w-7 h-7 text-white" />
          </div>
        </div>
        {trend && !loading && (
          <div className={`flex items-center gap-2 px-3 py-2 rounded-lg ${trend.isPositive ? 'bg-green-100 dark:bg-green-900/30' : 'bg-red-100 dark:bg-red-900/30'}`}>
            {trend.isPositive ? (
              <TrendingUp className="w-4 h-4 text-green-600 dark:text-green-400" />
            ) : (
              <TrendingDown className="w-4 h-4 text-red-600 dark:text-red-400" />
            )}
            <span className={`text-sm font-semibold ${trend.isPositive ? 'text-green-700 dark:text-green-300' : 'text-red-700 dark:text-red-300'}`}>
              {trend.value}
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default StatCard;
