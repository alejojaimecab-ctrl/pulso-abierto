import { useState } from 'react';
import { ConsultaForm } from '../components/ConsultaForm';
import { EstadoMensaje } from '../components/EstadoMensaje';
import { ListaCriptos } from '../components/ListaCriptos';
import { CRIPTOMONEDAS } from '../data/criptomonedas';
import { usePrecios } from '../hooks/usePrecios';
import { useFavoritosStore } from '../store/favoritos';
import type { Consulta, EstadoVista } from '../types';

export function PaginaConsulta() {
  const [consulta, setConsulta] = useState<Consulta | null>(null);
  const { estado, precios, reintentar } = usePrecios(consulta);
  // Selector: la cantidad sale de la lista de favoritos del store, no se guarda aparte.
  const cantidadFavoritas = useFavoritosStore((store) => store.favoritos.length);

  // Datos derivados: no se guardan en el estado, se calculan en cada render.
  const buscado = consulta?.texto.toLowerCase() ?? '';
  const visibles = CRIPTOMONEDAS.filter(
    (c) =>
      c.id in precios &&
      (c.nombre.toLowerCase().includes(buscado) || c.simbolo.toLowerCase().includes(buscado)),
  );
  const cantidad = visibles.length;
  const estadoVista: EstadoVista = estado === 'resultado' && cantidad === 0 ? 'vacio' : estado;

  return (
    <>
      <h2>Consulta</h2>
      <ConsultaForm ocupado={estado === 'carga'} onConsultar={setConsulta} />
      <EstadoMensaje estado={estadoVista} cantidad={cantidad} onReintentar={reintentar} />

      <section>
        <h2>Resultados</h2>
        <p>Favoritas marcadas: {cantidadFavoritas}</p>
        {estado === 'resultado' && cantidad > 0 && (
          <ListaCriptos criptos={visibles} precios={precios} />
        )}
      </section>
    </>
  );
}
