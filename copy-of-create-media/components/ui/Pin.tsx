import React from 'react';

interface PinProps {
  color?: 'red' | 'blue' | 'yellow';
  className?: string;
}

export const Pin: React.FC<PinProps> = ({ color = 'red', className = '' }) => {
  const colors = {
    red: 'bg-red-600',
    blue: 'bg-blue-600',
    yellow: 'bg-yellow-500',
  };

  return (
    <div className={`relative z-30 flex flex-col items-center ${className}`}>
      {/* Pin Head */}
      <div className={`w-6 h-6 rounded-full shadow-lg ${colors[color]} border border-black/20 relative`}>
         <div className="absolute top-1 left-1 w-2 h-2 bg-white/40 rounded-full"></div>
      </div>
      {/* Pin Shadow on paper */}
      <div className="w-1 h-2 bg-black/30 rounded-full blur-[1px] -mt-1 transform skew-x-12"></div>
    </div>
  );
};