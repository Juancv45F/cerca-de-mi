import { LegalPage } from '@/components/LegalPage';

export default function PrivacyScreen() {
  return (
    <LegalPage
      title="Privacidad durante las pruebas"
      sections={[
        {
          title: 'Datos de ejemplo',
          body: 'La app distingue la demostración con datos ficticios de la búsqueda de lugares reales proporcionados por Google Maps. Todavía no hay registro de usuarios ni almacenamiento de reseñas propias.',
        },
        {
          title: 'Permiso de ubicación',
          body: 'El permiso se solicita al pulsar el botón de ubicación. Al buscar lugares reales, las coordenadas se envían a una función en Supabase y a Google Maps para obtener lugares cercanos. Al abrir el mapa web, Google recibe la información necesaria para mostrar la zona. La app mantiene la ubicación y los resultados solo en memoria durante la sesión, sin seguimiento en segundo plano. Puedes borrarlos desde Mi perfil. La demostración calcula sus distancias desde un punto ficticio en Condesa.',
        },
        {
          title: 'Servicios y comentarios',
          body: 'Supabase aloja la función de búsqueda y un contador agregado de consultas. Nuestro código no almacena coordenadas, nombres de lugares ni respuestas de Google en la base de datos o en registros propios. Los proveedores pueden conservar registros técnicos de conexión conforme a sus políticas. Abrir Google Maps o el canal de comentarios lleva a un servicio externo.',
          links: [
            {
              label: 'Política de Privacidad de Google',
              url: 'https://policies.google.com/privacy',
            },
            { label: 'Privacidad de Supabase', url: 'https://supabase.com/privacy' },
          ],
        },
        {
          title: 'Antes de la beta con cuentas',
          body: 'Se completará la identidad del responsable, su contacto, las finalidades y los plazos de conservación. También se documentarán los proveedores, los derechos sobre tus datos y la eliminación de cuenta antes de solicitar información real.',
        },
      ]}
    />
  );
}
