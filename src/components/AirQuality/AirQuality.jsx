import React from 'react';
import { getAQIColor } from '../../utils/themeUtils';
import './AirQuality.css';

const AirQuality = ({ airQualityData }) => {
  if (!airQualityData || !airQualityData.list) return null;

  const current = airQualityData.list[0];
  const aqi = current.main.aqi;
  const components = current.components;

  const aqiLabels = {
    1: 'Good',
    2: 'Medium',
    3: 'Temperate',
    4: 'Poor',
    5: 'Very Poor'
  };

  return (
    <div className="air-quality">
      <h3>Air Quality</h3>
      <div className="aqi-display" style={{ borderColor: getAQIColor(aqi) }}>
        <div className="aqi-value" style={{ color: getAQIColor(aqi) }}>
          {aqi}
        </div>
        <div className="aqi-label">{aqiLabels[aqi]}</div>
      </div>
      <div className="pollutants">
        <div className="pollutant">
          <span className="pollutant-name">PM2.5</span>
          <span className="pollutant-value">{components.pm2_5} μg/m³</span>
        </div>
        <div className="pollutant">
          <span className="pollutant-name">PM10</span>
          <span className="pollutant-value">{components.pm10} μg/m³</span>
        </div>
        <div className="pollutant">
          <span className="pollutant-name">O₃</span>
          <span className="pollutant-value">{components.o3} μg/m³</span>
        </div>
        <div className="pollutant">
          <span className="pollutant-name">NO₂</span>
          <span className="pollutant-value">{components.no2} μg/m³</span>
        </div>
      </div>
    </div>
  );
};

export default AirQuality;