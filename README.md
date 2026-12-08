# Pulso Abierto 4: publicación y despliegue

## Descripción

Pulso Abierto consulta el precio actual de Bitcoin, Ethereum y Solana en la API pública de CoinGecko, en USD, EUR o CLP. Permite filtrar el listado, ver el detalle de cada criptomoneda y marcar favoritas, que se guardan en el navegador.

Esta cuarta versión parte de la Actividad 3 (estado global con Zustand, persistencia y pruebas) y la deja lista para producción:

- un refactor de mantenibilidad (ver "Refactor de mantenibilidad");
- el repositorio publicado en GitHub, sin `node_modules`;
- la aplicación desplegada en Vercel, con las rutas del detalle funcionando al recargar.

## Enlaces

- Repositorio: https://github.com/Mmorenor-292/pulso-abierto-4
- Aplicación publicada: https://pulso-abierto-4.vercel.app

## Tecnologías

- React 19 y TypeScript 7, con Vite 8 como herramienta de desarrollo y build.
- React Router 8 para las rutas.
- Zod 4 para validar el formulario.
- Zustand 5 (con `persist`) para las favoritas.
- Vitest 5 y Testing Library para las pruebas.
- oxlint para revisar el código y Prettier para el formato.
- API pública de CoinGecko (no requiere clave ni variables de entorno).

## Instalación

Requiere Node.js 20 o superior. Desde la carpeta del proyecto:

    npm install

## Desarrollo

    npm run dev

La aplicación queda en http://localhost:5173/ (o el puerto que indique la terminal).

## Pruebas

    npm run test

Seis pruebas en cuatro archivos, sin llamar a CoinGecko (el `fetch` se reemplaza por uno falso):

- `components/BotonFavorita.test.tsx`: marcar y desmarcar una favorita;
- `pages/PaginaConsulta.test.tsx`: carga y resultado; error, reintento y recuperación;
- `services/coingecko.test.ts`: respuesta exitosa transformada y respuesta con `ok: false`;
- `utils/formato.test.ts`: formato del precio (separador de miles chileno y moneda en mayúsculas).

## Build

    npm run build

Revisa los tipos (`tsc -b`) y genera la versión final en `dist/`.

## Preview

    npm run preview

Sirve la versión de `dist/` en http://localhost:4173/, igual que en producción.

Otros comandos:

    npm run typecheck  # revisa los tipos de TypeScript
    npm run lint       # revisa el código con oxlint
    npm run format     # aplica el formato de Prettier
    npm run test:watch # corre las pruebas y las repite al guardar

## Despliegue en Vercel

- Proyecto importado desde el repositorio de GitHub.
- Framework: Vite. Comando de build: `npm run build`. Carpeta de salida: `dist`.
- Variables de entorno: ninguna (CoinGecko se usa sin clave).
- `vercel.json` redirige todas las rutas a `index.html`, para que una ruta como `/criptomonedas/bitcoin` funcione al recargar o al abrirla con un enlace directo (sin él, Vercel respondería 404, porque esa ruta la resuelve React Router en el navegador y no existe como archivo).
- URL: https://pulso-abierto-4.vercel.app

## Refactor de mantenibilidad

- **Problema:** la regla para mostrar un precio (número con separador de miles chileno, un espacio y la moneda en mayúsculas) estaba escrita dos veces, en `TarjetaCripto.tsx` y en `PaginaDetalle.tsx`. Cambiar el formato obligaba a acordarse de editar los dos lugares, y era fácil que el listado y el detalle terminaran mostrando el precio distinto.
- **Cambio:** la regla pasó a una sola función, `formatearPrecio(precio, moneda)`, en `src/utils/formato.ts`. Los dos componentes la importan y la usan. Lo que ve el usuario no cambió.
- **Cómo se verificaron las regresiones:**
  - se agregó `utils/formato.test.ts`, que fija el resultado esperado (`65000` en `usd` da `"65.000 USD"`);
  - las pruebas que ya existían siguieron pasando, incluida la de `PaginaConsulta`, que revisa el listado con sus precios;
  - `npm run typecheck`, `npm run lint` y `npm run build` sin errores;
  - revisión manual en `npm run preview`: el precio del listado y el del detalle se ven igual que antes, en las tres monedas.

## Rutas

