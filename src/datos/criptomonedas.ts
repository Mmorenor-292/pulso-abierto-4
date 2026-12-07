export const CRIPTOMONEDAS = [
  {
    id: 'bitcoin',
    nombre: 'Bitcoin',
    simbolo: 'BTC',
    descripcion:
      'La primera criptomoneda, creada en 2009 como un sistema de pagos entre personas sin intermediarios. Si hubiese comprado esto en 2010 en lugar de jugar con tierra, hoy sería millonario.',
  },
  {
    id: 'ethereum',
    nombre: 'Ethereum',
    simbolo: 'ETH',
    descripcion:
      'Una red que, además de su moneda, permite ejecutar programas llamados contratos inteligentes.',
  },
  {
    id: 'solana',
    nombre: 'Solana',
    simbolo: 'SOL',
    descripcion:
      'Una red diseñada para procesar muchas transacciones por segundo con comisiones bajas.',
  },
];
export const IDS = CRIPTOMONEDAS.map((cripto) => cripto.id);
