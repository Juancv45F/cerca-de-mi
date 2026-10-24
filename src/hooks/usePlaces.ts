import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useCallback, useState } from 'react';
import { useFocusEffect } from 'expo-router';
import { rankPlaces } from '@/services/places.service';
import { searchLivePlaces } from '@/services/live-places.service';
import { livePlacesConfigured } from '@/config/env';
import { useLocation } from './useLocation';
import type { PlaceFilters } from '@/types/place';

export function usePlaces(filters: PlaceFilters) {
  const { coordinates } = useLocation();
  const client = useQueryClient();
  const [focused, setFocused] = useState(false);
  useFocusEffect(
    useCallback(() => {
      setFocused(true);
      return () => setFocused(false);
    }, []),
  );
  const result = useQuery({
    queryKey: ['live-places', coordinates, filters.category],
    queryFn: async ({ signal }) => {
      if (!coordinates) throw new Error('Comparte tu ubicación para buscar cerca.');
      const places = await searchLivePlaces(coordinates, filters.category, signal);
      places.forEach((place) => client.setQueryData(['google-place', place.id], place));
      return places;
    },
    enabled: livePlacesConfigured && !!coordinates && focused,
    staleTime: 60000,
    gcTime: 300000,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
  return {
    ...result,
    data: coordinates ? rankPlaces(result.data ?? [], coordinates, filters) : [],
  };
}
