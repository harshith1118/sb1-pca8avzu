import React from 'react';
import { Cloud, CloudRain, Sun, Wind, Droplets } from 'lucide-react';
import { ForecastDay } from '../types/weather';

interface ForecastListProps {
  forecast: ForecastDay[];
}

const ForecastList: React.FC<ForecastListProps> = ({ forecast }) => {
  const getWeatherIcon = (iconCode: string) => {
    switch (iconCode) {
      case '01d':
      case '01n':
        return <Sun className="w-8 h-8 text-yellow-400" />;
      case '02d':
      case '02n':
      case '03d':
      case '03n':
        return <Cloud className="w-8 h-8 text-gray-300" />;
      case '09d':
      case '09n':
      case '10d':
      case '10n':
        return <CloudRain className="w-8 h-8 text-blue-400" />;
      default:
        return <Cloud className="w-8 h-8 text-gray-300" />;
    }
  };

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 hover:bg-white/15 transition-all duration-300">
      <div className="flex items-center gap-3 mb-6">
        <div className="p-3 bg-white/10 rounded-xl">
          <Cloud className="w-6 h-6 text-blue-300" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">3-Day Forecast</h3>
          <p className="text-white/70">Weather outlook</p>
        </div>
      </div>

      <div className="space-y-4">
        {forecast.map((day, index) => (
          <div 
            key={index} 
            className="bg-white/5 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 group"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/10 rounded-xl group-hover:scale-110 transition-transform duration-300">
                  {getWeatherIcon(day.icon)}
                </div>
                <div>
                  <h4 className="text-white font-semibold text-lg">{day.dayName}</h4>
                  <p className="text-white/70 capitalize">{day.description}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm">
                    <div className="flex items-center gap-1">
                      <Droplets className="w-4 h-4 text-blue-300" />
                      <span className="text-white/70">{day.humidity}%</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Wind className="w-4 h-4 text-green-300" />
                      <span className="text-white/70">{day.windSpeed} km/h</span>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className="flex items-center gap-3">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white">
                      {Math.round(day.maxTemp)}°
                    </div>
                    <div className="text-white/60 text-sm">High</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-semibold text-white/70">
                      {Math.round(day.minTemp)}°
                    </div>
                    <div className="text-white/60 text-sm">Low</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ForecastList;