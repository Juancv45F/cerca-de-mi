import { useCallback, useState } from 'react';
import { router, useFocusEffect, useLocalSearchParams } from 'expo-router';
import { useQuery } from '@tanstack/react-query';
import { ArrowLeft, MapPin, MessageSquare, Star } from 'lucide-react-native';
import {
  ActivityIndicator,
  Linking,
  Pressable,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { AppHeader } from '@/components/AppHeader';
import { PlaceArt } from '@/components/PlaceArt';
import { Screen } from '@/components/Screen';
import { Button, DemoNotice, SectionTitle } from '@/components/ui';
import { getCategory } from '@/constants/categories';
import { colors } from '@/constants/theme';
import { getDemoPlace } from '@/services/places.service';
import { formatDistance, haversineKm } from '@/utils/distance';
import { getLivePlace } from '@/services/live-places.service';
import { useLocation } from '@/hooks/useLocation';
import { GoogleAttribution } from '@/components/GoogleAttribution';

export default function PlaceScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const live = typeof id === 'string' && id.startsWith('google:');
  const [focused, setFocused] = useState(false);
  useFocusEffect(
    useCallback(() => {
      setFocused(true);
      return () => setFocused(false);
    }, []),
  );
  const location = useLocation();
  const result = useQuery({
    queryKey: ['google-place', id],
    queryFn: ({ signal }) => getLivePlace(id, signal),
    enabled: live && focused,
    staleTime: 60000,
    gcTime: 300000,
    retry: false,
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
  });
  const place = live ? result.data : typeof id === 'string' ? getDemoPlace(id) : undefined;
  const wide = useWindowDimensions().width >= 900;
  const back = () => (router.canGoBack() ? router.back() : router.replace('/(tabs)/explore'));

  if (live && result.isPending)
    return (
      <View style={{ flex: 1 }}>
        <AppHeader />
        <ActivityIndicator
          accessibilityLabel="Cargando lugar"
          style={{ padding: 50 }}
          color={colors.primary}
        />
      </View>
    );
  if (!place)
    return (
      <View style={{ flex: 1 }}>
        <AppHeader />
        <Screen>
          <Text accessibilityRole="header" style={styles.title}>
            {result.error?.message ?? 'No encontramos este lugar.'}
          </Text>
          <Button onPress={() => router.replace('/(tabs)/explore')}>Volver a explorar</Button>
        </Screen>
      </View>
    );

  const category = getCategory(place.categoryId)!;
  return (
    <View style={{ flex: 1 }}>
      <AppHeader />
      <Screen>
        <Pressable accessibilityRole="button" onPress={back} style={styles.back}>
          <ArrowLeft size={17} color={colors.muted} />
          <Text style={styles.backText}>Volver a los lugares</Text>
        </Pressable>
        {live ? <GoogleAttribution place={place} /> : <DemoNotice />}
        <View style={{ flexDirection: wide ? 'row' : 'column', gap: 28 }}>
          <View style={{ flex: 1, gap: 24 }}>
            <View style={styles.art}>
              <PlaceArt categoryId={place.categoryId} />
            </View>
            <View style={{ gap: 15 }}>
              <Text style={styles.category}>
                {category.singular.toUpperCase()}
                {live ? '' : ' · LUGAR FICTICIO'}
              </Text>
              <Text accessibilityRole="header" style={styles.title}>
                {place.name}
              </Text>
              <View style={styles.rating}>
                <Star size={18} color="#AD7E34" fill="#E5AC5D" />
                <Text style={styles.ratingText}>
                  {place.reviewCount ? place.ratingAvg.toFixed(1) : 'Sin calificaciones'}
                </Text>
                <Text style={styles.muted}>
                  {place.reviewCount}{' '}
                  {live ? 'calificaciones en Google Maps' : 'opiniones de ejemplo'}
                </Text>
              </View>
              <Text style={styles.description}>{place.description}</Text>
              <View style={styles.tags}>
                {place.tags.map((tag) => (
                  <View key={tag} style={styles.tag}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </View>
                ))}
              </View>
            </View>
            <View style={styles.card}>
              <SectionTitle title={live ? 'Reseñas de Cerca de Mí' : 'Una opinión de muestra'} />
              {place.review ? (
                <View style={{ gap: 13 }}>
                  <Text style={styles.author}>{place.review.author}</Text>
                  <View
                    style={styles.rating}
                    accessible
                    accessibilityLabel={`${place.review.rating} de 5 estrellas`}
                  >
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star
                        key={index}
                        size={15}
                        color="#AD7E34"
                        fill={index < place.review!.rating ? '#E5AC5D' : 'transparent'}
                      />
                    ))}
                  </View>
                  <Text style={styles.description}>{place.review.comment}</Text>
                </View>
              ) : (
                <Text style={styles.description}>
                  {live
                    ? 'Las reseñas de nuestra comunidad estarán disponibles en una próxima etapa. La calificación mostrada arriba pertenece a Google Maps.'
                    : 'Este lugar aún no tiene una reseña de muestra.'}
                </Text>
              )}
              <View style={styles.reviewNote}>
                <MessageSquare size={18} color={colors.primary} />
                <Text style={[styles.note, { flex: 1 }]}>
                  La publicación y edición de tus reseñas se habilitarán después del registro de
                  cuentas.
                </Text>
              </View>
            </View>
          </View>
          <View style={[{ gap: 20 }, wide && { width: 320 }]}>
            <View style={styles.card}>
              <MapPin size={25} color={colors.primary} />
              <Text style={styles.cardTitle}>
                {live ? 'Dónde encontrarlo' : 'La zona de ejemplo'}
              </Text>
              <Text style={styles.description}>{place.address}</Text>
              {live ? (
                <>
                  {location.coordinates ? (
                    <Text style={styles.distance}>
                      {formatDistance(haversineKm(location.coordinates, place.coordinates))} en
                      línea recta de tu ubicación
                    </Text>
                  ) : null}
                  <Text style={styles.note}>
                    Comprueba los horarios y la disponibilidad directamente con el establecimiento.
                  </Text>
                  {place.googleMapsUri ? (
                    <Button
                      secondary
                      onPress={() => {
                        void Linking.openURL(place.googleMapsUri!).catch(() => {});
                      }}
                    >
                      Ver en Google Maps
                    </Button>
                  ) : null}
                </>
              ) : (
                <>
                  <Text style={styles.distance}>
                    {formatDistance('distanceKm' in place ? (place.distanceKm as number) : 0)} del
                    punto de ejemplo
                  </Text>
                  <Text style={styles.note}>
                    Esta dirección es ficticia. No la utilices para desplazarte a un establecimiento
                    real.
                  </Text>
                </>
              )}
            </View>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>¿Por qué este lugar?</Text>
              <Text style={styles.description}>
                En la búsqueda recomendada, el orden tiene en cuenta la calidad de las opiniones,
                cuántas hay y la cercanía.
              </Text>
              <Button
                secondary
                onPress={() =>
                  router.push({
                    pathname: '/(tabs)/explore',
                    params: { category: place.categoryId, q: '', mode: live ? 'live' : 'demo' },
                  })
                }
              >
                Ver lugares similares
              </Button>
            </View>
          </View>
        </View>
      </Screen>
    </View>
  );
}

