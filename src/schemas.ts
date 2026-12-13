import { z } from 'zod';

// Formulario: el texto puede estar vacío (muestra todas) o tener al menos 3 letras.
export const origenSchema = z.enum(['api', 'vacio', 'error'], 'Elegí una opción de la lista.');

export const ETIQUETAS_ORIGEN: Record<z.infer<typeof origenSchema>, string> = {
  api: 'API de CoinGecko',
  vacio: 'Prueba: sin resultados',
  error: 'Prueba: error',
};

export const consultaSchema = z.object({
  texto: z
    .string()
    .trim()
    .refine(
      (v) => v.length === 0 || v.length >= 3,
      'Escribí al menos 3 letras, por ejemplo "bit".',
    ),
  origen: origenSchema,
});

// Respuesta de CoinGecko: { "bitcoin": { "usd": 60793 }, ... }
export const preciosSchema = z.record(z.string(), z.object({ usd: z.number() }));

// Los tipos salen de los esquemas, así no pueden desalinearse.
export type Consulta = z.infer<typeof consultaSchema>;
