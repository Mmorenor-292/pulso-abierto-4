import { useEffect, useState } from 'react';
import { IDS } from '../datos/criptomonedas.ts';
import { obtenerPrecios } from '../services/coingecko.ts';
import type { EstadoConsulta, Moneda } from '../types/criptomoneda.ts';

export function usePrecio(id: string, moneda: Moneda) {
  const [precio, setPrecio] = useState(0);
  const [estado, setEstado] = useState<EstadoConsulta>('cargando');

  useEffect(() => {
    if (!IDS.includes(id)) {
      return;
    }
    let ignorar = false;

    async function cargarPrecio() {
      setEstado('cargando');
      try {
        const datos = await obtenerPrecios([id], moneda);
        if (!ignorar) {
          setPrecio(datos[0].precio);
          setEstado('listo');
        }
      } catch (error) {
        console.error(error);
        if (!ignorar) {
          setEstado('error');
        }
      }
    }

    cargarPrecio();
    return () => {
      ignorar = true;
    };
  }, [id, moneda]);

  return { precio, estado };
}
