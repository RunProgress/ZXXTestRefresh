import React from 'react';
import { Star, Flame, Book, Globe, Calendar, Trophy, Award } from 'lucide-react';
import { Achievement } from '../types';

interface AchievementBadgeProps {
  achievement: Achievement;
  size?: 'sm' | 'md' | 'lg';
}

const AchievementBadge: React.FC<AchievementBadgeProps> = ({ achievement, size = 'md' }) => {
  const iconMap: Record<string, React.ElementType> = {
    star: Star,
    fire: Flame,
    book: Book,
    globe: Globe,
    calendar: Calendar,
    trophy: Trophy,
    award: Award,
  };

  const Icon = iconMap[achievement.icon] || Star;

  const sizeClasses = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-20 h-20',
  };

  const iconSizeClasses = {
    sm: 'h-6 w-6',
    md: 'h-8 w-8',
    lg: 'h-10 w-10',
  };

  return (
    <div className="flex flex-col items-center space-y-2">
      <div
        className={`${sizeClasses[size]} rounded-full flex items-center justify-center transition-all duration-300 ${
          achievement.unlocked
            ? 'bg-gradient-to-br from-yellow-400 to-yellow-600 shadow-lg hover:scale-110 hover:shadow-xl'
            : 'bg-gray-200 opacity-50'
        }`}
      >
        <Icon className={`${iconSizeClasses[size]} ${achievement.unlocked ? 'text-white' : 'text-gray-400'}`} />
      </div>
      <div className="text-center">
        <p className={`font-semibold text-sm ${achievement.unlocked ? 'text-gray-900' : 'text-gray-400'}`}>
          {achievement.name}
        </p>
        <p className={`text-xs ${achievement.unlocked ? 'text-gray-600' : 'text-gray-400'}`}>
          {achievement.description}
        </p>
        {achievement.unlocked && achievement.unlockedAt && (
          <p className="text-xs text-gray-500 mt-1">
            {achievement.unlockedAt.toLocaleDateString()}
          </p>
        )}
      </div>
    </div>
  );
};

export default AchievementBadge;
