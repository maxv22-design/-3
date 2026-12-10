# Para Amanda

Sitio romántico personalizado para Amanda, creado por Maximiliano, con fecha especial **10 de diciembre de 2026**.

## Abrir el sitio

Abre `index.html` con Chrome, Edge o cualquier navegador moderno. No requiere instalación ni servidor.

## Recibir la respuesta por correo

Por privacidad, un sitio web no puede enviar correos a una dirección desconocida sin que tú configures un servicio de envío. Este proyecto ya incluye soporte para **EmailJS**:

1. Crea una cuenta gratuita en [EmailJS](https://www.emailjs.com/) y conecta tu correo.
2. Crea un Email Service y un Email Template dirigido a tu correo.
3. En la plantilla utiliza las variables `{{answer}}`, `{{responded_at}}`, `{{from_name}}` y `{{to_name}}`.
4. Abre `script.js` y, dentro de `emailConfig`, pon `enabled: true` y reemplaza `publicKey`, `serviceId` y `templateId` con los valores de EmailJS.
5. Publica la página en un hosting HTTPS (por ejemplo GitHub Pages, Netlify o Vercel) y añádelo en los dominios autorizados de EmailJS.

La clave pública de EmailJS puede estar en el navegador; no añadas contraseñas, claves privadas ni datos sensibles al código. Sin configurar EmailJS, la página funciona por completo y confirma la respuesta en pantalla, pero no enviará correo.

## Ajustes rápidos

En la parte superior de `script.js` puedes cambiar nombres, fecha, textos y parámetros del envío.
