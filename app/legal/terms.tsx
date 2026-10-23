import { LegalPage } from '@/components/LegalPage';

export default function TermsScreen() {
  return (
    <LegalPage
      title="Condiciones de la prueba"
      sections={[
        {
          title: 'Una versión para explorar',
          body: 'Esta demostración permite conocer la navegación, las categorías, la búsqueda y el orden de lugares. Algunas funciones del MVP, como crear cuentas y publicar reseñas, todavía están en desarrollo.',
        },
        {
          title: 'Contenido ficticio',
          body: 'Los establecimientos, sus direcciones y sus calificaciones son ejemplos. No deben utilizarse para decidir una compra, consultar la disponibilidad de un servicio o desplazarse a un lugar real. La vista de mapa es una ilustración.',
        },
        {
          title: 'Disponibilidad de la prueba',
          body: 'La versión puede cambiar, contener errores o dejar de estar disponible durante el desarrollo. Tus búsquedas y filtros solo se utilizan para mostrar los ejemplos y no crean una cuenta.',
        },
        {
          title: 'Siguientes versiones',
          body: 'Antes de abrir la beta con servicios reales se completarán y revisarán los términos de uso, la privacidad y las reglas de la comunidad. Esta pantalla todavía no constituye los términos finales del servicio.',
        },
      ]}
    />
  );
}
