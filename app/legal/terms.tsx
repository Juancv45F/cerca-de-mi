import { LegalPage } from '@/components/LegalPage';

export default function TermsScreen() {
  return (
    <LegalPage
      title="Condiciones de la prueba"
      sections={[
        {
          title: 'Una versión para explorar',
          body: 'Esta versión permite explorar una demostración y, cuando está configurada, buscar lugares reales por categoría con Google Maps. Crear cuentas y publicar reseñas todavía está en desarrollo.',
        },
        {
          title: 'Fuentes de información',
          body: 'La demostración está marcada y utiliza datos ficticios. En Lugares reales, los nombres, direcciones y calificaciones proceden de Google Maps; las opiniones no pertenecen a la comunidad de Cerca de Mí. Comprueba directamente con el establecimiento horarios, disponibilidad y dirección antes de desplazarte. Las distancias son en línea recta. El uso de Google Maps está sujeto también a sus condiciones adicionales y política de privacidad.',
          links: [
            {
              label: 'Condiciones adicionales de Google Maps',
              url: 'https://maps.google.com/help/terms_maps/',
            },
            {
              label: 'Política de Privacidad de Google',
              url: 'https://policies.google.com/privacy',
            },
          ],
        },
        {
          title: 'Disponibilidad de la prueba',
          body: 'La versión puede cambiar, contener errores o dejar de estar disponible durante el desarrollo. La búsqueda tiene límites compartidos de consultas y puede detenerse al agotarlos. Buscar no crea una cuenta.',
        },
        {
          title: 'Siguientes versiones',
          body: 'Antes de distribuir la beta se completarán la identidad y contacto del responsable, los términos de uso, la privacidad y las reglas de la comunidad. Esta pantalla todavía no constituye los términos finales del servicio.',
        },
      ]}
    />
  );
}
