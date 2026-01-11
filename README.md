# send_notification-sm

Lambda para enviar notificaciones por email, SMS o al API de notificaciones de la aplicación.

Este repositorio contiene una función AWS Lambda desarrollada en Node.js (CommonJS) que procesa mensajes entrantes (vía SQS), renderiza plantillas (email/SMS), descifra campos sensibles y entrega notificaciones usando SES/Nodemailer, Twilio o un API externo.

## Resumen

- Nombre: send-notifications-lambda
- Lenguaje: Node.js (CommonJS)
- Requiere: Node >= 18
- Principales servicios usados: AWS SQS (trigger), AWS SES, Twilio, Nodemailer, API del servicio de notificaciones.

## Estructura principal

- `index.js` — Handler de Lambda que recibe eventos de SQS y delega el procesamiento.
- `src/service/send_notifications_service.js` — Lógica principal: parseo de mensajes, selección de canal y envío.
- `src/service/ses-service.js` — Envío a través de AWS SES.
- `src/service/node-mailer-service.js` — Envío a través de Nodemailer (Gmail en la configuración por defecto).
- `src/service/twilio-service.js` — Envío de SMS con Twilio.
- `src/service/api-notifications-service.js` — Cliente para enviar al API de notificaciones (usa axios).
- `src/helper/*` — Plantillas, utilidades y servicio de cifrado.

## Requisitos y permisos (AWS)

La Lambda necesita permisos para:
- Leer mensajes de SQS (Trigger ya lo hace cuando está configurado).
- Enviar correos con SES (si se usa SES).
- Enviar mensajes a una DLQ (si `DLQ_URL` está configurada) mediante SQS:SendMessage.
- Acceso a parámetros/secretos si almacena claves en Secrets Manager o Parameter Store (no incluido aquí).

## Variables de entorno (importante)

Asegúrate de definir las siguientes variables en la configuración de la Lambda (o localmente para pruebas):

- `SECRET_KEY` — Clave secreta base64 (256 bits / 32 bytes) usada por el servicio de cifrado. Debe ser una cadena base64 válida (sin relleno o con) que al decodificarse tenga 32 bytes.
- `SENDER_EMAIL` — Email del remitente (usado por Nodemailer y SES como Source).
- `SENDER_EMAIL_PASSWORD` — Password del emisor (sólo si usas Nodemailer con autenticación simple como Gmail).
- `SES_REGION` — (opcional) Región para SES si cambias la región por defecto (el código actualmente fija `us-east-1` para SES).
- `TWILIO_ACCOUNT_SID` — SID de Twilio para enviar SMS.
- `TWILIO_AUTH_TOKEN` — Token de Twilio.
- `TWILIO_PHONE_NUMBER` — Número de origen configurado en Twilio.
- `API_NOTIFICATIONS_URL` — URL del endpoint al que enviar notificaciones (si usas canal `notification`).
- `DLQ_URL` — URL de la cola Dead Letter Queue (opcional). Si no está configurada, los mensajes fallidos no se reenviarán.
- `NODE_ENV` — (opcional) para control de entorno.

Nota: `src/helper/crypto.js` validará que `SECRET_KEY` exista y tenga el tamaño correcto; de lo contrario la inicialización fallará.

## Dependencias a instalar

Antes de empaquetar o probar, instala dependencias. El proyecto usa `@aws-sdk/client-ses`, `aws-sdk`, `nodemailer` y `twilio`. Además el cliente HTTP en `api-notifications-service.js` utiliza `axios`, que puede no estar listado; instala todas con:

```powershell
npm install
npm install axios --save
```

(El comando `npm install` instalará las dependencias listadas en `package.json`. Si ves errores de `axios` añade `axios` manualmente como arriba.)

## Plantillas y variables

Las plantillas de email están en `src/helper/email-templates.js` y las de SMS en `src/helper/message-templates.js`.
Cada plantilla define:
- `subject` / `message` y `html` (para email).
- `variables` — lista de variables esperadas en el payload.
- `encrypted_fields` — campos que se consideran cifrados y serán desencriptados antes de renderizar.
- `category` y `priority` — metadatos informativos.

El motor de renderizado reemplaza placeholders tipo `{variable}` por los valores proporcionados en el body del mensaje.

## Formato del mensaje SQS esperado

La Lambda espera recibir un evento SQS con uno o varios `Records`. El `body` de cada registro debe ser un JSON con al menos las siguientes claves:

- `message_type` — Nombre de la plantilla (por ejemplo: `medical_appointment_reminder`).
- `channels` — Cadena con canales separados por guion `-`. Valores permitidos: `email`, `cellphone`, `notification`. Ejemplo: `email-cellphone`.
- Campos necesarios por la plantilla (por ejemplo `patient_name`, `date`, ...). Algunos campos pueden estar cifrados (ver `encrypted_fields` en la plantilla).
- `email` — (para canal `email`) email del paciente (puede estar cifrado y se desencripta internamente).
- `cellphone` — (para canal `cellphone`) número de teléfono (puede estar cifrado).
- `patient_email` — (para canal `notification`) email del paciente para vincular con el API.
- `ses_verified` — (opcional) si `true`, puede elegir enviar por SES o Nodemailer (el código decide aleatoriamente entre ambos, con preferencia por Nodemailer).


En producción, los campos listados en `encrypted_fields` deben estar cifrados usando el servicio de cifrado con la misma `SECRET_KEY`. El formato de cifrado usado por `src/helper/crypto.js` produce una cadena base64 URL-safe (reemplaza `+` y `/` por `-` y `_` y omite `=`), por lo que el productor del mensaje debe generar datos en ese formato.


## Empaquetado y despliegue

- Para crear el zip listo para subir a Lambda en Windows (él `package.json` ya incluye un script):

```powershell
npm run zip
```

Esto generará `send-notifications-lambda.zip` listo para subir desde la consola AWS o usar en una pipeline.

## Notas importantes y recomendaciones

- Seguridad del `SECRET_KEY`: no lo almacenes en código. Usa AWS Secrets Manager o Parameter Store con cifrado para gestionar la clave.
- Verifica los límites de los proveedores: Twilio y SES pueden tener restricciones y costos.
- `api-notifications-service.js` usa `axios`. Si ves errores de `axios` en tiempo de ejecución, instala la dependencia: `npm install axios`.

## Troubleshooting rápido

- Error al inicializar CryptoService sobre `SECRET_KEY`: revisa que la variable exista y su valor base64 decodifique a 32 bytes.
- `axios` is not defined: instala `axios`.
- Problemas con Nodemailer/Gmail: revisa que la cuenta permita conexión de aplicaciones (o usa OAuth/SMTP apropiado).
- Logs: la Lambda hace console.log y console.error extensivos; revisa CloudWatch Logs para diagnósticos en producción.

