import { router, useLocalSearchParams } from 'expo-router';
import { ArrowLeft, MapPin, MessageSquare, Star } from 'lucide-react-native';
import { Pressable, StyleSheet, Text, View, useWindowDimensions } from 'react-native';
import { AppHeader } from '@/components/AppHeader';
import { PlaceArt } from '@/components/PlaceArt';
import { Screen } from '@/components/Screen';
import { Button, DemoNotice, SectionTitle } from '@/components/ui';
import { getCategory } from '@/constants/categories';
import { colors } from '@/constants/theme';
import { getDemoPlace } from '@/services/places.service';
import { formatDistance } from '@/utils/distance';

export default function PlaceScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const place = typeof id === 'string' ? getDemoPlace(id) : undefined;
  const wide = useWindowDimensions().width >= 900;
  const back = () => (router.canGoBack() ? router.back() : router.replace('/(tabs)/explore'));

  if (!place)
    return (
      <View style={{ flex: 1 }}>
        <AppHeader />
        <Screen>
          <Text accessibilityRole="header" style={styles.title}>
            Este lugar no está en la demostración.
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
        <DemoNotice />
        <View style={{ flexDirection: wide ? 'row' : 'column', gap: 28 }}>
          <View style={{ flex: 1, gap: 24 }}>
            <View style={styles.art}>
              <PlaceArt categoryId={place.categoryId} />
            </View>
            <View style={{ gap: 15 }}>
              <Text style={styles.category}>
                {category.singular.toUpperCase()} · LUGAR FICTICIO
              </Text>
              <Text accessibilityRole="header" style={styles.title}>
                {place.name}
              </Text>
              <View style={styles.rating}>
                <Star size={18} color="#AD7E34" fill="#E5AC5D" />
                <Text style={styles.ratingText}>
                  {place.reviewCount ? place.ratingAvg.toFixed(1) : 'Sin calificaciones'}
                </Text>
                <Text style={styles.muted}>{place.reviewCount} opiniones de ejemplo</Text>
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
              <SectionTitle title="Una opinión de muestra" />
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
                  Este lugar aún no tiene una reseña de muestra.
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
              <Text style={styles.cardTitle}>La zona de ejemplo</Text>
              <Text style={styles.description}>{place.address}</Text>
              <Text style={styles.distance}>
                {formatDistance(place.distanceKm)} del punto de ejemplo
              </Text>
              <Text style={styles.note}>
                Esta dirección es ficticia. No la utilices para desplazarte a un establecimiento
                real.
              </Text>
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
                    params: { category: place.categoryId, q: '' },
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
