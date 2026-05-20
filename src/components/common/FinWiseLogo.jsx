import React from 'react';
import { TrendingUp } from 'lucide-react';

export default function FinWiseLogo({ size = 'medium', showText = true, showSlogan = false }) {
  const sizes = {
    small: { container: 'w-8 h-8', icon: 'w-4 h-4', text: 'text-sm', slogan: 'text-[8px]' },
    medium: { container: 'w-12 h-12', icon: 'w-6 h-6', text: 'text-lg', slogan: 'text-[10px]' },
    large: { container: 'w-20 h-20', icon: 'w-10 h-10', text: 'text-3xl', slogan: 'text-xs' }
  };

  const currentSize = sizes[size] || sizes.medium;

  return (
    <div className="flex items-center gap-3">
      {/* Logo Icon */}
      <div className={`relative ${currentSize.container} flex-shrink-0`}>
        {/* Gradient Background Circle */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-blue-500 to-green-600 rounded-xl rotate-6 opacity-90"></div>
        <div className="absolute inset-0 bg-gradient-to-tl from-green-600 via-blue-500 to-blue-600 rounded-xl -rotate-6 opacity-80 animate-pulse"></div>
        
        {/* Icon Container */}
        <div className="relative h-full w-full flex items-center justify-center bg-gradient-to-br from-blue-600 to-green-600 rounded-xl shadow-lg">
          <TrendingUp className={`${currentSize.icon} text-white drop-shadow-lg`} strokeWidth={3} />
        </div>
        
        {/* Sparkle Effect */}
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full animate-ping"></div>
        <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-300 rounded-full"></div>
      </div>
      
      {/* Logo Text */}
      {showText && (
        <div className="flex flex-col">
          <div className={`font-bold ${currentSize.text} leading-tight`}>
            <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
              FIN-WISE
            </span>
          </div>
          <div className={`text-xs ${size === 'large' ? 'text-base' : ''} text-gray-600 font-medium tracking-wide`}>
            INDIA
          </div>
          {showSlogan && (
            <div className={`${currentSize.slogan} font-semibold tracking-wider mt-0.5`}>
              <span className="text-blue-700">TOTAL VISIBILITY.</span>
              <span className="text-green-700 ml-1">TOTAL MOMENTUM.</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}