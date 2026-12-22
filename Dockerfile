# ---------- 1. Compilar el sitio estático ----------
FROM docker.io/library/node:24-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .
ARG SITE_URL=https://avyra.cuenta.dpdns.org
ENV SITE_URL=$SITE_URL
RUN npm run build

# ---------- 2. Servir con nginx ----------
FROM docker.io/library/nginx:1.29-alpine AS runtime

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
	CMD wget -q --spider http://127.0.0.1/ || exit 1
