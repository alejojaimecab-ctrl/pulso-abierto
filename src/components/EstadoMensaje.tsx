import type { EstadoVista } from '../types';

type Props = {
  estado: EstadoVista;
  cantidad: number;
  onReintentar: () => void;
};

// Comunica el estado de la operación; el botón de reintento solo existe en el error.
export function EstadoMensaje({ estado, cantidad, onReintentar }: Props) {
  const mensajes: Record<EstadoVista, string> = {
    inicial: 'Todavía no se realizó ninguna consulta.',
    carga: 'Cargando precios...',
    resultado: `Resultado: ${cantidad} ${cantidad === 1 ? 'criptomoneda encontrada' : 'criptomonedas encontradas'}.`,
    vacio: 'Sin resultados: ninguna criptomoneda coincide con la búsqueda.',
    error: 'Error: no se pudieron obtener los precios.',
  };

  return (
    <>
      <p role="status" className={`estado estado-${estado}`}>
        {mensajes[estado]}
      </p>
      {estado === 'error' && (
        <button type="button" onClick={onReintentar}>
          Volver a intentar
        </button>
      )}
    </>
  );
}
