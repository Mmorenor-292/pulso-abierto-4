import { z } from 'zod';
export const esquemaConsulta = z.object({
  busqueda: z
    .string()
    .trim()
    .refine((texto) => texto === '' || texto.length >= 2, {
      error: 'Escribe al menos 2 caracteres o deja el campo vacío.',
    }),
  moneda: z.enum(['usd', 'eur', 'clp'], { error: 'Elige una moneda de la lista.' }),
});

export type Consulta = z.infer<typeof esquemaConsulta>;
