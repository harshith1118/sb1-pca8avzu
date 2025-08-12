import React from 'react';
import { Leaf, AlertCircle, CheckCircle, XCircle } from 'lucide-react';
import { AQIData } from '../types/weather';

interface AQICardProps {
  aqi: AQIData;
}

const AQICard: React.FC<AQICardProps> = ({ aqi }) => {
  const getAQIColor = (color: string) => {
    switch (color) {
      case 'green': return 'from-green-500 to-emerald-600';
      case 'yellow': return 'from-yellow-500 to-orange-500';
      case 'orange': return 'from-orange-500 to-red-500';
      case 'red': return 'from-red-500 to-red-600';
      case 'purple': return 'from-purple-500 to-purple-700';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getStatusIcon = (color: string) => {
    switch (color) {
      case 'green': return <CheckCircle className="w-5 h-5" />;
      case 'yellow': return <AlertCircle className="w-5 h-5" />;
      default: return <XCircle className="w-5 h-5" />;
    }
  };

  const pollutants = [
    { name: 'PM2.5', value: aqi.pm25, unit: 'μg/m³' },
    { name: 'PM10', value: aqi.pm10, unit: 'μg/m³' },
    { name: 'O₃', value: aqi.o3, unit: 'μg/m³' },
    { name: 'NO₂', value: aqi.no2, unit: 'μg/m³' },
  ];

  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 hover:bg-white/15 transition-all duration-300">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-white/10 rounded-xl">
            <Leaf className="w-6 h-6 text-green-300" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white">Air Quality</h3>
            <p className="text-white/70">Index (AQI)</p>
          </div>
        </div>
        
        <div className={`px-4 py-2 bg-gradient-to-r ${getAQIColor(aqi.color)} rounded-full flex items-center gap-2 text-white font-medium`}>
          {getStatusIcon(aqi.color)}
          <span>{aqi.level}</span>
        </div>
      </div>

      <div className="text-center mb-6">
        <div className="text-5xl font-bold text-white mb-2">
          {aqi.aqi}
        </div>
        <div className="w-full bg-white/10 rounded-full h-3 overflow-hidden">
          <div 
            className={`h-full bg-gradient-to-r ${getAQIColor(aqi.color)} transition-all duration-1000 ease-out`}
            style={{ width: `${Math.min((aqi.aqi / 300) * 100, 100)}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-white/60 mt-2">
          <span>0</span>
          <span>Good</span>
          <span>Moderate</span>
          <span>Unhealthy</span>
          <span>300+</span>
        </div>
      </div>

      <div className="space-y-4">
        <h4 className="text-white font-semibold mb-3">Pollutant Details</h4>
        <div className="grid grid-cols-2 gap-4">
          {pollutants.map((pollutant, index) => (
            <div key={index} className="bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-all duration-300">
              <div className="flex justify-between items-center">
                <span className="text-white/70 text-sm">{pollutant.name}</span>
                <div className="text-right">
                  <span className="text-white font-semibold">{pollutant.value}</span>
                  <span className="text-white/60 text-xs ml-1">{pollutant.unit}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AQICard;