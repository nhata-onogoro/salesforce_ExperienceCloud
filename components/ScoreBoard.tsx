import React from 'react';
import { Target, CheckCircle2 } from 'lucide-react';

interface ScoreBoardProps {
  score: number;
  totalAnswered: number;
}

export const ScoreBoard: React.FC<ScoreBoardProps> = ({ score, totalAnswered }) => {
  const accuracy = totalAnswered > 0 ? Math.round((score / totalAnswered) * 100) : 0;

  return (
    <div className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-sm shadow-sm z-50 border-b border-gray-100">
      <div className="max-w-3xl mx-auto px-4 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
           <h1 className="text-sm font-bold text-salesforce-dark hidden sm:block">Experience Cloud Consultant</h1>
           <span className="text-xs font-semibold bg-salesforce-blue text-white px-2 py-0.5 rounded sm:hidden">Exam Prep</span>
        </div>
        
        <div className="flex gap-4 text-sm font-medium">
          <div className="flex items-center gap-1.5 text-green-600">
            <CheckCircle2 size={16} />
            <span>{score} / {totalAnswered}</span>
          </div>
          <div className="flex items-center gap-1.5 text-salesforce-dark">
            <Target size={16} />
            <span>{accuracy}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};