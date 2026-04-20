import React, { useState } from 'react';
import { geocodingApi } from '../../services/geocodingApi';
import './CitySearch.css';

const CitySearch = ({ onCitySelect }) => {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const handleSearch = async (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length < 3) {
      setSuggestions([]);
      return;
    }

    setIsLoading(true);
    try {
      // Если нет ключа, используем мок
      const isMock = !import.meta.env.VITE_OPENWEATHER_API_KEY || import.meta.env.VITE_OPENWEATHER_API_KEY === 'test-key';
      
      if (isMock) {
        await new Promise(r => setTimeout(r, 300));
        const { mockGeocodingData } = await import('../../services/mocks');
        // Фильтруем мок по запросу для реалистичности
        const filtered = mockGeocodingData.filter(c => 
          c.name.toLowerCase().includes(value.toLowerCase())
        );
        setSuggestions(filtered.length ? filtered : mockGeocodingData);
      } else {
        const results = await geocodingApi.searchCity(value, 5);
        setSuggestions(results);
      }
    } catch (error) {
      console.error('Search error:', error);
      setSuggestions([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelect = (city) => {
    setQuery(city.name);
    setSuggestions([]);
    onCitySelect({
      name: city.name,
      lat: city.lat,
      lon: city.lon,
      country: city.country
    });
  };

  return (
    <div className="city-search">
      <input
        type="text"
        className="search-input"
        placeholder="Search city..."
        value={query}
        onChange={handleSearch}
      />
      {isLoading && <div className="loading">Loading...</div>}
      {suggestions.length > 0 && (
        <ul className="suggestions-list">
          {suggestions.map((city, index) => (
            <li 
              key={index} 
              className="suggestion-item"
              onClick={() => handleSelect(city)}
            >
              {city.name}, {city.country}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default CitySearch;