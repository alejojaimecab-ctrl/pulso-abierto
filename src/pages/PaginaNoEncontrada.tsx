import { Link } from 'react-router-dom';

export function PaginaNoEncontrada() {
  return (
    <>
      <h2>Página no encontrada</h2>
      <p>La dirección que ingresaste no existe.</p>
      <Link to="/">Ir a la página de consulta</Link>
    </>
  );
}
