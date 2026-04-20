const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || 'test-key';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

export const weatherApi = {
  async getForecast(lat, lon, units = 'metric') {
    const url = `${BASE_URL}/forecast?lat=${lat}&lon=${lon}&units=${units}&appid=${API_KEY}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch weather forecast');
    return await response.json();
  },

  async getCurrentWeather(lat, lon, units = 'metric') {
    const url = `${BASE_URL}/weather?lat=${lat}&lon=${lon}&units=${units}&appid=${API_KEY}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch current weather');
    return await response.json();
  }
};