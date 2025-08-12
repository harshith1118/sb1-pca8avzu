export interface WeatherData {
  name: string;
  country: string;
  temperature: number;
  description: string;
  icon: string;
  humidity: number;
  pressure: number;
  windSpeed: number;
  windDirection: number;
  visibility: number;
  uvIndex: number;
  feelsLike: number;
}

export interface ForecastDay {
  date: string;
  dayName: string;
  icon: string;
  maxTemp: number;
  minTemp: number;
  description: string;
  humidity: number;
  windSpeed: number;
}

export interface AQIData {
  aqi: number;
  level: string;
  color: string;
  pm25: number;
  pm10: number;
  o3: number;
  no2: number;
  so2: number;
  co: number;
}

export interface GeoLocation {
  latitude: number;
  longitude: number;
}