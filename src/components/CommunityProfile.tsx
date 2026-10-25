import { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ActivityIndicator, Text, TextInput, View } from 'react-native';
import { useProfile, requireCommunity } from '@/hooks/useCommunity';
import { useCommunityClient } from '@/services/supabase';
import { saveProfile, type Profile } from '@/services/community.service';
import { colors } from '@/constants/theme';
import { Button, SectionTitle } from './ui';

function ProfileForm({ profile }: { profile: Profile }) {
  const [name, setName] = useState(profile.display_name);
  const [saved, setSaved] = useState(false);
  const client = useCommunityClient();
  const cache = useQueryClient();
  const mutation = useMutation({
    mutationFn: () => saveProfile(requireCommunity(client), profile.user_id, name),
    onSuccess: async () => {
      setSaved(true);
      await cache.invalidateQueries({ queryKey: ['community'] });
    },
  });
  return (
    <View style={{ gap: 14 }}>
      <Text style={{ color: colors.ink }}>Nombre público</Text>
      <TextInput
        accessibilityLabel="Nombre público"
        value={name}
        maxLength={60}
        editable={!mutation.isPending}
        autoCapitalize="words"
        onChangeText={(value) => {
          setName(value);
          setSaved(false);
          mutation.reset();
        }}
        style={{
          borderColor: colors.border,
          borderWidth: 1,
          borderRadius: 12,
          padding: 14,
          color: colors.ink,
          backgroundColor: colors.background,
        }}
      />
      <Text style={{ color: colors.muted, lineHeight: 21 }}>
        Este nombre aparece junto a tus reseñas. Tu correo no se muestra a otros usuarios.
      </Text>
      <Button loading={mutation.isPending} onPress={() => mutation.mutate()}>
        Guardar nombre público
      </Button>
      {mutation.error ? (
        <Text accessibilityRole="alert" style={{ color: colors.error }}>
          {mutation.error.message}
        </Text>
      ) : null}
      {saved ? (
        <Text accessibilityLiveRegion="polite" style={{ color: colors.primary }}>
          Nombre guardado.
        </Text>
      ) : null}
    </View>
  );
}

export function CommunityProfile() {
  const profile = useProfile();
  return (
    <View
      style={{
        padding: 24,
        gap: 16,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 20,
        backgroundColor: colors.surface,
        width: '100%',
        maxWidth: 730,
        alignSelf: 'center',
      }}
    >
      <SectionTitle title="Tu perfil en la comunidad" />
      {!profile.configured ? (
        <Text style={{ color: colors.muted }}>
          La conexión con la comunidad todavía no está configurada.
        </Text>
      ) : null}
      {profile.configured && profile.isPending ? (
        <ActivityIndicator color={colors.primary} accessibilityLabel="Cargando perfil" />
      ) : null}
      {profile.error ? (
        <>
          <Text accessibilityRole="alert" style={{ color: colors.error }}>
            {profile.error.message}
          </Text>
          <Button
            secondary
            onPress={() => {
              void profile.refetch();
            }}
          >
            Reintentar
          </Button>
        </>
      ) : null}
      {profile.data ? <ProfileForm key={profile.data.user_id} profile={profile.data} /> : null}
    </View>
  );
}
