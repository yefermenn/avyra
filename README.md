# Avyra · sitio web

Sitio estático en Astro: inicio, portafolio y detalle de cada proyecto.
Dominio: https://avyra.cuenta.dpdns.org

## Desarrollo

```sh
npm install
npx astro dev --background   # servidor local (astro dev stop / status / logs)
npm run build                # genera dist/
npx astro check              # revisa tipos
```

## Contenido

- **Datos de contacto:** `src/config/site.ts` (WhatsApp, correo, Instagram y el mensaje inicial de WhatsApp).
- **Agregar un proyecto:** crea `src/content/proyectos/mi-proyecto.md` (se publica en `/proyectos/mi-proyecto`).
  Copia `hilobloom-co.md` como plantilla; las imágenes van en `src/content/proyectos/mi-proyecto/`.
  Con `featured: true` aparece en el inicio. Las capturas verticales llevan `tall: true`.
- **Marca:** logos en `src/assets/brand/` (copias sin modificar de `brandboard/`), colores y tipografía en `src/styles/global.css`.

## Despliegue (Coolify + Nginx Proxy Manager + Cloudflare)

Coolify solo compila y levanta el contenedor (sin su proxy ni su SSL). El sitio se sirve con nginx en el
puerto 80, sin publicar puertos; Nginx Proxy Manager (NPM) lo alcanza por la red Docker externa `npm-red`.

1. **Red:** `npm-red` debe existir en el servidor de despliegue y NPM debe estar conectado a ella
   (`docker network inspect npm-red`).
2. **Coolify:** crea la aplicación desde el repositorio con *Build Pack* **Docker Compose** y
   *Docker Compose Location* `/docker-compose.yml`. Deja el campo de dominio vacío.
3. **Nginx Proxy Manager:** *Proxy Hosts → Add Proxy Host*
   - Domain: `avyra.cuenta.dpdns.org`
   - Scheme `http`, Forward Hostname `avyra`, Forward Port `80`
   - SSL: certificado de Let's Encrypt (reto DNS con la API de Cloudflare si el registro está proxied),
     *Force SSL* y *HTTP/2* activados.
4. **Cloudflare:** registro `A` (o `CNAME`) `avyra` apuntando al servidor. Con el proxy (nube naranja)
   activo, usa SSL/TLS en modo **Full (strict)**.

`avyra` es un alias de red: Coolify renombra el contenedor a `avyra-<uuid>`, pero el alias no cambia.

Para actualizar el sitio: *Redeploy* en Coolify. Sin Coolify: `docker compose up -d --build`.
