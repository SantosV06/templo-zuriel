# Templo Zuriel

Sitio de Templo Zuriel de las Asambleas de Dios (Panamá). Español e inglés, sedes, redes, suscripción, voluntariado y oficina con usuario, contraseña y verificación en dos pasos.

## Publicar en Vercel

1. Importa este repositorio en Vercel.
2. Framework: **Other**. El build ya genera la salida de Vercel.
3. Comando de instalación: `npm install --omit=dev --no-audit --no-fund` (ya está en `vercel.json`).
4. Comando de build: `npm run build`.
5. Variables de entorno (Production y Preview), disponibles también durante el build:

| Variable | Obligatoria | Uso |
| --- | --- | --- |
| `DATABASE_URL` | Sí | Postgres de Neon. Sin esto no se guardan suscripciones, voluntarios, usuarios ni eventos. |
| `BREVO_API_KEY` | Para el correo | Recuperación de contraseña. |
| `BREVO_SENDER_EMAIL` | Para el correo | Remitente verificado en Brevo. |
| `BREVO_SENDER_NAME` | No | Por defecto: Templo Zuriel. |

No actives el inicio de sesión de la plataforma (`VITE_AUTH_ENABLED` debe quedar en `false`). La oficina de la iglesia es aparte: usuario, contraseña y código de verificación.

Después del primer despliegue, abre **Registro** y crea el administrador. Esa cuenta queda protegida con el código de la aplicación de autenticación. Solo un administrador añade usuarios o confirma solicitudes.
