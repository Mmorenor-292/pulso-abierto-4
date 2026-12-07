import type { EstadoConsulta } from '../types/criptomoneda.ts';
type MensajeEstadoProps = {
  estado: EstadoConsulta;
  cantidad: number;
  onReintentar: () => void;
};

export function MensajeEstado({ estado, cantidad, onReintentar }: MensajeEstadoProps) {
  let texto =
    '1. Escribe un nombre si quieres filtrar (opcional). 2. Elige una moneda. 3. Presiona "Consultar precios" y espera los resultados.';

  if (estado === 'cargando') {
    texto = 'Consultando precios... 🦎';
  } else if (estado === 'listo' && cantidad === 0) {
    texto = 'No hay criptomonedas que coincidan con tu búsqueda :(';
  } else if (estado === 'listo') {
    texto = `Precios actualizados. Resultados: ${cantidad}`;
  } else if (estado === 'error') {
    texto =
      'No se pudieron obtener los precios. Revisa tu conexión a internet y vuelve a intentarlo (o quizás programé algo mal, en ese caso ¡Perdón! 😅).';
  }
  return (
    <>
      <p id="estado" role="status" aria-live="polite">
        {texto}
      </p>
      {estado === 'error' && (
        <button type="button" onClick={onReintentar}>
          Volver a intentar
        </button>
      )}
    </>
  );
}
