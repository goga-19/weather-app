import React from 'react';
import WeatherIcon from '../WeatherIcon/WeatherIcon';
import './DailyForecast.css';

const DailyForecast = ({ forecastData }) => {
  if (!forecastData || !forecastData.list) return null;

  // Группируем данные по дням
  const dailyData = forecastData.list.reduce((acc, item) => {
    const date = new Date(item.dt * 1000).toLocaleDateString('en-US', { 
      weekday: 'long',
      month: 'short',
      day: 'numeric'
    });
    
    if (!acc[date]) {
      acc[date] = {
        temps: [],
        weather: item.weather[0],
        dt: item.dt
      };
    }
    acc[date].temps.push(item.main.temp);
    return acc;
  }, {});

  const days = Object.entries(dailyData).slice(0, 7);

  return (
    <div className="daily-forecast">
      <h3>7-Day Forecast</h3>
      <div className="daily-list">
        {days.map(([date, data], index) => {
          const minTemp = Math.min(...data.temps);
          const maxTemp = Math.max(...data.temps);
          
          return (
            <div key={index} className="daily-item">
              <div className="daily-date">{date}</div>
              <WeatherIcon iconId={data.weather.icon} size="small" />
              <div className="daily-temps">
                <span className="temp-max">{Math.round(maxTemp)}°</span>
                <span className="temp-min">{Math.round(minTemp)}°</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DailyForecast;