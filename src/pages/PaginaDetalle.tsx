import { useState } from 'react';
import { Link, useParams } from 'react-router';
import { CRIPTOMONEDAS } from '../datos/criptomonedas.ts';
import { BotonFavorita } from '../components/BotonFavorita.tsx';
import { usePrecio } from '../hooks/usePrecio.ts';
import type { Moneda } from '../types/criptomoneda.ts';
import { formatearPrecio } from '../utils/formato.ts';

const MONEDAS: Moneda[] = ['usd', 'eur', 'clp'];

export function PaginaDetalle() {
  const { id = '' } = useParams();
  const cripto = CRIPTOMONEDAS.find((elemento) => elemento.id === id);
  const [moneda, setMoneda] = useState<Moneda>('usd');
  const { precio, estado } = usePrecio(id, moneda);

  if (cripto === undefined) {
    return (
      <>
        <h2>Criptomoneda no encontrada</h2>
        <p>Pulso Abierto no tiene información sobre "{id}". Revisa la dirección.</p>
        <Link to="/">Volver a la consulta</Link>
      </>
    );
  }

  return (
    <>
      <h2>
        {cripto.nombre} ({cripto.simbolo})
      </h2>
      <p>{cripto.descripcion}</p>
      <BotonFavorita id={cripto.id} />

      <fieldset>
        <legend>Moneda del precio</legend>
        {MONEDAS.map((opcion) => (
          <button
            key={opcion}
            type="button"
            aria-pressed={moneda === opcion}
            onClick={() => setMoneda(opcion)}
          >
            {opcion.toUpperCase()}
          </button>
        ))}
      </fieldset>

      <p id="estado" role="status" aria-live="polite">
        {estado === 'cargando' && 'Consultando precio... 🦎'}
        {estado === 'listo' && `Precio: ${formatearPrecio(precio, moneda)}`}
        {estado === 'error' &&
          'No se pudo obtener el precio. Revisa tu conexión y recarga la página.'}
      </p>

      <Link to="/">Volver a la consulta</Link>
    </>
  );
}
