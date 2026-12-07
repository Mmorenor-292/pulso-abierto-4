export type Moneda = 'usd' | 'eur' | 'clp';

export type RespuestaPrecios = Record<string, Record<string, number>>;

export type Criptomoneda = {
  id: string;
  precio: number;
};

export type EstadoConsulta = 'inicial' | 'cargando' | 'listo' | 'error';
