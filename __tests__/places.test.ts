import { categories } from '@/constants/categories';
import { demoPlaces } from '@/data/demo-places';
import { getDemoPlace, searchDemoPlaces } from '@/services/places.service';

describe('exploración de lugares de ejemplo', () => {
  it('encuentra nombres sin depender de las mayúsculas ni de los acentos', () => {
    expect(searchDemoPlaces({ query: '  CAFE BOTANICO  ' }).map((place) => place.id)).toEqual([
      'cafe-botanico',
    ]);
  });

  it('combina la categoría y el texto en lugar de ignorar uno de los filtros', () => {
    expect(
      searchDemoPlaces({ category: 'cafeteria', query: 'terraza' }).map((place) => place.id),
    ).toEqual(['cafe-botanico']);
    expect(searchDemoPlaces({ category: 'banco', query: 'café' })).toEqual([]);
  });

  it('incluye ejemplos para todas las categorías del inicio', () => {
    for (const category of categories) {
      const matches = searchDemoPlaces({ category: category.id });
      expect(matches.length).toBeGreaterThan(0);
      expect(matches.every((place) => place.categoryId === category.id)).toBe(true);
    }
  });

  it('ordena por distancia y calificación sin alterar los datos originales', () => {
    const originalIds = demoPlaces.map((place) => place.id);
    const byDistance = searchDemoPlaces({ sort: 'distance' });
    const byRating = searchDemoPlaces({ sort: 'rating' });
    for (let index = 1; index < byDistance.length; index++) {
      expect(byDistance[index]!.distanceKm).toBeGreaterThanOrEqual(
        byDistance[index - 1]!.distanceKm,
      );
      expect(byRating[index]!.ratingAvg).toBeLessThanOrEqual(byRating[index - 1]!.ratingAvg);
    }
    expect(demoPlaces.map((place) => place.id)).toEqual(originalIds);
  });

  it('resuelve los detalles por identificador y no inventa lugares desconocidos', () => {
    expect(getDemoPlace('cafe-botanico')?.name).toBe('Café Botánico');
    expect(getDemoPlace('no-existe')).toBeUndefined();
    expect(searchDemoPlaces({ query: 'zzzzzz' })).toEqual([]);
  });
});
