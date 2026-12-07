import { describe, expect, it, vi } from 'vitest';
import { respuestaConError, respuestaExitosa } from '../test/respuestas.ts';
import { obtenerPrecios } from './coingecko.ts';

describe('obtenerPrecios', () => {
  it('devuelve una lista con el id y el precio de cada criptomoneda', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => respuestaExitosa({ bitcoin: { usd: 100 }, solana: { usd: 5 } })),
    );
    const resultado = await obtenerPrecios(['bitcoin', 'ethereum', 'solana'], 'usd');
    expect(resultado).toEqual([
      { id: 'bitcoin', precio: 100 },
      { id: 'solana', precio: 5 },
    ]);
  });

  it('lanza un error cuando la respuesta tiene ok: false', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => respuestaConError(500)),
    );
    await expect(obtenerPrecios(['bitcoin'], 'usd')).rejects.toThrow('500');
  });
});
