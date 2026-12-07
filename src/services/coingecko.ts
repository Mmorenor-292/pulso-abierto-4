import type { Criptomoneda, Moneda, RespuestaPrecios } from '../types/criptomoneda.ts';

const URL_BASE = 'https://api.coingecko.com/api/v3';

export async function obtenerPrecios(ids: string[], moneda: Moneda): Promise<Criptomoneda[]> {
  const url = `${URL_BASE}/simple/price?ids=${ids.join(',')}&vs_currencies=${moneda}`;
  const respuesta = await fetch(url);
  if (!respuesta.ok) {
    throw new Error(`La API respondió con el código ${respuesta.status}`);
  }
  const datos: RespuestaPrecios = await respuesta.json();
  const encontrados = ids.filter((id) => datos[id] !== undefined);
  return encontrados.map((id) => ({ id, precio: datos[id][moneda] }));
}
