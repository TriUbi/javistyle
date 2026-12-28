# Backend local

Node.js 22.13+ y Express 5 con TypeScript estricto. Desde la raíz del proyecto ejecuta
`npm ci --prefix backend` y luego `npm run dev:backend`.

La única ruta es `GET http://127.0.0.1:3000/health`. Devuelve `{"status":"ok"}`.
Puedes cambiar el puerto con la variable `PORT`.

- `src/server.ts` inicia el servidor local.
- `src/app.ts` configura Express y registra las rutas.
- `src/routes/` contiene las rutas.

Para ejecutar la versión compilada usa `npm run build:backend` y luego
`npm start --prefix backend`. El frontend funciona de forma independiente.
No hay integraciones ni se necesitan credenciales.
