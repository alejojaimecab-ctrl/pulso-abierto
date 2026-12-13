import { Link, useParams } from 'react-router-dom';
import { BotonFavorito } from '../components/BotonFavorito';
import { EstadoMensaje } from '../components/EstadoMensaje';
import { buscarCripto } from '../data/criptomonedas';
import { CONSULTA_API, usePrecios } from '../hooks/usePrecios';
import { formatearPrecio } from '../utils/formatearPrecio';

export function PaginaDetalle() {
  const { id } = useParams(); // El identificador sale de la URL, no del estado de otra página.
  const cripto = buscarCripto(id);
  // Si el id no existe no se consulta nada (null).
  const { estado, precios, reintentar } = usePrecios(cripto ? CONSULTA_API : null);

  if (!cripto) {
    return (
      <>
        <h2>No existe esa criptomoneda</h2>
        <p>No encontramos “{id}”. Las disponibles son Bitcoin, Ethereum y Solana.</p>
        <Link to="/">Volver al listado</Link>
      </>
    );
  }

  const precio = precios[cripto.id];

  return (
    <>
      <h2>
        {cripto.nombre} ({cripto.simbolo})
      </h2>
      {estado === 'resultado' ? (
        <p className="precio">
          {precio === undefined ? 'Sin dato de precio' : formatearPrecio(precio)}
        </p>
      ) : (
        <EstadoMensaje estado={estado} cantidad={0} onReintentar={reintentar} />
      )}
      <p>
        <BotonFavorito id={cripto.id} />
      </p>
      <p>
        <Link to="/">← Volver al listado</Link>
      </p>
    </>
  );
}
