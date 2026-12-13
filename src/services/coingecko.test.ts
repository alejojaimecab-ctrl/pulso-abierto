import { afterEach, expect, test, vi } from 'vitest';
import { obtenerPrecios } from './coingecko';

// Se reemplaza fetch, no la función que se prueba. Después de cada caso se restaura.
afterEach(() => {
  vi.unstubAllGlobals();
});

// Caso D: servicio
test('con una respuesta exitosa devuelve los precios con la forma que usa la app', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => ({ bitcoin: { usd: 65000 }, solana: { usd: 150 } }),
    }),
  );

  expect(await obtenerPrecios()).toEqual({ bitcoin: 65000, solana: 150 });
});

test('con ok: false lanza un error en lugar de devolver datos', async () => {
  vi.stubGlobal(
    'fetch',
    vi.fn().mockResolvedValue({ ok: false, status: 429, json: async () => ({}) }),
  );

  await expect(obtenerPrecios()).rejects.toThrow('Error HTTP 429');
});
