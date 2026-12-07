import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import { respuestaConError, respuestaExitosa } from '../test/respuestas.ts';
import { PaginaConsulta } from './PaginaConsulta.tsx';

const PRECIOS = { bitcoin: { usd: 100 }, ethereum: { usd: 50 }, solana: { usd: 5 } };

function mostrarPagina() {
  render(
    <MemoryRouter>
      <PaginaConsulta />
    </MemoryRouter>,
  );
}

describe('PaginaConsulta', () => {
  it('muestra la carga y luego los resultados', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => respuestaExitosa(PRECIOS)),
    );
    const usuario = userEvent.setup();
    mostrarPagina();
    await usuario.click(screen.getByRole('button', { name: 'Consultar precios' }));
    expect(await screen.findByText('Precios actualizados. Resultados: 3')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'bitcoin' })).toBeInTheDocument();
  });

  it('muestra un error con la opción de reintentar, y el reintento funciona', async () => {
    const fetchFalso = vi.fn(() => respuestaConError(500));
    vi.stubGlobal('fetch', fetchFalso);
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const usuario = userEvent.setup();
    mostrarPagina();
    await usuario.click(screen.getByRole('button', { name: 'Consultar precios' }));
    expect(await screen.findByText(/No se pudieron obtener los precios/)).toBeInTheDocument();
    fetchFalso.mockImplementation(() => respuestaExitosa(PRECIOS));
    await usuario.click(screen.getByRole('button', { name: 'Volver a intentar' }));
    expect(await screen.findByText('Precios actualizados. Resultados: 3')).toBeInTheDocument();
  });
});
