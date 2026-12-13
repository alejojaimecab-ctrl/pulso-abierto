import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type FavoritosStore = {
  favoritos: string[]; // ids de las criptomonedas marcadas
  alternarFavorito: (id: string) => void;
};

// Estado global: los favoritos se usan desde el listado y desde el detalle.
// persist los guarda en localStorage y los recupera al recargar. Solo hay favoritos en este
// store (carga y error quedan en cada página), así que no hace falta elegir qué guardar.
export const useFavoritosStore = create<FavoritosStore>()(
  persist(
    (set) => ({
      favoritos: [],
      // Actualización inmutable: filter y [...] crean un arreglo nuevo, no modifican el anterior.
      alternarFavorito: (id) =>
        set((estado) => ({
          favoritos: estado.favoritos.includes(id)
            ? estado.favoritos.filter((favoritoId) => favoritoId !== id)
            : [...estado.favoritos, id],
        })),
    }),
    { name: 'pulso-abierto-favoritos' },
  ),
);
