export const WHATSAPP_NUMBER =
  process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '573001234567';

export const WHATSAPP_MESSAGE =
  process.env.NEXT_PUBLIC_WHATSAPP_MESSAGE ||
  'Hola%20Valentina%2C%20llegué%20desde%20tu%20web%20y%20me%20gustaría%20conectar%20contigo.';

export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || 'https://valenavarro.com';

export const SITE_NAME = 'Vale Navarro';

export const SITE_DESCRIPTION_ES =
  'Crecimiento personal, autoconocimiento y construcción de proyectos digitales. Un espacio para vivir con intención.';

export const SITE_DESCRIPTION_EN =
  'Personal growth, self-knowledge and digital projects. A space to live with intention.';

export const WORDPRESS_API =
  process.env.NEXT_PUBLIC_WORDPRESS_API ||
  'https://seashell-hyena-290200.hostingersite.com/wp-json/wp/v2';
