# Fil i Clau

Web estática (carpeta `public`) + un pequeño worker (`src/worker.js`) que crea el pago con tarjeta en Stripe.

## Activar el pago con tarjeta
1. Crea una cuenta en https://stripe.com y activa los pagos (datos de tu actividad y cuenta bancaria).
2. En Stripe: Developers → API keys → copia la **Secret key** (`sk_live_...`; para probar, `sk_test_...`).
3. En Cloudflare: tu proyecto → Settings → Variables and Secrets → Add → tipo **Secret**, nombre `STRIPE_SECRET_KEY`, pega la clave. Guarda y vuelve a desplegar.

Mientras no esté configurado, la web sigue funcionando: el pedido llega por correo y se muestran los datos de transferencia.
