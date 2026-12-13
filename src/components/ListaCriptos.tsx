import type { Cripto, Precios } from '../types';
import { CriptoCard } from './CriptoCard';

type Props = {
  criptos: Cripto[];
  precios: Precios;
};

export function ListaCriptos({ criptos, precios }: Props) {
  return (
    <ul className="lista">
      {criptos.map((c) => (
        <CriptoCard key={c.id} cripto={c} precio={precios[c.id]} />
      ))}
    </ul>
  );
}
