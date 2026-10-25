import { LegalPage } from '@/components/LegalPage';

export default function PrivacyScreen() {
  return (
    <LegalPage
      title="Privacidad durante las pruebas"
      sections={[
        {
          title: 'Lugares y calificaciones',
          body: 'Los nombres, direcciones y calificaciones de los establecimientos son proporcionados por Google Maps. Puedes explorar como invitado o crear una cuenta. Todavía no se almacenan reseñas propias.',
        },
        {
          title: 'Tu cuenta y el acceso',
          body: 'Clerk gestiona el correo, las credenciales y las sesiones de la cuenta, incluida la verificación del correo y la recuperación de contraseña. La app envía esos datos a Clerk para completar el acceso. En Android el token de sesión se conserva en el almacenamiento seguro del dispositivo; en web lo administra el SDK de Clerk. Al cerrar sesión se retiran de la app la ubicación y los resultados temporales. Cerrar sesión no elimina la cuenta.',
          links: [{ label: 'Privacidad de Clerk', url: 'https://clerk.com/legal/privacy' }],
        },
        {
          title: 'Permiso de ubicación',
          body: 'El permiso se solicita al pulsar el botón de ubicación. Al buscar, las coordenadas se envían a una función en Supabase y a Google Maps para obtener lugares cercanos. Al abrir el mapa web, Google recibe la información necesaria para mostrar la zona. La app mantiene la ubicación y los resultados solo en memoria durante la sesión, sin seguimiento en segundo plano. Puedes borrarlos desde Mi perfil.',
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
          title: 'Antes de distribuir la beta',
          body: 'Se completará la identidad del responsable, su contacto, las finalidades y los plazos de conservación. También se documentarán los proveedores, los derechos sobre tus datos y la eliminación de cuenta antes de solicitar información real.',
        },
      ]}
    />
  );
}
