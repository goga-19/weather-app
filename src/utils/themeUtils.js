export const getThemeByWeather = (weatherMain, isNight) => {
  if (isNight) {
    return {
      background: 'linear-gradient(135deg, #0f0c29, #302b63, #24243e)',
      textColor: '#ffffff',
      cardBackground: 'rgba(255, 255, 255, 0.1)'
    };
  }

  const themes = {
    Clear: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      textColor: '#ffffff',
      cardBackground: 'rgba(255, 255, 255, 0.2)'
    },
    Clouds: {
      background: 'linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)',
      textColor: '#ffffff',
      cardBackground: 'rgba(255, 255, 255, 0.2)'
    },
    Rain: {
      background: 'linear-gradient(135deg, #636e72 0%, #2d3436 100%)',
      textColor: '#ffffff',
      cardBackground: 'rgba(255, 255, 255, 0.15)'
    },
    Thunderstorm: {
      background: 'linear-gradient(135deg, #2d3436 0%, #000000 100%)',
      textColor: '#ffffff',
      cardBackground: 'rgba(255, 255, 255, 0.1)'
    },
    Snow: {
      background: 'linear-gradient(135deg, #dfe6e9 0%, #b2bec3 100%)',
      textColor: '#2d3436',
      cardBackground: 'rgba(255, 255, 255, 0.3)'
    },
    Drizzle: {
      background: 'linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)',
      textColor: '#ffffff',
      cardBackground: 'rgba(255, 255, 255, 0.2)'
    }
  };

  return themes[weatherMain] || themes.Clear;
};

export const getAQIColor = (aqi) => {
  const colors = {
    1: '#00e400', // Good
    2: '#ffff00', // Fair
    3: '#ff7e00', // Moderate
    4: '#ff0000', // Poor
    5: '#8f3f97'  // Very Poor
  };
  return colors[aqi] || colors[1];
};