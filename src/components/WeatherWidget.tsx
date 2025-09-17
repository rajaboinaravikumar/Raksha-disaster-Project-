/**
 * Project RAKSHA - Weather Widget Component
 * 
 * Displays current weather information and warnings
 */

import React, { useState, useEffect } from 'react';
import { Cloud, Sun, CloudRain, Wind, Thermometer, Droplets, Eye, AlertTriangle } from 'lucide-react';

interface WeatherData {
  location: string;
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  visibility: number;
  warning?: string;
  icon: string;
}

// Mock weather data - in a real app, this would come from a weather API
const mockWeatherData: WeatherData = {
  location: 'Mumbai, Maharashtra',
  temperature: 28,
  condition: 'Partly Cloudy',
  humidity: 75,
  windSpeed: 12,
  visibility: 8,
  warning: 'Heavy rainfall expected in the next 24 hours',
  icon: 'partly-cloudy'
};

const getWeatherIcon = (condition: string) => {
  switch (condition.toLowerCase()) {
    case 'sunny':
    case 'clear':
      return <Sun className="h-8 w-8 text-yellow-500" />;
    case 'cloudy':
    case 'partly cloudy':
      return <Cloud className="h-8 w-8 text-gray-500" />;
    case 'rainy':
    case 'rain':
      return <CloudRain className="h-8 w-8 text-blue-500" />;
    default:
      return <Cloud className="h-8 w-8 text-gray-500" />;
  }
};

const WeatherWidget: React.FC = () => {
  const [weather, setWeather] = useState<WeatherData>(mockWeatherData);
  const [loading, setLoading] = useState(false);

  // In a real app, you would fetch weather data from an API
  useEffect(() => {
    // Simulate API call
    setLoading(true);
    setTimeout(() => {
      setWeather(mockWeatherData);
      setLoading(false);
    }, 1000);
  }, []);

  if (loading) {
    return (
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="animate-pulse">
          <div className="h-6 bg-gray-200 rounded mb-4"></div>
          <div className="h-16 bg-gray-200 rounded mb-4"></div>
          <div className="space-y-2">
            <div className="h-4 bg-gray-200 rounded"></div>
            <div className="h-4 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Weather Conditions</h3>
        <span className="text-sm text-gray-500">
          {new Date().toLocaleDateString('en-IN', { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric' 
          })}
        </span>
      </div>

      {/* Weather Warning */}
      {weather.warning && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mb-4">
          <div className="flex items-start gap-2">
            <AlertTriangle className="h-5 w-5 text-yellow-600 mt-0.5 flex-shrink-0" />
            <div>
              <p className="text-yellow-800 font-medium text-sm">Weather Warning</p>
              <p className="text-yellow-700 text-sm">{weather.warning}</p>
            </div>
          </div>
        </div>
      )}

      {/* Main Weather Display */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <p className="text-gray-600 text-sm mb-1">{weather.location}</p>
          <div className="flex items-center gap-3">
            {getWeatherIcon(weather.condition)}
            <div>
              <p className="text-3xl font-bold text-gray-900">{weather.temperature}°C</p>
              <p className="text-gray-600">{weather.condition}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Weather Details */}
      <div className="grid grid-cols-2 gap-4">
        <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
          <Droplets className="h-5 w-5 text-blue-600" />
          <div>
            <p className="text-blue-900 font-medium">{weather.humidity}%</p>
            <p className="text-blue-700 text-xs">Humidity</p>
          </div>
        </div>

        <div className="flex items-center gap-2 p-3 bg-green-50 rounded-lg">
          <Wind className="h-5 w-5 text-green-600" />
          <div>
            <p className="text-green-900 font-medium">{weather.windSpeed} km/h</p>
            <p className="text-green-700 text-xs">Wind Speed</p>
          </div>
        </div>

        <div className="flex items-center gap-2 p-3 bg-orange-50 rounded-lg">
          <Thermometer className="h-5 w-5 text-orange-600" />
          <div>
            <p className="text-orange-900 font-medium">Feels like {weather.temperature + 2}°C</p>
            <p className="text-orange-700 text-xs">Real Feel</p>
          </div>
        </div>

        <div className="flex items-center gap-2 p-3 bg-purple-50 rounded-lg">
          <Eye className="h-5 w-5 text-purple-600" />
          <div>
            <p className="text-purple-900 font-medium">{weather.visibility} km</p>
            <p className="text-purple-700 text-xs">Visibility</p>
          </div>
        </div>
      </div>

      {/* 24-hour Forecast */}
      <div className="mt-6 pt-4 border-t">
        <h4 className="font-medium text-gray-900 mb-3">24-Hour Forecast</h4>
        <div className="flex justify-between text-center">
          {['12 PM', '3 PM', '6 PM', '9 PM'].map((time, index) => (
            <div key={time} className="flex flex-col items-center">
              <p className="text-xs text-gray-600 mb-1">{time}</p>
              <Cloud className="h-4 w-4 text-gray-400 mb-1" />
              <p className="text-sm font-medium">{weather.temperature - index}°</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WeatherWidget;