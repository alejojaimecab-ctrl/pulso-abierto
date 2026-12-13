import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, test } from 'vitest';
import { useFavoritosStore } from '../store/favoritos';
import { BotonFavorito } from './BotonFavorito';

beforeEach(() => {
  // Cada prueba arranca sin favoritos, así no arrastra lo de otra prueba.
  useFavoritosStore.setState({ favoritos: [] });
});
afterEach(cleanup);

// Caso A: favoritos
test('permite marcar y desmarcar una criptomoneda como favorita', async () => {
  const usuario = userEvent.setup();
  render(<BotonFavorito id="bitcoin" />);

  await usuario.click(screen.getByRole('button', { name: '☆ Marcar favorita', pressed: false }));
  expect(screen.getByRole('button', { name: '★ Favorita', pressed: true })).toBeTruthy();

  await usuario.click(screen.getByRole('button', { name: '★ Favorita' }));
  expect(screen.getByRole('button', { name: '☆ Marcar favorita', pressed: false })).toBeTruthy();
});
