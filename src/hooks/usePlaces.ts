import { useQuery, useQueryClient } from '@tanstack/react-query';
import { rankPlaces, searchDemoPlaces } from '@/services/places.service';
import { searchLivePlaces } from '@/services/live-places.service';
import { livePlacesConfigured } from '@/config/env';
import { DEMO_ORIGIN } from '@/data/demo-places';
import { useLocation } from './useLocation';
import type { PlaceFilters } from '@/types/place';

export function usePlaces(filters: PlaceFilters, live = false) {
  const { coordinates } = useLocation();
  const client = useQueryClient();
  const result = useQuery({
    queryKey: live ? ['live-places', coordinates, filters.category] : ['demo-places', filters],
    queryFn: async ({ signal }) => {
      if (!live) return searchDemoPlaces(filters);
      if (!coordinates) throw new Error('Comparte tu ubicación para buscar cerca.');
      const places = await searchLivePlaces(coordinates, filters.category, signal);
      places.forEach((place) => client.setQueryData(['google-place', place.id], place));
      return places;
    },
    enabled: !live || (livePlacesConfigured && !!coordinates),
    staleTime: live ? 60000 : Infinity,
    gcTime: live ? 300000 : Infinity,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
  return {
    ...result,
    data:
      live && !coordinates
        ? []
        : rankPlaces(result.data ?? [], live ? coordinates! : DEMO_ORIGIN, filters),
  };
}
