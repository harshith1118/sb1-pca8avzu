import React from 'react';
import { Cloud, Droplets, Wind, Eye, Thermometer, Gauge } from 'lucide-react';
import { WeatherData } from '../types/weather';

interface WeatherCardProps {
  weather: WeatherData;
}

const WeatherCard: React.FC<WeatherCardProps> = ({ weather }) => {
  const getWindDirection = (degree: number) => {
    const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
    return directions[Math.round(degree / 45) % 8];
  };

  const weatherDetails = [
    { icon: Droplets, label: 'Humidity', value: `${weather.humidity}%`, color: 'text-blue-300' },
    { icon: Wind, label: 'Wind', value: `${weather.windSpeed} km/h ${getWindDirection(weather.windDirection)}`, color: 'text-green-300' },
    { icon: Eye, label: 'Visibility', value: `${weather.visibility} km`, color: 'text-purple-300' },
    { icon: Gauge, label: 'Pressure', value: `${weather.pressure} hPa`, color: 'text-orange-300' },
  ];

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 hover:bg-white/15 transition-all duration-300">
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-3 mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
            <Cloud className="w-8 h-8 text-white" />
          </div>
          <div className="text-left">
            <h2 className="text-3xl font-bold text-white">{weather.name}</h2>
            <p className="text-white/70 text-lg">{weather.country}</p>
          </div>
        </div>
        
        <div className="mb-6">
          <div className="text-6xl font-bold text-white mb-2">
            {Math.round(weather.temperature)}°C
          </div>
          <p className="text-xl text-white/80 capitalize">{weather.description}</p>
          <div className="flex items-center justify-center gap-2 mt-2">
            <Thermometer className="w-4 h-4 text-white/60" />
            <span className="text-white/60">Feels like {Math.round(weather.feelsLike)}°C</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {weatherDetails.map((detail, index) => (
          <div key={index} className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all duration-300">
            <div className={`p-2 rounded-xl bg-white/10 ${detail.color}`}>
              <detail.icon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-white/60 text-sm">{detail.label}</p>
              <p className="text-white font-semibold">{detail.value}</p>
            </div>
          </div>
        ))}
      </div>

      {weather.uvIndex && (
        <div className="mt-6 p-4 bg-white/5 rounded-2xl">
          <div className="flex items-center justify-between">
            <span className="text-white/70">UV Index</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-orange-400 rounded-full"></div>
              <span className="text-white font-semibold">{weather.uvIndex}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default WeatherCard;