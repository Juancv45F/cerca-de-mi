import { demoPlaces, DEMO_ORIGIN } from '@/data/demo-places';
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

export function searchDemoPlaces({
  category,
  query = '',
  sort = 'recommended',
}: PlaceFilters = {}): RankedPlace[] {
  const search = normalize(query);
  const places = demoPlaces
    .filter(
      (place) =>
        (!category || place.categoryId === category) &&
        normalize(`${place.name} ${place.description} ${place.tags.join(' ')}`).includes(search),
    )
    .map((place) => ({ ...place, distanceKm: haversineKm(DEMO_ORIGIN, place.coordinates) }));

  if (sort === 'distance') return places.sort((a, b) => a.distanceKm - b.distanceKm);
  if (sort === 'rating')
    return places.sort((a, b) => b.ratingAvg - a.ratingAvg || b.reviewCount - a.reviewCount);
  return sortByScore(places);
}

export function rankPlaces(
  input: Place[],
  origin: Coordinates,
  { query = '', sort = 'recommended' }: PlaceFilters,
): RankedPlace[] {
  const search = normalize(query);
  const places = input
    .filter((place) =>
      normalize(`${place.name} ${place.description} ${place.tags.join(' ')}`).includes(search),
    )
    .map((place) => ({ ...place, distanceKm: haversineKm(origin, place.coordinates) }));
  if (sort === 'distance') return places.sort((a, b) => a.distanceKm - b.distanceKm);
  if (sort === 'rating')
    return places.sort((a, b) => b.ratingAvg - a.ratingAvg || b.reviewCount - a.reviewCount);
  return sortByScore(places);
}

export function getDemoPlace(id: string): RankedPlace | undefined {
  return searchDemoPlaces().find((place) => place.id === id);
}
