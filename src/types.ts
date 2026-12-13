export type { Consulta } from './schemas';

// Precio en USD de cada criptomoneda, por id: { bitcoin: 60793, ... }
export type Precios = Record<string, number>;

// Criptomonedas que admite la aplicación (el id coincide con el de CoinGecko).
export type Cripto = {
  id: string;
  nombre: string;
  simbolo: string;
};

// Estados de la consulta externa.
export type Estado = 'inicial' | 'carga' | 'resultado' | 'error';

// Estados que se muestran: suma "vacio" (la consulta salió bien pero no hay coincidencias).
export type EstadoVista = Estado | 'vacio';
