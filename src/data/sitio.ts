// Datos generales del sitio. Para cambiar un enlace o el menú, se edita solo aquí.

export const secciones = [
  { nombre: 'Para ella', ruta: '/para-ella' },
  { nombre: 'Para él', ruta: '/para-el' },
  { nombre: 'Para regalar', ruta: '/para-regalar' },
];

// Número con clave de país (52, México) y sin espacios.
const numeroWhatsapp = '523349422662';

// Crea un enlace que abre WhatsApp con el mensaje ya escrito.
export function enlaceWhatsapp(mensaje: string) {
  return `https://wa.me/${numeroWhatsapp}?text=${encodeURIComponent(mensaje)}`;
}

// Si un enlace se deja vacío (''), el botón se muestra marcado como pendiente.
export const contacto = {
  whatsapp: enlaceWhatsapp('Hola, vi la página de Arda Joyas y me interesa una pieza.'),
  instagram: 'https://www.instagram.com/arda_joyas/',
  tiktok: 'https://www.tiktok.com/@ardaje_joyas',
};