const styles = StyleSheet.create({
  back: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 36,
    alignSelf: 'flex-start',
  },
  backText: { color: colors.muted, fontSize: 12 },
  art: { borderRadius: 22, overflow: 'hidden' },
  category: { fontSize: 10, fontWeight: '700', letterSpacing: 1.3, color: colors.primary },
  title: { color: colors.ink, fontSize: 35, fontWeight: '800', letterSpacing: -1.1 },
  rating: { flexDirection: 'row', alignItems: 'center', gap: 7, flexWrap: 'wrap' },
  ratingText: { color: colors.ink, fontSize: 16, fontWeight: '700' },
  muted: { fontSize: 12, color: colors.muted },
  description: { color: colors.muted, fontSize: 14, lineHeight: 25 },
  tags: { flexDirection: 'row', gap: 7, flexWrap: 'wrap' },
  tag: { paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8, backgroundColor: colors.mint },
  tagText: { color: colors.primary, fontSize: 11 },
  card: {
    borderRadius: 20,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 23,
    gap: 16,
  },
  author: { color: colors.ink, fontSize: 13, fontWeight: '600' },
  cardTitle: { fontSize: 17, fontWeight: '700', color: colors.ink },
  distance: { color: colors.primary, fontSize: 12, fontWeight: '600' },
  note: { color: colors.muted, fontSize: 11, lineHeight: 20 },
  reviewNote: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 15,
    backgroundColor: colors.mint,
    borderRadius: 12,
    marginTop: 8,
  },
});
