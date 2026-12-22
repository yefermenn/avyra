import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Proyectos del portafolio.
 * Para agregar uno nuevo, crea un archivo .md en src/content/proyectos/.
 * El nombre del archivo es la URL: mi-proyecto.md → /proyectos/mi-proyecto
 */
const proyectos = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/proyectos' }),
	schema: ({ image }) =>
		z.object({
			title: z.string(),
			category: z.string(),
			summary: z.string().max(180),
			/** Orden en el portafolio (menor primero). */
			order: z.number().default(100),
			/** Aparece en la sección de destacados del inicio. */
			featured: z.boolean().default(false),
			/** Imagen principal. Si falta, se muestra un marcador visible. */
			cover: image().optional(),
			coverAlt: z.string().optional(),
			/** Enlace al sitio publicado. Si falta, se muestra un marcador. */
			url: z.url().optional(),
			client: z.string(),
			need: z.string(),
			solution: z.object({
				intro: z.string(),
				features: z.array(z.string()).default([]),
			}),
			/** Pasos opcionales que explican cómo usa el cliente final el producto. */
			steps: z
				.object({
					title: z.string(),
					items: z.array(z.object({ title: z.string(), text: z.string().optional() })),
				})
				.optional(),
			/** Galería. `tall: true` para capturas verticales (por ejemplo, de celular). */
			gallery: z
				.array(z.object({ src: image(), alt: z.string(), tall: z.boolean().default(false) }))
				.default([]),
			/** Cuántos marcadores de galería mostrar mientras no haya fotos. */
			galleryPlaceholders: z.array(z.string()).default([]),
		}),
});

export const collections = { proyectos };
