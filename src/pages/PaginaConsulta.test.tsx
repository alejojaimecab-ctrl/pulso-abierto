import { cleanup, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, expect, test, vi } from 'vitest';
import { PaginaConsulta } from './PaginaConsulta';

// Respuestas simuladas con la forma de CoinGecko: las pruebas no hacen solicitudes reales.
const respuestaOk = {
  ok: true,
  status: 200,
  json: async () => ({ bitcoin: { usd: 65000 }, ethereum: { usd: 3500 }, solana: { usd: 150 } }),
};
const respuestaError = { ok: false, status: 500, json: async () => ({}) };

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

// La tarjeta tiene enlaces, por eso la página necesita un router.
const mostrarPagina = () =>
  render(
    <MemoryRouter>
      <PaginaConsulta />
    </MemoryRouter>,
  );

// Caso B: carga seguida de resultado exitoso
test('muestra la carga y después los precios', async () => {
  // La respuesta queda "en espera" hasta llamar a responder, así se puede ver la carga.
  let responder: (respuesta: typeof respuestaOk) => void = () => {};
  vi.stubGlobal(
    'fetch',
    vi.fn(() => new Promise((resolve) => (responder = resolve))),
  );
  const usuario = userEvent.setup();
  mostrarPagina();

  await usuario.click(screen.getByRole('button', { name: 'Consultar precios' }));
  expect(screen.getByRole('status').textContent).toBe('Cargando precios...');

  responder(respuestaOk);
  expect(await screen.findByText('Resultado: 3 criptomonedas encontradas.')).toBeTruthy();
  expect(screen.getByRole('heading', { name: 'Bitcoin (BTC)' })).toBeTruthy();
  expect(screen.getByText('65.000 USD')).toBeTruthy();
});

// Caso C: error y recuperación
test('si la consulta falla muestra un error y permite volver a intentar', async () => {
  const fetchSimulado = vi
    .fn()
    .mockResolvedValueOnce(respuestaError)
    .mockResolvedValueOnce(respuestaOk);
  vi.stubGlobal('fetch', fetchSimulado);
  vi.spyOn(console, 'error').mockImplementation(() => {}); // el error esperado no ensucia la salida
  const usuario = userEvent.setup();
  mostrarPagina();

  await usuario.click(screen.getByRole('button', { name: 'Consultar precios' }));
  expect(await screen.findByText('Error: no se pudieron obtener los precios.')).toBeTruthy();

  await usuario.click(screen.getByRole('button', { name: 'Volver a intentar' }));
  expect(await screen.findByText('Resultado: 3 criptomonedas encontradas.')).toBeTruthy();
  expect(fetchSimulado).toHaveBeenCalledTimes(2);
});
