import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { createBrowserRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import './style.css';
import App from './App.tsx';
import { PaginaConsulta } from './pages/PaginaConsulta.tsx';
import { PaginaDetalle } from './pages/PaginaDetalle.tsx';
import { PaginaNoEncontrada } from './pages/PaginaNoEncontrada.tsx';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      { index: true, element: <PaginaConsulta /> },
      { path: 'criptomonedas/:id', element: <PaginaDetalle /> },
      { path: '*', element: <PaginaNoEncontrada /> },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
