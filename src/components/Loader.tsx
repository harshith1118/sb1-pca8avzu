import React from 'react';
import { Cloud, Sun, CloudRain } from 'lucide-react';

interface LoaderProps {
  message?: string;
}

const Loader: React.FC<LoaderProps> = ({ message = 'Loading weather data...' }) => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="relative mb-8">
        {/* Animated weather icons */}
        <div className="flex items-center gap-4 animate-pulse">
          <Sun className="w-8 h-8 text-yellow-400 animate-spin" style={{ animationDuration: '3s' }} />
          <Cloud className="w-10 h-10 text-white animate-bounce" style={{ animationDelay: '0.5s' }} />
          <CloudRain className="w-8 h-8 text-blue-400 animate-pulse" style={{ animationDelay: '1s' }} />
        </div>
        
        {/* Animated dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          <div className="w-3 h-3 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0s' }}></div>
          <div className="w-3 h-3 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          <div className="w-3 h-3 bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
        </div>
      </div>
      
      <div className="text-center">
        <p className="text-white text-lg font-medium mb-2">{message}</p>
        <p className="text-white/70">Please wait a moment...</p>
      </div>
      
      {/* Animated progress bar */}
      <div className="w-64 h-2 bg-white/20 rounded-full mt-6 overflow-hidden">
        <div className="h-full bg-gradient-to-r from-blue-400 to-purple-500 rounded-full animate-pulse"></div>
      </div>
    </div>
  );
};

export default Loader;