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
    staleTime: 5 * 60 * 1000, // 5 minutes: a repeated search is shown at once from the cache
    // Do not retry an unknown city: it will not appear a few seconds later
    retry: (count, error) => error.message !== 'City not found' && count < 2,
    enabled: name.trim().length > 0,
  });
}
