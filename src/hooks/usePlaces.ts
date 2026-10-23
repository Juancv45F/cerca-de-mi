import { useQuery } from '@tanstack/react-query';
import { searchDemoPlaces } from '@/services/places.service';
import type { PlaceFilters } from '@/types/place';

export function usePlaces(filters: PlaceFilters) {
  return useQuery({
    queryKey: ['demo-places', filters],
    queryFn: () => searchDemoPlaces(filters),
    staleTime: Infinity,
  });
}
