import axios from 'axios';
import { WeatherData, ForecastDay, AQIData, GeoLocation } from '../types/weather';

// Mock API keys - In production, these would come from environment variables
const OPENWEATHER_API_KEY = 'demo_key';
const AQICN_API_KEY = 'demo_key';

// Mock data for demonstration
const mockWeatherData: WeatherData = {
  name: 'New York',
  country: 'US',
  temperature: 22,
  description: 'Partly cloudy',
  icon: '02d',
  humidity: 65,
  pressure: 1013,
  windSpeed: 3.6,
  windDirection: 230,
  visibility: 10,
  uvIndex: 5,
  feelsLike: 24,
};

const mockForecastData: ForecastDay[] = [
  {
    date: '2025-01-12',
    dayName: 'Today',
    icon: '02d',
    maxTemp: 24,
    minTemp: 18,
    description: 'Partly cloudy',
    humidity: 65,
    windSpeed: 3.6,
  },
  {
    date: '2025-01-13',
    dayName: 'Tomorrow',
    icon: '01d',
    maxTemp: 26,
    minTemp: 20,
    description: 'Sunny',
    humidity: 58,
    windSpeed: 2.8,
  },
  {
    date: '2025-01-14',
    dayName: 'Tuesday',
    icon: '03d',
    maxTemp: 23,
    minTemp: 17,
    description: 'Cloudy',
    humidity: 72,
    windSpeed: 4.2,
  },
];

const mockAQIData: AQIData = {
  aqi: 85,
  level: 'Moderate',
  color: 'yellow',
  pm25: 35,
  pm10: 55,
  o3: 120,
  no2: 40,
  so2: 15,
  co: 0.8,
};

export const weatherService = {
  async getCurrentWeather(city: string): Promise<WeatherData> {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock API response - would normally call OpenWeather API
    if (city.toLowerCase() === 'invalid') {
      throw new Error('City not found');
    }
    
    return {
      ...mockWeatherData,
      name: city,
    };
  },

  async getWeatherByCoords(lat: number, lon: number): Promise<WeatherData> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return mockWeatherData;
  },

  async getForecast(city: string): Promise<ForecastDay[]> {
    await new Promise(resolve => setTimeout(resolve, 800));
    return mockForecastData;
  },

  async getAQI(city: string): Promise<AQIData> {
    await new Promise(resolve => setTimeout(resolve, 600));
    
    // Vary AQI based on city for demo
    const cityAQI = city.length * 10 + Math.floor(Math.random() * 50);
    const getAQILevel = (aqi: number) => {
      if (aqi <= 50) return { level: 'Good', color: 'green' };
      if (aqi <= 100) return { level: 'Moderate', color: 'yellow' };
      if (aqi <= 150) return { level: 'Unhealthy for Sensitive Groups', color: 'orange' };
      if (aqi <= 200) return { level: 'Unhealthy', color: 'red' };
      return { level: 'Very Unhealthy', color: 'purple' };
    };

    const { level, color } = getAQILevel(cityAQI);
    
    return {
      ...mockAQIData,
      aqi: cityAQI,
      level,
      color,
    };
  },

  getCurrentPosition(): Promise<GeoLocation> {
    return new Promise((resolve, reject) => {
      if (!navigator.geolocation) {
        reject(new Error('Geolocation is not supported'));
        return;
      }

      navigator.geolocation.getCurrentPosition(
        (position) => {
          resolve({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (error) => {
          reject(new Error('Unable to retrieve location'));
        },
        { timeout: 10000 }
      );
    });
  },
};