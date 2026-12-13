import { useFavoritosStore } from '../store/favoritos';

// Se usa en el listado y en el detalle: los dos leen el mismo store, así el cambio se ve en ambos.
export function BotonFavorito({ id }: { id: string }) {
  // Selectores: el botón solo pide si esta cripto es favorita y la acción para cambiarlo.
  const favorita = useFavoritosStore((estado) => estado.favoritos.includes(id));
  const alternarFavorito = useFavoritosStore((estado) => estado.alternarFavorito);

  return (
    <button type="button" aria-pressed={favorita} onClick={() => alternarFavorito(id)}>
      {favorita ? '★ Favorita' : '☆ Marcar favorita'}
    </button>
  );
}
