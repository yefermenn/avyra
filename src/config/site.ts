/**
 * Datos generales del sitio.
 *
 * Los datos de contacto están vacíos a propósito: mientras valgan `null`, el
 * sitio muestra un marcador visible (por ejemplo, [NÚMERO DE WHATSAPP]).
 * Al completarlos, los marcadores se convierten solos en enlaces reales.
 */
export const site = {
	name: 'Avyra',
	description:
		'Avyra es una startup de desarrollo de software: creamos páginas web personalizadas y aplicaciones nativas a la medida de cada emprendimiento.',
	locale: 'es_CO',
	contact: {
		/** Número en formato internacional, solo dígitos. Ej.: 57XXXXXXXXXX */
		whatsapp: '573142721376' as string | null,
		email: 'avyra.dev@gmail.com' as string | null,
		instagram: 'https://www.instagram.com/avyra.dev/' as string | null,
		/** Mensaje con el que se abre el chat de WhatsApp. */
		whatsappMessage: 'Hola, Avyra. Quiero hablar sobre un proyecto.',
	},
} as const;

/** Enlace de WhatsApp listo para usar, o null si falta el número. */
export const whatsappUrl = site.contact.whatsapp
	? `https://wa.me/${site.contact.whatsapp}?text=${encodeURIComponent(site.contact.whatsappMessage)}`
	: null;

export const nav = [
	{ label: 'Inicio', href: '/' },
	{ label: 'Proyectos', href: '/proyectos' },
	{ label: 'Nosotros', href: '/#nosotros' },
	{ label: 'Contacto', href: '/#contacto' },
] as const;
