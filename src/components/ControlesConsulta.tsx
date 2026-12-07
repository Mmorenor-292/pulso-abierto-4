import { useState } from 'react';
import type { SubmitEvent } from 'react';
import type { Consulta } from '../schemas/consulta.ts';
import { esquemaConsulta } from '../schemas/consulta.ts';
import { z } from 'zod';

type ControlesConsultaProps = {
  cargando: boolean;
  onConsultar: (consulta: Consulta) => void;
};

export function ControlesConsulta({ cargando, onConsultar }: ControlesConsultaProps) {
  const [busqueda, setBusqueda] = useState('');
  const [moneda, setMoneda] = useState('usd');
  const [errorBusqueda, setErrorBusqueda] = useState('');
  const [errorMoneda, setErrorMoneda] = useState('');

  function enviar(evento: SubmitEvent<HTMLFormElement>) {
    evento.preventDefault();
    const resultado = esquemaConsulta.safeParse({ busqueda, moneda });
    if (!resultado.success) {
      const errores = z.flattenError(resultado.error).fieldErrors;
      setErrorBusqueda(errores.busqueda?.[0] ?? '');
      setErrorMoneda(errores.moneda?.[0] ?? '');
      return;
    }

    setErrorBusqueda('');
    setErrorMoneda('');
    onConsultar(resultado.data);
  }

  return (
    <form onSubmit={enviar}>
      <label htmlFor="busqueda">Criptomoneda</label>
      <input
        id="busqueda"
        type="text"
        value={busqueda}
        onChange={(evento) => setBusqueda(evento.target.value)}
        aria-invalid={errorBusqueda !== ''}
        aria-describedby={errorBusqueda !== '' ? 'error-busqueda' : undefined}
      />
      {errorBusqueda !== '' && <p id="error-busqueda">Error: {errorBusqueda}</p>}

      <label htmlFor="moneda">Moneda</label>
      <select
        id="moneda"
        value={moneda}
        onChange={(evento) => setMoneda(evento.target.value)}
        aria-invalid={errorMoneda !== ''}
        aria-describedby={errorMoneda !== '' ? 'error-moneda' : undefined}
      >
        <option value="">Elige una moneda</option>
        <option value="usd">USD</option>
        <option value="eur">EUR</option>
        <option value="clp">CLP</option>
      </select>
      {errorMoneda !== '' && <p id="error-moneda">Error: {errorMoneda}</p>}

      <button type="submit" disabled={cargando}>
        Consultar precios
      </button>
    </form>
  );
}
