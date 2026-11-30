# Alrededor de los EE. UU. - Backend

## Descripción
Servidor Express para el proyecto 'Alrededor de los EE. UU.'. Por ahora
sirve usuarios y tarjetas desde archivos JSON locales; todavía no está
conectado al frontend.

## Funcionalidad
- GET /users: lista de todos los usuarios
- GET /cards: lista de todas las tarjetas
- GET /users/:id: un usuario por su id (404 si no existe)
- Cualquier otra dirección responde 404 con un mensaje JSON
- Los errores del servidor responden 500 con un mensaje JSON

## Tecnologías y técnicas
- Node.js y Express
- Módulos fs y path para leer archivos JSON
- Estructura modular (routes y data)
- ESLint con la guía de estilo Airbnb y EditorConfig
- nodemon para recargar el servidor al guardar (hot reload)

## Cómo ejecutarlo
- npm install
- npm run start: inicia el servidor en localhost:3000
- npm run dev: lo inicia con hot reload
- npm run lint: revisa el código con ESLint

## Capturas
(Agrega aquí tus capturas de Postman)

## Video de demostración
(Agrega aquí el enlace a tu video)
