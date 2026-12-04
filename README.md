# Practica 8 - Arquitectura MVC y autenticacion con JWT

API de productos con Express y MongoDB. Las consultas son publicas; para crear, modificar y eliminar productos se requiere un token JWT.

## Instalacion

1. Ejecutar `npm install`.
2. Crear `.env` con MONGODB_URI, PORT y JWT_SECRET (una clave aleatoria privada).
3. Iniciar MongoDB y ejecutar `npm start`.

## Rutas

- POST /auth/registro
- POST /auth/login
- GET /productos
- GET /productos/:id
- POST /productos (Bearer token)
- PUT /productos/:id (Bearer token)
- DELETE /productos/:id (Bearer token)
