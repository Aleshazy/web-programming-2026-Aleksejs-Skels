import type { CurrentWeather, LoadState } from '../types';
import StatCard from './StatCard';

interface WeatherCardProps {
  weather: LoadState<CurrentWeather>;
}

function WeatherCard({ weather }: WeatherCardProps) {
  if (weather.status === 'loading') {
    return (
      <StatCard
        index="04"
        label="Rīga now"
        value="…"
        note="Loading weather…"
      />
    );
  }

  if (weather.status === 'error') {
    return (
      <StatCard
        index="04"
        label="Rīga now"
        value="–"
        note="Weather unavailable"
        tone="danger"
      />
    );
  }

  const temp = Math.round(weather.data.temperature);
  const wind = weather.data.windSpeed;

  return (
    <StatCard
      index="04"
      label="Rīga now"
      value={`${temp}°C`}
      note={`${wind} km/h`}
    />
  );
}

export default WeatherCard;