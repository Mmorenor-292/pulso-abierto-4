import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { BotonFavorita } from './BotonFavorita.tsx';

describe('BotonFavorita', () => {
  it('marca y desmarca una criptomoneda', async () => {
    const usuario = userEvent.setup();
    render(<BotonFavorita id="bitcoin" />);
    const boton = screen.getByRole('button', { name: 'Favorita' });
    expect(boton).toHaveAttribute('aria-pressed', 'false');
    await usuario.click(boton);
    expect(boton).toHaveAttribute('aria-pressed', 'true');
    expect(boton).toHaveTextContent('★');
    await usuario.click(boton);
    expect(boton).toHaveAttribute('aria-pressed', 'false');
  });
});
