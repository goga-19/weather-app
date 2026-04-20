import React from 'react';
import './WeatherDetails.css';

const WeatherDetails = ({ data }) => {
  if (!data) return null;

  const { pressure, humidity } = data.main;
  const { speed, deg } = data.wind;

  return (
    <div className="weather-details-card">
      <h3>Details</h3>
      <div className="details-grid">
        <div className="detail-item">
          <span className="detail-icon">💨</span>
          <div className="detail-info">
            <span className="detail-title">Wind</span>
            <span className="detail-text">{speed} m/s {deg}°</span>
          </div>
        </div>
        <div className="detail-item">
          <span className="detail-icon">💧</span>
          <div className="detail-info">
            <span className="detail-title">Humidity</span>
            <span className="detail-text">{humidity}%</span>
          </div>
        </div>
        <div className="detail-item">
          <span className="detail-icon">🌡️</span>
          <div className="detail-info">
            <span className="detail-title">Pressure</span>
            <span className="detail-text">{pressure} hPa</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WeatherDetails;