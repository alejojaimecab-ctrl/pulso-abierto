import { Link } from 'react-router-dom';
import { BotonFavorito } from './BotonFavorito';
import type { Cripto } from '../types';
import { formatearPrecio } from '../utils/formatearPrecio';

type Props = {
  cripto: Cripto;
  precio: number | undefined;
};

// Tarjeta reutilizable: recibe los datos por propiedades; el favorito lo resuelve BotonFavorito.
export function CriptoCard({ cripto, precio }: Props) {
  return (
    <li className="tarjeta">
      <h3>
        {cripto.nombre} ({cripto.simbolo})
      </h3>
      <p className="precio">{precio === undefined ? 'Sin dato' : formatearPrecio(precio)}</p>
      <div className="acciones">
        <BotonFavorito id={cripto.id} />
        <Link to={`/criptomonedas/${cripto.id}`}>Ver detalle de {cripto.nombre}</Link>
      </div>
    </li>
  );
}
