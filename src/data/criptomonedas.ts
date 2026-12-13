import type { Cripto } from '../types';

export const CRIPTOMONEDAS: Cripto[] = [
  { id: 'bitcoin', nombre: 'Bitcoin', simbolo: 'BTC' },
  { id: 'ethereum', nombre: 'Ethereum', simbolo: 'ETH' },
  { id: 'solana', nombre: 'Solana', simbolo: 'SOL' },
];

export const buscarCripto = (id: string | undefined) => CRIPTOMONEDAS.find((c) => c.id === id);
