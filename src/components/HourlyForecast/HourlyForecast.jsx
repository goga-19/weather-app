import React from 'react';
import WeatherIcon from '../WeatherIcon/WeatherIcon';
import './HourlyForecast.css';

const HourlyForecast = ({ forecastData }) => {
  if (!forecastData || !forecastData.list) return null;

  // Показываем следующие 5 периодов (каждые 3 часа)
  const nextHours = forecastData.list.slice(0, 5);

  const formatTime = (timestamp) => {
    const date = new Date(timestamp * 1000);
    return date.toLocaleTimeString('en-US', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
  };

  return (
    <div className="hourly-forecast">
      <h3>Hourly Forecast</h3>
      <div className="hourly-list">
        {nextHours.map((item, index) => (
          <div key={index} className="hourly-item">
            <div className="hourly-time">{formatTime(item.dt)}</div>
            <WeatherIcon iconId={item.weather[0].icon} size="small" />
            <div className="hourly-temp">{Math.round(item.main.temp)}°</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HourlyForecast;