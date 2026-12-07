import type { Criptomoneda, Moneda } from '../types/criptomoneda.ts';
import { TarjetaCripto } from './TarjetaCripto.tsx';

type ListaResultadosProps = {
  criptos: Criptomoneda[];
  moneda: Moneda;
};

export function ListaResultados({ criptos, moneda }: ListaResultadosProps) {
  return (
    <section aria-labelledby="titulo-resultados">
      <h2 id="titulo-resultados">Resultados</h2>
      <div id="resultados">
        {criptos.map((cripto) => (
          <TarjetaCripto key={cripto.id} cripto={cripto} moneda={moneda} />
        ))}
      </div>
    </section>
  );
}
