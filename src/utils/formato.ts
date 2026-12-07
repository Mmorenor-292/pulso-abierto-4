import type { Moneda } from '../types/criptomoneda.ts';

export function formatearPrecio(precio: number, moneda: Moneda): string {
  return `${precio.toLocaleString('es-CL')} ${moneda.toUpperCase()}`;
}
