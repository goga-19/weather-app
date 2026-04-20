export const mockForecastData = {
  cod: "200",
  message: 0,
  cnt: 40,
  list: [
    {
      dt: 1713196800,
      main: {
        temp: 27,
        feels_like: 28,
        temp_min: 26,
        temp_max: 27,
        pressure: 756,
        humidity: 80
      },
      weather: [
        {
          id: 500,
          main: "Rain",
          description: "light rain",
          icon: "10d"
        }
      ],
      clouds: { all: 75 },
      wind: { speed: 5, deg: 180 },
      dt_txt: "2026-04-15 12:00:00"
    },
    {
      dt: 1713207600,
      main: {
        temp: 26,
        feels_like: 26,
        temp_min: 25,
        temp_max: 26,
        pressure: 755,
        humidity: 82
      },
      weather: [
        {
          id: 500,
          main: "Rain",
          description: "light rain",
          icon: "10d"
        }
      ],
      clouds: { all: 80 },
      wind: { speed: 4, deg: 190 },
      dt_txt: "2026-04-15 15:00:00"
    },
    {
      dt: 1713218400,
      main: {
        temp: 25,
        feels_like: 25,
        temp_min: 24,
        temp_max: 25,
        pressure: 754,
        humidity: 85
      },
      weather: [
        {
          id: 803,
          main: "Clouds",
          description: "broken clouds",
          icon: "04n"
        }
      ],
      clouds: { all: 70 },
      wind: { speed: 3, deg: 200 },
      dt_txt: "2026-04-15 18:00:00"
    }
    // Можно добавить больше данных для полноты
  ],
  city: {
    name: "Moscow",
    coord: { lat: 55.75, lon: 37.62 },
    country: "RU",
    timezone: 10800,
    sunrise: 1713158400,
    sunset: 1713208800
  }
};

export const mockAirQualityData = {
  coord: { lon: 37.62, lat: 55.75 },
  list: [
    {
      dt: 1713196800,
      main: { aqi: 2 },
      components: {
        co: 230.31,
        no: 0.5,
        no2: 15.2,
        o3: 68.66,
        so2: 2.5,
        pm2_5: 8.5,
        pm10: 12.3,
        nh3: 1.2
      }
    }
  ]
};

export const mockGeocodingData = [
  {
    name: "Moscow",
    local_names: { en: "Moscow", ru: "Москва" },
    lat: 55.7522,
    lon: 37.6156,
    country: "RU",
    state: "Moscow"
  }
];