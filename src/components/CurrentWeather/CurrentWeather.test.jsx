import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import CurrentWeather from './CurrentWeather';

describe('CurrentWeather', () => {
  const mockData = {
    name: 'Moscow',
    main: {
      temp: 27,
      feels_like: 28,
      humidity: 80
    },
    weather: [
      {
        main: 'Rain',
        description: 'light rain',
        icon: '10d'
      }
    ],
    wind: {
      speed: 5
    }
  };

  it('renders city name', () => {
    render(<CurrentWeather data={mockData} />);
    expect(screen.getByText('Moscow')).toBeInTheDocument();
  });

  it('displays temperature', () => {
    render(<CurrentWeather data={mockData} />);
    expect(screen.getByText(/27°/)).toBeInTheDocument();
  });

  it('shows weather details', () => {
    render(<CurrentWeather data={mockData} />);
    expect(screen.getByText(/Humidity/i)).toBeInTheDocument();
    expect(screen.getByText(/80%/)).toBeInTheDocument();
  });

  it('renders null when no data', () => {
    const { container } = render(<CurrentWeather data={null} />);
    expect(container.firstChild).toBeNull();
  });
});