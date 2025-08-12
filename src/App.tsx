import React, { useState, useEffect } from 'react';
import { Cloud } from 'lucide-react';
import SearchBar from './components/SearchBar';
import WeatherCard from './components/WeatherCard';
import AQICard from './components/AQICard';
import ForecastList from './components/ForecastList';
import Loader from './components/Loader';
import ErrorMessage from './components/ErrorMessage';
import { weatherService } from './services/weatherService';
import { WeatherData, ForecastDay, AQIData } from './types/weather';

function App() {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [aqi, setAqi] = useState<AQIData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLocationLoading, setIsLocationLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [currentCity, setCurrentCity] = useState('');

  useEffect(() => {
    // Load default city on mount
    handleSearch('New York');
  }, []);

  const handleSearch = async (city: string) => {
    if (!city.trim()) return;
    
    setIsLoading(true);
    setError(null);
    setCurrentCity(city);

    try {
      // Fetch all data in parallel
      const [weatherData, forecastData, aqiData] = await Promise.all([
        weatherService.getCurrentWeather(city),
        weatherService.getForecast(city),
        weatherService.getAQI(city),
      ]);

      setWeather(weatherData);
      setForecast(forecastData);
      setAqi(aqiData);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch weather data');
      setWeather(null);
      setForecast([]);
      setAqi(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLocationClick = async () => {
    setIsLocationLoading(true);
    setError(null);

    try {
      const location = await weatherService.getCurrentPosition();
      const weatherData = await weatherService.getWeatherByCoords(
        location.latitude, 
        location.longitude
      );
      
      // Use the location-based weather data to search for the city
      handleSearch(weatherData.name);
    } catch (err) {
      setError('Unable to access your location. Please search for a city manually.');
    } finally {
      setIsLocationLoading(false);
    }
  };

  const handleRetry = () => {
    if (currentCity) {
      handleSearch(currentCity);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-blue-800 to-purple-900">
      {/* Header */}
      <header className="pt-8 pb-4">
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-white/10 backdrop-blur-md rounded-2xl">
              <Cloud className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold text-white">WeatherScope</h1>
          </div>
          <p className="text-white/70 text-lg">Your comprehensive weather companion</p>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 pb-8">
        {/* Search Bar */}
        <SearchBar
          onSearch={handleSearch}
          onLocationClick={handleLocationClick}
          isLoading={isLoading}
          isLocationLoading={isLocationLoading}
        />

        {/* Loading State */}
        {isLoading && (
          <Loader message="Fetching the latest weather information..." />
        )}

        {/* Error State */}
        {error && !isLoading && (
          <ErrorMessage
            message={error}
            onRetry={handleRetry}
            onLocationRetry={handleLocationClick}
            showLocationOption={true}
          />
        )}

        {/* Weather Content */}
        {!isLoading && !error && weather && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Current Weather - spans 2 columns on large screens */}
            <div className="lg:col-span-2">
              <WeatherCard weather={weather} />
            </div>

            {/* Air Quality Index */}
            <div className="lg:col-span-1">
              {aqi && <AQICard aqi={aqi} />}
            </div>

            {/* 3-Day Forecast - spans full width */}
            <div className="lg:col-span-3">
              {forecast.length > 0 && <ForecastList forecast={forecast} />}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="py-8 text-center">
        <div className="container mx-auto px-4">
          <p className="text-white/50">
            Weather data provided by OpenWeather & AQICN APIs
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;