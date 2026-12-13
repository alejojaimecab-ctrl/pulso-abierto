import { useState } from 'react';
import type { FormEvent } from 'react';
import { ETIQUETAS_ORIGEN, consultaSchema } from '../schemas';
import type { Consulta } from '../types';

type Props = {
  ocupado: boolean;
  onConsultar: (consulta: Consulta) => void;
};

type Errores = { texto?: string; origen?: string };

// Formulario controlado: los valores viven en el estado y cambian con onChange.
export function ConsultaForm({ ocupado, onConsultar }: Props) {
  const [texto, setTexto] = useState('');
  const [origen, setOrigen] = useState('api');
  const [errores, setErrores] = useState<Errores>({});

  const enviar = (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault(); // Evita que la página se recargue.
    if (ocupado) return;

    const resultado = consultaSchema.safeParse({ texto, origen });
    if (!resultado.success) {
      const nuevos: Errores = {};
      for (const problema of resultado.error.issues) {
        const campo = problema.path[0] as keyof Errores;
        nuevos[campo] ??= problema.message;
      }
      setErrores(nuevos);
      return; // No se consulta hasta que los datos sean válidos.
    }
    setErrores({});
    onConsultar(resultado.data);
  };

  return (
    <form onSubmit={enviar} noValidate>
      <div className="campo">
        <label htmlFor="texto">Criptomoneda a buscar</label>
        <input
          id="texto"
          type="search"
          value={texto}
          onChange={(e) => setTexto(e.target.value)}
          placeholder="Ej: bitcoin"
          aria-invalid={errores.texto ? true : undefined}
          aria-describedby={errores.texto ? 'texto-error' : undefined}
        />
        {errores.texto && (
          <p id="texto-error" className="error-campo">
            <span aria-hidden="true">⚠</span> {errores.texto}
          </p>
        )}
      </div>

      <div className="campo">
        <label htmlFor="origen">Origen de los datos</label>
        <select
          id="origen"
          value={origen}
          onChange={(e) => setOrigen(e.target.value)}
          aria-invalid={errores.origen ? true : undefined}
          aria-describedby={errores.origen ? 'origen-error' : undefined}
        >
          {Object.entries(ETIQUETAS_ORIGEN).map(([valor, etiqueta]) => (
            <option key={valor} value={valor}>
              {etiqueta}
            </option>
          ))}
        </select>
        {errores.origen && (
          <p id="origen-error" className="error-campo">
            <span aria-hidden="true">⚠</span> {errores.origen}
          </p>
        )}
      </div>

      <button type="submit" aria-disabled={ocupado}>
        Consultar precios
      </button>
    </form>
  );
}
