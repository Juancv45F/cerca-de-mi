import type { Coordinates, Place, PlaceFilters, RankedPlace } from '@/types/place';
import { haversineKm } from '@/utils/distance';
import { sortByScore } from '@/utils/ranking';

function normalize(value: string) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function rankPlaces(
  input: Place[],
  origin: Coordinates,
  { category, query = '', sort = 'recommended' }: PlaceFilters,
): RankedPlace[] {
  const search = normalize(query);
  const places = input
    .filter(
      (place) =>
        (!category || place.categoryId === category) &&
        normalize(`${place.name} ${place.description} ${place.tags.join(' ')}`).includes(search),
    )
    .map((place) => ({ ...place, distanceKm: haversineKm(origin, place.coordinates) }));
  if (sort === 'distance') return places.sort((a, b) => a.distanceKm - b.distanceKm);
  if (sort === 'rating')
    return places.sort((a, b) => b.ratingAvg - a.ratingAvg || b.reviewCount - a.reviewCount);
  return sortByScore(places);
}
