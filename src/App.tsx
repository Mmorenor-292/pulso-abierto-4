import { Outlet } from 'react-router';
import { useFavoritas } from './store/favoritas.ts';

function App() {
  const cantidadFavoritas = useFavoritas((estado) => estado.favoritas.length);
  return (
    <>
      <header>
        <h1>Pulso Abierto</h1>
        <p>Revisa el precio de diferentes criptomonedas en tiempo real</p>
        <p>Favoritas: {cantidadFavoritas}</p>
      </header>
      <main>
        <Outlet />
      </main>
      <footer>
        <p>
          Consulta el valor de Bitcoin, Solana y Ethereum en tiempo real con la API de{' '}
          <a href="https://www.coingecko.com/" target="_blank" rel="noopener noreferrer">
            CoinGecko
          </a>{' '}
          🦎
        </p>
      </footer>
    </>
  );
}

export default App;
