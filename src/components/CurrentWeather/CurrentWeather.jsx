import React from 'react';
import WeatherIcon from '../WeatherIcon/WeatherIcon';
import './CurrentWeather.css';

const CurrentWeather = ({ data, cityName }) => {
  if (!data) return null;

  const { temp, feels_like, humidity } = data.main;
  const weather = data.weather[0];
  const windSpeed = data.wind.speed;

  return (
    <div className="current-weather">
      <h2 className="city-name">{cityName || data.name}</h2>
      <div className="current-temp">
        <span className="temp-value">{Math.round(temp)}°</span>
        <WeatherIcon iconId={weather.icon} description={weather.description} size="large" />
      </div>
      <div className="weather-description">{weather.description}</div>
      <div className="weather-details">
        <div className="detail">
          <span className="detail-label">Feels like</span>
          <span className="detail-value">{Math.round(feels_like)}°</span>
        </div>
        <div className="detail">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{humidity}%</span>
        </div>
        <div className="detail">
          <span className="detail-label">Wind</span>
          <span className="detail-value">{windSpeed} m/s</span>
        </div>
      </div>
    </div>
  );
};

export default CurrentWeather;