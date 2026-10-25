import { useState } from 'react';
import { router } from 'expo-router';
import { useMutation } from '@tanstack/react-query';
import { ActivityIndicator, Pressable, Text, TextInput, View } from 'react-native';
import { Star } from 'lucide-react-native';
import { useAccount } from '@/auth/AccountProvider';
import { useCommunityReviews, useProfile } from '@/hooks/useCommunity';
import { deleteReview, saveReview, type Review } from '@/services/community.service';
import type { CommunityClient } from '@/services/supabase';
import { colors } from '@/constants/theme';
import { Button, SectionTitle } from './ui';

function Stars({ rating }: { rating: number }) {
  return (
    <Text
      accessibilityLabel={`${rating} de 5 estrellas`}
      style={{ color: colors.primary, fontWeight: '700' }}
    >
      {'★'.repeat(rating)}
      {'☆'.repeat(5 - rating)}
    </Text>
  );
}

function ReviewForm({
  client,
  placeId,
  existing,
  name,
  onChanged,
}: {
  client: CommunityClient;
  placeId: string;
  existing: Review | null;
  name: string;
  onChanged: (message: string) => Promise<void>;
}) {
  const { user } = useAccount();
  const [rating, setRating] = useState(existing?.rating ?? 0);
  const [comment, setComment] = useState(existing?.comment ?? '');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const save = useMutation({
    mutationFn: () => saveReview(client, placeId, user!.id, name, rating, comment, existing?.id),
    onSuccess: () => onChanged(existing ? 'Reseña actualizada.' : 'Reseña publicada.'),
  });
  const remove = useMutation({
    mutationFn: () => deleteReview(client, existing!.id, user!.id),
    onSuccess: () => onChanged('Tu reseña se eliminó.'),
  });
  const busy = save.isPending || remove.isPending;
  return (
    <View style={{ gap: 14, padding: 16, borderRadius: 14, backgroundColor: colors.mint }}>
      <Text style={{ color: colors.ink, fontWeight: '700', fontSize: 17 }}>
        {existing ? 'Editar mi reseña' : 'Comparte tu experiencia'}
      </Text>
      <Text style={{ color: colors.muted, lineHeight: 21 }}>
        Publicarás como {name}. Puedes cambiar tu nombre público en Mi perfil.
      </Text>
      <View
        accessibilityRole="radiogroup"
        accessibilityLabel="Calificación"
        style={{ flexDirection: 'row', gap: 8 }}
      >
        {[1, 2, 3, 4, 5].map((value) => (
          <Pressable
            key={value}
            accessibilityRole="radio"
            accessibilityLabel={`${value} ${value === 1 ? 'estrella' : 'estrellas'}`}
            accessibilityState={{ checked: rating === value, disabled: busy }}
            disabled={busy}
            onPress={() => {
              setRating(value);
              save.reset();
            }}
            style={{ minWidth: 42, minHeight: 44, alignItems: 'center', justifyContent: 'center' }}
          >
            <Star
              size={28}
              color={colors.primary}
              fill={value <= rating ? '#E5AC5D' : 'transparent'}
            />
          </Pressable>
        ))}
      </View>
      <TextInput
        accessibilityLabel="Tu reseña"
        placeholder="¿Cómo fue tu experiencia en este lugar?"
        placeholderTextColor={colors.muted}
        value={comment}
        editable={!busy}
        onChangeText={(value) => {
          setComment(value);
          save.reset();
        }}
        multiline
        maxLength={2000}
        textAlignVertical="top"
        style={{
          minHeight: 120,
          padding: 14,
          borderRadius: 12,
          borderWidth: 1,
          borderColor: colors.border,
          backgroundColor: colors.surface,
          color: colors.ink,
          fontSize: 15,
        }}
      />
      <Text style={{ color: colors.muted }}>{comment.length}/2000 caracteres</Text>
      <Button
        loading={save.isPending}
        disabled={busy}
        onPress={() => {
          setConfirmDelete(false);
          save.mutate();
        }}
      >
        {existing ? 'Guardar cambios' : 'Publicar reseña'}
      </Button>
      {existing && !confirmDelete ? (
        <Button secondary disabled={busy} onPress={() => setConfirmDelete(true)}>
          Eliminar mi reseña
        </Button>
      ) : null}
      {confirmDelete ? (
        <View style={{ gap: 12 }}>
          <Text style={{ color: colors.ink }}>
            ¿Eliminar tu reseña de este lugar? Esta acción es permanente.
          </Text>
          <Button loading={remove.isPending} disabled={busy} onPress={() => remove.mutate()}>
            Sí, eliminar mi reseña
          </Button>
          <Button secondary disabled={busy} onPress={() => setConfirmDelete(false)}>
            Conservar reseña
          </Button>
        </View>
      ) : null}
      {save.error || remove.error ? (
        <Text accessibilityRole="alert" style={{ color: colors.error }}>
          {(save.error || remove.error)?.message}
        </Text>
      ) : null}
    </View>
  );
}

