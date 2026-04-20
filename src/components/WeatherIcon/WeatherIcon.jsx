import React from 'react';
import './WeatherIcon.css';

const WeatherIcon = ({ iconId, description, size = 'medium' }) => {
  const iconUrl = `https://openweathermap.org/img/wn/${iconId}@2x.png`;
  
  const sizeClasses = {
    small: 'icon-small',
    medium: 'icon-medium',
    large: 'icon-large'
  };

  return (
    <div className={`weather-icon ${sizeClasses[size]}`}>
      <img 
        src={iconUrl} 
        alt={description || 'Weather icon'} 
        className="weather-icon-image"
      />
    </div>
  );
};

export default WeatherIcon;