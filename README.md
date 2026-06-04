# HeavyRent API

API REST para alquiler de maquinaria pesada — Práctica Pre-Parcial ESEN.

## Stack
- NestJS + TypeScript
- MongoDB + Mongoose
- Google OAuth2 + JWT
- Swagger (documentación automática)

## Setup

```bash
# 1. Instalar dependencias
npm install

# 2. Copiar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales de Google y MongoDB

# 3. Correr en desarrollo
npm run start:dev
```

## Endpoints principales

| Método | Ruta | Descripción | Rol |
|--------|------|-------------|-----|
| GET | /auth/google | Iniciar login con Google | Público |
| GET | /auth/google/callback | Callback → retorna JWT | Público |
| GET | /machines | Ver catálogo | Autenticado |
| POST | /machines | Crear máquina | Admin |
| PUT | /machines/:id | Editar máquina | Admin |
| DELETE | /machines/:id | Eliminar máquina | Admin |
| POST | /rental-requests | Solicitar alquiler | Autenticado |
| GET | /rental-requests/my | Mis solicitudes | Autenticado |
| GET | /rental-requests | Todas las solicitudes | Admin |
| PATCH | /rental-requests/:id/status | Aprobar/Rechazar | Admin |

## Swagger
Disponible en: `http://localhost:3000/api/docs`

## Configurar Google OAuth2
1. Ve a https://console.cloud.google.com/
2. Crea un proyecto → APIs & Services → Credentials
3. Crea un OAuth 2.0 Client ID (Web application)
4. Agrega `http://localhost:3000/auth/google/callback` como Authorized redirect URI
5. Copia el Client ID y Secret a tu `.env`
