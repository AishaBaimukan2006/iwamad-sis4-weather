import { useQuery } from '@tanstack/react-query';
import { City, CurrentWeather, getCurrentWeather, searchCity } from './weather';

export type CityWeather = { city: City; weather: CurrentWeather };

export function useCityWeather(name: string) {
  return useQuery<CityWeather, Error>({
    queryKey: ['weather', name.toLowerCase()],
    queryFn: async () => {
      const city = await searchCity(name);
      const weather = await getCurrentWeather(city.latitude, city.longitude);
      return { city, weather };
    },
    staleTime: 5 * 60 * 1000,
    retry: (count, error) => error.message !== 'City not found' && count < 2,
    enabled: name.trim().length > 0,
  });
}