export function CommunityReviews({ placeId }: { placeId: string }) {
  const { user, status } = useAccount();
  const { client, feed, own, stats, refresh } = useCommunityReviews(placeId);
  const profile = useProfile();
  const [message, setMessage] = useState('');
  const summary = stats.data?.[0];
  const reviews = feed.data?.pages.flat() ?? [];
  return (
    <View style={{ gap: 18 }}>
      <SectionTitle
        title="Reseñas de Cerca de Mí"
        subtitle="Opiniones publicadas por nuestra comunidad"
      />
      {summary ? (
        <Text style={{ color: colors.primary, fontWeight: '700' }}>
          {Number(summary.rating_avg).toFixed(1)} de 5 · {summary.review_count}{' '}
          {Number(summary.review_count) === 1 ? 'reseña' : 'reseñas'} de la comunidad
        </Text>
      ) : null}
      <Text style={{ color: colors.muted, lineHeight: 21 }}>
        Estas opiniones son independientes de las calificaciones de Google Maps que aparecen arriba.
      </Text>
      {message ? (
        <Text accessibilityLiveRegion="polite" style={{ color: colors.primary }}>
          {message}
        </Text>
      ) : null}
      {!client ? (
        <Text style={{ color: colors.muted }}>La comunidad todavía no está configurada.</Text>
      ) : null}
      {client && feed.isPending ? (
        <ActivityIndicator color={colors.primary} accessibilityLabel="Cargando reseñas" />
      ) : null}
      {feed.error || stats.error ? (
        <View style={{ gap: 12 }}>
          <Text accessibilityRole="alert" style={{ color: colors.error }}>
            {(feed.error || stats.error)?.message}
          </Text>
          <Button
            secondary
            onPress={() => {
              void refresh();
            }}
          >
            Reintentar reseñas
          </Button>
        </View>
      ) : null}
      {feed.isSuccess && !reviews.length ? (
        <Text style={{ color: colors.muted }}>
          Todavía no hay reseñas. Sé la primera persona en compartir su experiencia.
        </Text>
      ) : null}
      {reviews.map((review) => (
        <View
          key={review.id}
          style={{ gap: 9, paddingVertical: 16, borderTopWidth: 1, borderColor: colors.border }}
        >
          <Text style={{ color: colors.ink, fontWeight: '700' }}>
            {review.profiles?.display_name ?? 'Miembro'}
            {review.user_id === user?.id ? ' · Tu reseña' : ''}
          </Text>
          <Stars rating={review.rating} />
          <Text style={{ color: colors.ink, fontSize: 14, lineHeight: 22 }}>{review.comment}</Text>
          <Text style={{ color: colors.muted, fontSize: 12 }}>
            {new Date(review.created_at).toLocaleDateString('es-MX')}
            {review.updated_at !== review.created_at ? ' · Editada' : ''}
          </Text>
        </View>
      ))}
      {feed.hasNextPage ? (
        <Button
          secondary
          loading={feed.isFetchingNextPage}
          onPress={() => {
            void feed.fetchNextPage();
          }}
        >
          Ver más reseñas
        </Button>
      ) : null}
      {status === 'loading' ? <ActivityIndicator color={colors.primary} /> : null}
      {!user && status !== 'loading' ? (
        <Button secondary onPress={() => router.push('/sign-in')}>
          Iniciar sesión para escribir una reseña
        </Button>
      ) : null}
      {client && user && (own.isPending || profile.isPending) ? (
        <ActivityIndicator color={colors.primary} accessibilityLabel="Cargando tu reseña" />
      ) : null}
      {user && (own.error || profile.error) ? (
        <View style={{ gap: 12 }}>
          <Text accessibilityRole="alert" style={{ color: colors.error }}>
            {(own.error || profile.error)?.message}
          </Text>
          <Button
            secondary
            onPress={() => {
              void refresh();
            }}
          >
            Reintentar mi reseña
          </Button>
        </View>
      ) : null}
      {client && user && own.isSuccess && profile.data ? (
        <ReviewForm
          key={own.data?.id ?? 'new'}
          client={client}
          placeId={placeId}
          existing={own.data}
          name={profile.data.display_name}
          onChanged={async (text) => {
            setMessage(text);
            await refresh();
          }}
        />
      ) : null}
    </View>
  );
}
