/**
 * Project RAKSHA - Resilience Score Component
 * 
 * Displays the user's resilience score with visual indicators
 * and progress tracking for disaster preparedness.
 */

import React from 'react';
import { Shield, TrendingUp, Award } from 'lucide-react';

interface ResilienceScoreProps {
  score: number;
  maxScore?: number;
  showDetails?: boolean;
}

/**
 * Get score color based on value
 */
const getScoreColor = (score: number, maxScore: number): string => {
  const percentage = (score / maxScore) * 100;
  
  if (percentage >= 80) return 'text-green-600 border-green-200 bg-green-50';
  if (percentage >= 60) return 'text-yellow-600 border-yellow-200 bg-yellow-50';
  if (percentage >= 40) return 'text-orange-600 border-orange-200 bg-orange-50';
  return 'text-red-600 border-red-200 bg-red-50';
};

/**
 * Get score description
 */
const getScoreDescription = (score: number, maxScore: number): string => {
  const percentage = (score / maxScore) * 100;
  
  if (percentage >= 80) return 'Excellent - You are well-prepared for disasters';
  if (percentage >= 60) return 'Good - Keep improving your preparedness';
  if (percentage >= 40) return 'Fair - Consider improving your disaster readiness';
  return 'Needs Attention - Please focus on disaster preparedness';
};

/**
 * Get appropriate icon based on score
 */
const getScoreIcon = (score: number, maxScore: number) => {
  const percentage = (score / maxScore) * 100;
  
  if (percentage >= 80) return Award;
  if (percentage >= 60) return TrendingUp;
  return Shield;
};

const ResilienceScore: React.FC<ResilienceScoreProps> = ({ 
  score, 
  maxScore = 100, 
  showDetails = true 
}) => {
  const percentage = (score / maxScore) * 100;
  const colorClass = getScoreColor(score, maxScore);
  const description = getScoreDescription(score, maxScore);
  const IconComponent = getScoreIcon(score, maxScore);

  return (
    <div className={`rounded-xl border-2 p-6 transition-all duration-200 hover:shadow-lg ${colorClass}`}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <IconComponent className="h-6 w-6" />
          <h3 className="text-lg font-semibold">Resilience Score</h3>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold">{score}</div>
          <div className="text-sm opacity-75">/ {maxScore}</div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
          <div 
            className="h-full bg-current opacity-60 rounded-full transition-all duration-700 ease-out"
            style={{ width: `${Math.min(percentage, 100)}%` }}
          />
        </div>
        <div className="flex justify-between text-xs mt-1 opacity-75">
          <span>0</span>
          <span>{percentage.toFixed(0)}%</span>
          <span>{maxScore}</span>
        </div>
      </div>

      {/* Description */}
      {showDetails && (
        <div>
          <p className="text-sm font-medium mb-2">{description}</p>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div className="text-center p-2 bg-white/50 rounded">
              <div className="font-semibold">Emergency Kit</div>
              <div className="opacity-75">
                {score >= 75 ? '✓' : '○'}
              </div>
            </div>
            <div className="text-center p-2 bg-white/50 rounded">
              <div className="font-semibold">Plan Ready</div>
              <div className="opacity-75">
                {score >= 60 ? '✓' : '○'}
              </div>
            </div>
            <div className="text-center p-2 bg-white/50 rounded">
              <div className="font-semibold">Alert Setup</div>
              <div className="opacity-75">
                {score >= 45 ? '✓' : '○'}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ResilienceScore;