| Ruta | Página | Qué muestra |
|---|---|---|
| `/` | `PaginaConsulta` | Formulario, mensaje de estado y tarjetas con los precios |
| `/criptomonedas/:id` | `PaginaDetalle` | Nombre, símbolo, descripción y precio en USD, EUR o CLP. Funciona al recargar o al entrar con un enlace directo |
| `*` | `PaginaNoEncontrada` | Aviso de dirección inexistente y enlace de vuelta |

Si el `id` del detalle no es una de las tres criptomonedas, la página dice "Criptomoneda no encontrada".

## Estructura

    src/
      main.tsx                  punto de entrada y rutas (React Router)
      App.tsx                   estructura general: encabezado, <main> con <Outlet /> y pie
      style.css                 estilos (adaptables, foco visible)
      components/
        ControlesConsulta.tsx   formulario controlado y validación con Zod
        MensajeEstado.tsx       mensajes de estado y botón "Volver a intentar"
        ListaResultados.tsx     colección de tarjetas
        TarjetaCripto.tsx       una criptomoneda: enlace al detalle, precio y favorita
        BotonFavorita.tsx       marca o desmarca una favorita
      pages/
        PaginaConsulta.tsx      coordina la consulta, el filtro y las favoritas
        PaginaDetalle.tsx       detalle de una criptomoneda
        PaginaNoEncontrada.tsx  direcciones inexistentes
      store/
        favoritas.ts            store de Zustand con persist: favoritas y alternarFavorita
      utils/
        formato.ts              formatearPrecio: cómo se muestra un precio
      test/
        setup.ts                configuración de las pruebas (jest-dom y limpieza)
        respuestas.ts           respuestas falsas para el fetch de las pruebas
      hooks/
        usePrecio.ts            pide el precio de una criptomoneda (useEffect)
      services/
        coingecko.ts            única función que conoce la API (fetch y response.ok)
      schemas/
        consulta.ts             esquema Zod del formulario
      datos/
        criptomonedas.ts        nombre, símbolo y descripción de las tres criptomonedas
      types/
        criptomoneda.ts         tipos de los datos

## API utilizada

- CoinGecko, `GET https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd`.
- Parámetros:
  - `ids`: las criptomonedas, separadas por coma.
  - `vs_currencies`: `usd`, `eur` o `clp`.
- Solo `src/services/coingecko.ts` conoce esta dirección. Los componentes reciben los datos ya procesados.

## Estados de la interfaz

| Estado | Qué se ve | Cómo observarlo |
|---|---|---|
| Inicial | Instrucciones de uso | Abrir la aplicación |
| Carga | "Consultando precios... 🦎" y el botón deshabilitado | Presionar "Consultar precios" |
| Resultado | Tarjetas y "Precios actualizados. Resultados: N" | Consultar |
| Sin datos | "No hay criptomonedas que coincidan con tu búsqueda" | Filtrar por "xyz" y consultar |
| Error | Mensaje de error y botón "Volver a intentar" | F12 > Red > "Sin conexión" y consultar |

## Validación (Zod)

- **Texto del filtro:** sin espacios sobrantes, debe quedar vacío o tener al menos 2 caracteres.
- **Moneda:** debe ser `usd`, `eur` o `clp`.
- **Si hay un error:** el mensaje aparece bajo su campo, con el prefijo "Error:", para no depender del color. El campo queda marcado con `aria-invalid` y `aria-describedby`, y la consulta no se ejecuta.

## Accesibilidad

- Todo se usa con teclado y tiene foco visible.
- Las etiquetas son visibles y están asociadas a sus controles.
- Los mensajes de estado se anuncian con `role="status"`.
- Los botones de favorita y de moneda indican su estado con `aria-pressed`.
- Los enlaces sirven para navegar y los botones, para cambiar la pantalla.

## Verificación final

- **Pruebas ejecutadas:** `npm run test`, 6 de 6 pruebas aprobadas (4 archivos).
- **Lint:** `npm run lint` sin advertencias ni errores.
- **Build correcto:** `npm run build` sin errores; genera `dist/`.
- **Preview revisada:** `npm run preview`; consulta, filtro, detalle, favoritas tras recargar y página inexistente funcionan.
- **Despliegue:** publicado en Vercel desde la rama `main` de GitHub, en https://pulso-abierto-4.vercel.app. En la URL pública se revisó:
  - recargar `/criptomonedas/solana` abre el detalle (sin 404);
  - una favorita marcada sigue marcada después de recargar;
  - el formulario muestra el error con 1 letra y filtra a bitcoin con "bit";
  - a 375 px de ancho (celular) todo se lee y no hay scroll horizontal.
- **Fecha de verificación:** 8 de diciembre de 2026.
