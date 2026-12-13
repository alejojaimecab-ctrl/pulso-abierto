import { useEffect, useState } from 'react';
import { obtenerPrecios } from '../services/coingecko';
import type { Consulta, Estado, Precios } from '../types';

// Consulta fija para la página de detalle: siempre usa la API real.
export const CONSULTA_API: Consulta = { texto: '', origen: 'api' };

// Coordina la consulta externa: pide los precios cada vez que cambia la consulta o se reintenta.
// Con consulta === null no hace nada (estado inicial).
export const usePrecios = (consulta: Consulta | null) => {
  const [estado, setEstado] = useState<Estado>(consulta ? 'carga' : 'inicial');
  const [precios, setPrecios] = useState<Precios>({});
  const [intento, setIntento] = useState(0);

  useEffect(() => {
    if (!consulta) return;
    // Si llega otra consulta (o la página se cierra), la solicitud anterior se cancela
    // y su respuesta no cambia el estado.
    const controlador = new AbortController();

    const cargar = async () => {
      setEstado('carga');
      try {
        // Las opciones de prueba esperan 2 segundos para que se vea el estado de carga.
        if (consulta.origen !== 'api') {
          await new Promise((listo) => setTimeout(listo, 2000));
        }
        if (consulta.origen === 'error') {
          throw new Error('Error simulado');
        }
        const datos = consulta.origen === 'vacio' ? {} : await obtenerPrecios(controlador.signal);
        if (!controlador.signal.aborted) {
          setPrecios(datos);
          setEstado('resultado');
        }
      } catch (error) {
        // Una cancelación hecha a propósito no es un error para mostrar.
        if (!controlador.signal.aborted) {
          console.error(error);
          setEstado('error');
        }
      }
    };

    cargar();
    return () => controlador.abort();
  }, [consulta, intento]);

  const reintentar = () => setIntento((n) => n + 1);

  return { estado, precios, reintentar };
};
