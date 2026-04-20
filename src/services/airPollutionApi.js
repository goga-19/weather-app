const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || 'test-key';
const AIR_URL = 'http://api.openweathermap.org/data/2.5';

export const airPollutionApi = {
  async getCurrentAirQuality(lat, lon) {
    const url = `${AIR_URL}/air_pollution?lat=${lat}&lon=${lon}&appid=${API_KEY}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch air quality');
    return await response.json();
  },

  async getAirQualityForecast(lat, lon) {
    const url = `${AIR_URL}/air_pollution/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch air quality forecast');
    return await response.json();
  }
};