import { preciosSchema } from '../schemas';
import type { Precios } from '../types';

const API_URL =
  'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd';

// Único lugar que conoce la dirección de la API y los detalles de la solicitud.
// signal permite cancelar la solicitud si deja de ser necesaria.
export const obtenerPrecios = async (signal?: AbortSignal): Promise<Precios> => {
  const respuesta = await fetch(API_URL, { signal });
  if (!respuesta.ok) {
    throw new Error(`Error HTTP ${respuesta.status}`);
  }
  // Un dato externo es desconocido hasta validarlo: si la forma no coincide, lanza un error.
  const datos = preciosSchema.parse(await respuesta.json());
  // Adapta la respuesta a la forma que usa la app: { bitcoin: { usd: 60793 } } → { bitcoin: 60793 }.
  return Object.fromEntries(Object.entries(datos).map(([id, valor]) => [id, valor.usd]));
};
