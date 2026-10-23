import { LegalPage } from '@/components/LegalPage';

export default function PrivacyScreen() {
  return (
    <LegalPage
      title="Privacidad de la demostración"
      sections={[
        {
          title: 'Datos de ejemplo',
          body: 'Los lugares, las direcciones, los perfiles y las opiniones que aparecen en esta versión son ficticios. No hay registro de usuarios ni almacenamiento de reseñas.',
        },
        {
          title: 'Permiso de ubicación',
          body: 'El permiso solo se solicita cuando eliges probarlo desde Mi perfil. El navegador puede consultar tu ubicación al solicitarlo. La aplicación no conserva ni transmite las coordenadas ni las utiliza para ordenar los ejemplos. Las distancias se calculan desde un punto de ejemplo en Condesa, Ciudad de México.',
        },
        {
          title: 'Servicios y comentarios',
          body: 'La demostración no se conecta a servicios de mapas ni a una base de datos remota. Si se habilita un canal de comentarios, se abre un enlace externo a petición tuya y aplican las condiciones del servicio de destino. Al acceder por navegador o por un servidor de desarrollo pueden existir los registros técnicos habituales de esa conexión.',
        },
        {
          title: 'Antes de la beta con cuentas',
          body: 'Se completará la identidad del responsable, su contacto, las finalidades y los plazos de conservación. También se documentarán los proveedores, los derechos sobre tus datos y la eliminación de cuenta antes de solicitar información real.',
        },
      ]}
    />
  );
}
