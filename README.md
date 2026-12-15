# Fil i Clau

Web estática (`public/`) + un Worker de Cloudflare (`src/worker.js`) que crea el pago con tarjeta (Stripe), genera el sitemap y añade título/descripción/datos estructurados para Google.

## Qué se edita y dónde
- **`public/catalogo.json`**: productos, precios (`price` + `add` del tamaño), tamaños, maderas, flores, tipografías, LED (`config.led`), mínimo de días y códigos postales excluidos. El servidor usa este mismo archivo para calcular lo que se cobra.
- **Envío**: `envio.por_tamano` (clave = tamaño, p. ej. `"40x50"`, `"Ø40"`; valor en €). Hay también recogida gratuita en Sevilla.
- `public/app.js` (textos ES/VA y lógica), `public/style.css`.

## Especial Navidad (dentro de Hogar)
Para que un producto salga en la caja blanca «Especial Navidad» de la colección Hogar, ponle `"cat": "hogar"` y `"nav": 1` en `catalogo.json`. Si no hay ninguno, la caja no se muestra.

## Activar el pago con tarjeta
1. Cuenta en https://stripe.com con pagos activados. Para probar usa la clave `sk_test_...`.
2. Cloudflare → tu proyecto → Settings → Variables and Secrets → Secret `STRIPE_SECRET_KEY`. Vuelve a desplegar.
Sin esa clave, al pagar sale un aviso de que el pago no está disponible (ya no hay transferencia).

## FAQ
Las preguntas están en `public/faq.json` (ES y VA). La tabla de tarifas de la FAQ está en ese mismo archivo (`tarifas`); las que se cobran de verdad están en `catalogo.json`.

## URLs reales y SEO
La web usa direcciones como `/producto/cometa` y `/colecciones/hogar`. Los enlaces antiguos con `#` redirigen solos. `sitemap.xml` se genera solo; `robots.txt` apunta a él. Tras publicar, da de alta el sitio en Google Search Console y envía `https://www.filiclau.com/sitemap.xml`.

## Correo tras el pago (webhook)
- Stripe → Webhooks → `https://www.filiclau.com/api/webhook`, eventos `checkout.session.completed` y `checkout.session.async_payment_succeeded`.
- Secretos en Cloudflare: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`, `RESEND_API_KEY`. Opcionales: `MAIL_FROM` (dominio verificado en Resend; activa el correo al cliente) y `MAIL_TO`.

## Licencias de tipografías
Todas las tipografías de la web tienen licencia SIL OFL (uso comercial permitido, también en los cuadros): Alkalami, Sacramento, Style Script, DM Sans, Josefin Sans y Dancing Script.
Opciones de nombre: Elegante = Josefin Sans, Manuscrita = Style Script, Infantil = Sacramento, Clásica = Alkalami.

Pendiente: Josefin Sans, Dancing Script y Style Script se cargan todavía desde Google Fonts (`index.html`). Para alojarlas en la web: descárgalas de fonts.google.com (Download family), conviértelas a .woff2, ponlas en `public/fonts/` junto con su licencia OFL, añade su `@font-face` en `style.css` y borra el `<link>` a fonts.googleapis.com de `index.html`.
