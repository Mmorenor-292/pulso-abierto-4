import { Link } from 'react-router';

export function PaginaNoEncontrada() {
  return (
    <>
      <h2>Página no encontrada</h2>
      <p>La dirección que escribiste no existe en Pulso Abierto.</p>
      <Link to="/">Volver a la consulta</Link>
    </>
  );
}
