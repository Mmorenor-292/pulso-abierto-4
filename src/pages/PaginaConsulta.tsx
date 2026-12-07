import { useState } from 'react';
import { ControlesConsulta } from '../components/ControlesConsulta.tsx';
import { ListaResultados } from '../components/ListaResultados.tsx';
import { MensajeEstado } from '../components/MensajeEstado.tsx';
import { IDS } from '../datos/criptomonedas.ts';
import { obtenerPrecios } from '../services/coingecko.ts';
import type { Criptomoneda, EstadoConsulta } from '../types/criptomoneda.ts';
import type { Consulta } from '../schemas/consulta.ts';

export function PaginaConsulta() {
  const [consulta, setConsulta] = useState<Consulta>({ busqueda: '', moneda: 'usd' });
  const [criptos, setCriptos] = useState<Criptomoneda[]>([]);
  const [estado, setEstado] = useState<EstadoConsulta>('inicial');
  const filtro = consulta.busqueda.trim().toLowerCase();
  const visibles = criptos.filter((cripto) => cripto.id.includes(filtro));
  async function consultar(nuevaConsulta: Consulta) {
    setConsulta(nuevaConsulta);
    setEstado('cargando');
    try {
      const datos = await obtenerPrecios(IDS, nuevaConsulta.moneda);
      setCriptos(datos);
      setEstado('listo');
    } catch (error) {
      console.error(error);
      setEstado('error');
    }
  }
  return (
    <>
      <ControlesConsulta cargando={estado === 'cargando'} onConsultar={consultar} />
      <MensajeEstado
        estado={estado}
        cantidad={visibles.length}
        onReintentar={() => consultar(consulta)}
      />
      {estado === 'listo' && <ListaResultados criptos={visibles} moneda={consulta.moneda} />}
    </>
  );
}
