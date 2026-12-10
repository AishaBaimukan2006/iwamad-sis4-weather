export type City = {
  name: string;
  country: string;
  latitude: number;
  longitude: number;
};

export type CurrentWeather = {
  temperature: number; // °C
  humidity: number; // %
  weatherCode: number; // Open-Meteo code, turned into a word by describeWeather
};

const GEO_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';

export async function searchCity(name: string): Promise<City> {
  const url = `${GEO_URL}?name=${encodeURIComponent(name)}&count=1`;
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Geocoding failed: ${response.status}`);
  }
  const json = await response.json();
  // For an unknown city Open-Meteo returns no "results" field
  if (!json.results || json.results.length === 0) {
    throw new Error('City not found');
  }
  const first = json.results[0];
  return {
    name: first.name,
    country: first.country ?? '',
    latitude: first.latitude,
    longitude: first.longitude,
  };
}

export async function getCurrentWeather(latitude: number, longitude: number): Promise<CurrentWeather> {
  const url =
    `${FORECAST_URL}?latitude=${latitude}&longitude=${longitude}` +
    '&current=temperature_2m,relative_humidity_2m,weather_code';
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Forecast failed: ${response.status}`);
  }
  const json = await response.json();
  return {
    temperature: json.current.temperature_2m,
    humidity: json.current.relative_humidity_2m,
    weatherCode: json.current.weather_code,
  };
}
