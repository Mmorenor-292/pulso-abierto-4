import { describe, expect, it } from 'vitest';
import { formatearPrecio } from './formato.ts';

describe('formatearPrecio', () => {
  it('usa separador de miles chileno y la moneda en mayúsculas', () => {
    expect(formatearPrecio(65000, 'usd')).toBe('65.000 USD');
  });
});
