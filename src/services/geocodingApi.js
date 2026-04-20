const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY || 'test-key';
const GEO_URL = 'http://api.openweathermap.org/geo/1.0';

export const geocodingApi = {
  async searchCity(query, limit = 5) {
    const url = `${GEO_URL}/direct?q=${encodeURIComponent(query)}&limit=${limit}&appid=${API_KEY}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to search city');
    return await response.json();
  },

  async reverseGeocode(lat, lon, limit = 1) {
    const url = `${GEO_URL}/reverse?lat=${lat}&lon=${lon}&limit=${limit}&appid=${API_KEY}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to reverse geocode');
    return await response.json();
  }
};