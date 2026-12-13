# Pulso Abierto

Aplicación web que consulta los precios de Bitcoin, Ethereum y Solana en dólares estadounidenses usando la API pública de CoinGecko. Permite buscar una criptomoneda, ver su página de detalle y marcar favoritas, que se conservan al recargar la página.

**Aplicación publicada:** https://pulso-abierto-blue.vercel.app

## Tecnologías

- React, TypeScript y Vite
- React Router (navegación entre el listado y el detalle)
- Zod (validación del formulario y de la respuesta de la API)
- Zustand con persistencia en `localStorage` (favoritos)
- Vitest, Testing Library y user-event (pruebas)
- ESLint y Prettier
- Vercel (publicación)

## Requisitos

Node.js 20.19 o superior (o 22.12 o superior) y npm.

## Instalación

```bash
npm install
```

## Comandos

| Comando             | Para qué sirve                                                                                                   |
| ------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `npm run dev`       | Ejecuta la aplicación en modo desarrollo (http://localhost:5173).                                                |
| `npm run test`      | Ejecuta las pruebas automatizadas una vez (Vitest en un navegador simulado, sin llamar a la API real).           |
| `npm run lint`      | Revisa el código con ESLint.                                                                                     |
| `npm run typecheck` | Revisa los tipos de TypeScript.                                                                                  |
| `npm run format`    | Da formato al código con Prettier.                                                                               |
| `npm run build`     | Revisa los tipos y genera la versión productiva en la carpeta `dist`.                                            |
| `npm run preview`   | Sirve la carpeta `dist` para comprobar el build (http://localhost:4173). Antes hay que ejecutar `npm run build`. |

## Variables de entorno

El proyecto no usa variables de entorno. La dirección de la API de CoinGecko es pública, no necesita clave y está definida solamente en el servicio (`src/services/coingecko.ts`).

## Despliegue en Vercel

1. Importar el repositorio de GitHub desde Vercel.
2. Framework: Vite. Comando de build: `npm run build`. Directorio de salida: `dist`.
3. No hace falta configurar variables de entorno.
4. Cada push a la rama `main` genera un nuevo despliegue.

El archivo `vercel.json` hace que Vercel responda con `index.html` en cualquier ruta, para que React Router muestre la página que corresponde. En el primer despliegue no estaba: la navegación desde el listado funcionaba, pero abrir o recargar directamente `/criptomonedas/bitcoin` daba 404 (se vio en el panel de red). Después de agregarlo, esas rutas abren y se recargan bien.

## Mejora de mantenibilidad

- **Problema identificado:** código duplicado. El formato del precio (por ejemplo "47.833 USD") estaba escrito igual en la tarjeta del listado y en la página de detalle. Si había que cambiarlo, había que acordarse de hacerlo en los dos lugares.
- **Cambio realizado:** pasé ese formato a una única función, `formatearPrecio` (`src/utils/formatearPrecio.ts`), y la usan los dos componentes. Los textos para cuando no hay precio quedaron como estaban.
- **Cómo comprobé que no hubo regresiones:** el proyecto sigue compilando (`npm run build`) y el lint no marca errores. Agregué a la prueba de consulta de datos la comprobación del precio formateado ("65.000 USD") y pasan las 5 pruebas; si cambio el formato a propósito, esa prueba falla. En `npm run preview` los precios se siguen viendo igual en el listado y en el detalle.

## Verificación final

- **Pruebas ejecutadas:** `npm run test` → 3 archivos y 5 pruebas pasan (favoritos, carga y resultado, error y reintento, servicio con respuesta correcta y con `ok: false`). `npm run lint` sin errores.
- **Build generado correctamente:** `npm run build` revisa los tipos y genera la carpeta `dist` sin errores.
- **Preview comprobado:** con `npm run preview` se comprobó en escritorio y en móvil: consulta de precios, detalle y vuelta al listado, favoritos al cambiar de vista y al recargar, formulario y validación, y consola sin errores.
- **Despliegue realizado:** https://pulso-abierto-blue.vercel.app (Vercel, rama `main`). Se repitieron los mismos recorridos en la URL pública, más abrir y recargar `/criptomonedas/bitcoin` directamente.
- **Fecha de verificación:** 13/12/2026.
