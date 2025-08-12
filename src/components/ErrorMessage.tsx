import React from 'react';
import { AlertTriangle, RefreshCw, MapPin } from 'lucide-react';

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
  onLocationRetry?: () => void;
  showLocationOption?: boolean;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ 
  message, 
  onRetry, 
  onLocationRetry, 
  showLocationOption = false 
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-20">
      <div className="bg-white/10 backdrop-blur-md border border-red-300/20 rounded-3xl p-8 max-w-md mx-auto text-center">
        {/* Error icon */}
        <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <AlertTriangle className="w-8 h-8 text-red-400" />
        </div>
        
        {/* Error message */}
        <h3 className="text-xl font-bold text-white mb-3">Oops! Something went wrong</h3>
        <p className="text-white/70 mb-8 leading-relaxed">{message}</p>
        
        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          {onRetry && (
            <button
              onClick={onRetry}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-2xl hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all duration-300 font-medium"
            >
              <RefreshCw className="w-4 h-4" />
              Try Again
            </button>
          )}
          
          {showLocationOption && onLocationRetry && (
            <button
              onClick={onLocationRetry}
              className="flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md border border-white/20 text-white rounded-2xl hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/30 transition-all duration-300 font-medium"
            >
              <MapPin className="w-4 h-4" />
              Use Location
            </button>
          )}
        </div>
        
        {/* Helpful suggestions */}
        <div className="mt-8 p-4 bg-white/5 rounded-2xl">
          <p className="text-white/60 text-sm mb-2">Suggestions:</p>
          <ul className="text-white/50 text-sm text-left space-y-1">
            <li>• Check your internet connection</li>
            <li>• Try searching for a different city</li>
            <li>• Make sure the city name is spelled correctly</li>
            {showLocationOption && <li>• Allow location access for better results</li>}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default ErrorMessage;