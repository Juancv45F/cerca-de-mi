import { useState } from 'react';
import { router } from 'expo-router';
import {
  ChevronRight,
  Compass,
  FileText,
  LocateFixed,
  MessageSquare,
  ShieldCheck,
  UserRound,
} from 'lucide-react-native';
import { Linking, Pressable, StyleSheet, Text, View } from 'react-native';
import { Screen } from '@/components/Screen';
import { Button, DemoNotice, SectionTitle } from '@/components/ui';
import { colors } from '@/constants/theme';
import { feedbackUrl } from '@/config/env';
import { useLocation } from '@/hooks/useLocation';

export default function ProfileScreen() {
  const location = useLocation();
  const [feedbackMessage, setFeedbackMessage] = useState('');

  async function openFeedback() {
    if (!feedbackUrl) {
      setFeedbackMessage(
        'El canal de comentarios todavía está en preparación. Por ahora puedes compartir tus sugerencias con la persona que te mostró esta versión.',
      );
      return;
    }
    try {
      await Linking.openURL(feedbackUrl);
    } catch {
      setFeedbackMessage('No pudimos abrir el canal de comentarios. Inténtalo más tarde.');
    }
  }

  return (
    <Screen>
      <View style={styles.intro}>
        <View style={styles.avatar}>
          <UserRound size={38} strokeWidth={1.5} color={colors.primary} />
        </View>
        <Text accessibilityRole="header" style={styles.title}>
          Tu barrio te espera.
        </Text>
        <Text style={styles.description}>
          Estás explorando como invitado. Por ahora puedes conocer las categorías y descubrir cómo
          funcionará Cerca de Mí.
        </Text>
        <Button icon={Compass} onPress={() => router.push('/(tabs)/explore')}>
          Seguir explorando
        </Button>
      </View>
      <DemoNotice />
      <View style={styles.card}>
        <SectionTitle title="Tu ubicación, tú decides" />
        <Text style={styles.body}>
          Cuando la búsqueda real esté disponible, utilizaremos tu ubicación para encontrar lugares
          cercanos, solo mientras usas la app.
        </Text>
        <Text style={styles.body}>
          En esta demostración puedes probar la solicitud del permiso. El navegador puede consultar
          tu ubicación para solicitarlo. No guardamos ni enviamos tus coordenadas y los ejemplos
          siguen en Condesa.
        </Text>
        <Button
          secondary
          icon={LocateFixed}
          loading={location.status === 'loading'}
          onPress={() => {
            void location.request();
          }}
        >
          {location.status === 'granted'
            ? 'Comprobar permiso de ubicación'
            : 'Probar permiso de ubicación'}
        </Button>
        {location.status === 'granted' ? (
          <Text accessibilityLiveRegion="polite" style={styles.success}>
            Permiso concedido. La demostración sigue usando su zona de ejemplo.
          </Text>
        ) : location.status === 'denied' ? (
          <Text accessibilityLiveRegion="polite" style={styles.body}>
            No se concedió el permiso. Puedes seguir explorando sin compartir tu ubicación. Si lo
            bloqueaste, puedes cambiarlo en los ajustes del navegador o dispositivo.
          </Text>
        ) : location.status === 'error' ? (
          <Text accessibilityLiveRegion="polite" style={styles.error}>
            No pudimos solicitar el permiso. En web necesitas un navegador compatible y una conexión
            segura.
          </Text>
        ) : null}
      </View>
      <View style={styles.card}>
        <SectionTitle title="Lo que viene para tu cuenta" />
        <Text style={styles.body}>
          Crear un perfil, iniciar sesión y compartir reseñas serán los siguientes pasos. Por ahora
          no se crean cuentas ni se guardan opiniones.
        </Text>
      </View>
      <View style={styles.card}>
        <SectionTitle title="Acerca de esta versión" />
        <Pressable
          accessibilityRole="link"
          onPress={() => router.push('/legal/privacy')}
          style={styles.row}
        >
          <ShieldCheck size={20} color={colors.primary} />
          <View style={{ flex: 1, gap: 5 }}>
            <Text style={styles.rowTitle}>Privacidad</Text>
            <Text style={styles.rowSubtitle}>Información de la demostración</Text>
          </View>
          <ChevronRight size={17} color={colors.muted} />
        </Pressable>
        <Pressable
          accessibilityRole="link"
          onPress={() => router.push('/legal/terms')}
          style={styles.row}
        >
          <FileText size={20} color={colors.primary} />
          <View style={{ flex: 1, gap: 5 }}>
            <Text style={styles.rowTitle}>Condiciones de la prueba</Text>
            <Text style={styles.rowSubtitle}>Alcance de esta versión local</Text>
          </View>
          <ChevronRight size={17} color={colors.muted} />
        </Pressable>
        <Pressable
          accessibilityRole="button"
          onPress={() => {
            void openFeedback();
          }}
          style={styles.row}
        >
          <MessageSquare size={20} color={colors.primary} />
          <View style={{ flex: 1, gap: 5 }}>
            <Text style={styles.rowTitle}>Compartir comentarios</Text>
            <Text style={styles.rowSubtitle}>Ayúdanos a mejorar la experiencia</Text>
          </View>
          <ChevronRight size={17} color={colors.muted} />
        </Pressable>
        {feedbackMessage ? (
          <Text accessibilityLiveRegion="polite" style={styles.body}>
            {feedbackMessage}
          </Text>
        ) : null}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  intro: { alignItems: 'center', gap: 19, paddingVertical: 18 },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 28,
    backgroundColor: colors.mint,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: colors.ink,
    letterSpacing: -1,
    textAlign: 'center',
  },
  description: {
    fontSize: 14,
    lineHeight: 24,
    color: colors.muted,
    textAlign: 'center',
    maxWidth: 460,
  },
  card: {
    width: '100%',
    maxWidth: 730,
    alignSelf: 'center',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    padding: 24,
    gap: 15,
  },
  body: { color: colors.muted, fontSize: 13, lineHeight: 23 },
  success: { color: colors.primary, fontSize: 13, lineHeight: 22 },
  error: { color: colors.error, fontSize: 13, lineHeight: 22 },
  row: {
    minHeight: 72,
    flexDirection: 'row',
    gap: 14,
    alignItems: 'center',
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  rowTitle: { fontSize: 14, fontWeight: '600', color: colors.ink },
  rowSubtitle: { color: colors.muted, fontSize: 11 },
});
