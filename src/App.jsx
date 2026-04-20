import React, { useState, useEffect, useCallback } from 'react';
import CurrentWeather from './components/CurrentWeather/CurrentWeather';
import HourlyForecast from './components/HourlyForecast/HourlyForecast';
import DailyForecast from './components/DailyForecast/DailyForecast';
import AirQuality from './components/AirQuality/AirQuality';
import CitySearch from './components/CitySearch/CitySearch';
import WeatherDetails from './components/WeatherDetails/WeatherDetails';
import { weatherApi } from './services/weatherApi';
import { airPollutionApi } from './services/airPollutionApi';
import { getThemeByWeather } from './utils/themeUtils';
import './App.css';

function App() {
  const [currentWeather, setCurrentWeather] = useState(null);
  const [forecast, setForecast] = useState(null);
  const [airQuality, setAirQuality] = useState(null);
  const [city, setCity] = useState({
    name: 'Moscow',
    lat: 55.75,
    lon: 37.62
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchWeatherData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Используем моки, если нет ключа, или реальный API
      const isMock = !import.meta.env.VITE_OPENWEATHER_API_KEY || import.meta.env.VITE_OPENWEATHER_API_KEY === 'test-key';
      
      let weatherData, forecastData, airQualityData;

      if (isMock) {
        const { mockForecastData, mockAirQualityData } = await import('./services/mocks');
        // Имитация задержки сети
        await new Promise(r => setTimeout(r, 500));
        
        // Формируем фейковые данные для текущего погоды из форкаста
        const firstItem = mockForecastData.list[0];
        weatherData = {
          name: city.name,
          main: firstItem.main,
          weather: firstItem.weather,
          wind: firstItem.wind,
          dt: firstItem.dt
        };
        forecastData = mockForecastData;
        airQualityData = mockAirQualityData;
      } else {
        [weatherData, forecastData, airQualityData] = await Promise.all([
          weatherApi.getCurrentWeather(city.lat, city.lon),
          weatherApi.getForecast(city.lat, city.lon),
          airPollutionApi.getCurrentAirQuality(city.lat, city.lon)
        ]);
      }

      setCurrentWeather(weatherData);
      setForecast(forecastData);
      setAirQuality(airQualityData);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [city.lat, city.lon, city.name]);

  useEffect(() => {
    fetchWeatherData();
    
    // Обновление каждые 3 часа (в миллисекундах)
    const interval = setInterval(fetchWeatherData, 3 * 60 * 60 * 1000);
    
    return () => clearInterval(interval);
  }, [fetchWeatherData]);

  const handleCitySelect = (selectedCity) => {
    setCity(selectedCity);
  };

  // Определяем тему на основе погоды
  const theme = currentWeather 
    ? getThemeByWeather(
        currentWeather.weather[0].main,
        currentWeather.weather[0].icon.endsWith('n')
      )
    : getThemeByWeather('Clear', false);

  if (loading && !currentWeather) {
    return <div className="loading-screen">Loading weather data...</div>;
  }

  if (error) {
    return (
      <div className="error-screen">
        <h2>Error</h2>
        <p>{error}</p>
        <button onClick={fetchWeatherData}>Retry</button>
      </div>
    );
  }

  return (
    <div 
      className="app" 
      style={{
        background: theme.background,
        color: theme.textColor
      }}
    >
      <div className="container">
        <CitySearch onCitySelect={handleCitySelect} />
        
        <div className="weather-grid">
          <div className="main-weather">
            <CurrentWeather data={currentWeather} cityName={city.name} />
            <HourlyForecast forecastData={forecast} />
          </div>
          
          <div className="side-panel">
            <WeatherDetails data={currentWeather} />
            <AirQuality airQualityData={airQuality} />
          </div>
        </div>
        
        <DailyForecast forecastData={forecast} />
      </div>
    </div>
  );
}

export default App;