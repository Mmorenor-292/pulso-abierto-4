import { Link } from 'react-router';
import type { Criptomoneda, Moneda } from '../types/criptomoneda.ts';
import { BotonFavorita } from './BotonFavorita.tsx';
import { formatearPrecio } from '../utils/formato.ts';

type TarjetaCriptoProps = {
  cripto: Criptomoneda;
  moneda: Moneda;
};

export function TarjetaCripto({ cripto, moneda }: TarjetaCriptoProps) {
  return (
    <article>
      <h3>
        <Link to={`/criptomonedas/${cripto.id}`}>{cripto.id}</Link>
      </h3>
      <p>
        {formatearPrecio(cripto.precio, moneda)}
      </p>
      <BotonFavorita id={cripto.id} />
    </article>
  );
}
