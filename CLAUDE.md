# SinConta Web — Instrucciones para Claude Code

## Stack
- **Framework:** Astro 5 (genera HTML estático, perfecto para SEO)
- **Estilos:** Tailwind CSS v4 (via @tailwindcss/vite)
- **Deploy:** Vercel (free tier)
- **Dominio:** sinconta.com

## Estructura
```
src/
  layouts/Layout.astro     — Layout base con header, footer, WhatsApp, SEO meta tags
  pages/
    index.astro            — Homepage
    registro.astro         — Formulario de registro
    resico.astro           — Landing page RESICO
    blog/
      index.astro          — Índice del blog
      *.astro              — Artículos individuales
  styles/global.css        — Theme Tailwind (colores, fonts)
public/
  favicon.svg
  robots.txt
  og-image.png             — Imagen para compartir en redes (CREAR)
```

## Colores del tema (definidos en global.css)
- `navy` (#1a365d) — Color principal, confianza
- `teal` (#0d9488) — Acento, CTAs, éxito
- `surface` (#f8fafc) — Fondo alternativo
- `text-muted` (#64748b) — Texto secundario
- `warning` (#d97706) — Para la sección de regularización
- `whatsapp` (#25D366) — Botón WhatsApp

## WhatsApp
Número real: 5215586879082
Siempre usar este número, NUNCA usar placeholder.

## Cómo agregar una nueva landing page
1. Copiar `src/pages/resico.astro` como template
2. Cambiar title, description, canonical en las props de Layout
3. Adaptar el contenido (headline, beneficios, FAQ)
4. Todas las landing deben terminar con CTA a /registro y WhatsApp

## Cómo agregar un blog post
1. Crear archivo en `src/pages/blog/nombre-del-post.astro`
2. Usar Layout con title, description y canonical únicos
3. Agregar la entrada al array `posts` en `src/pages/blog/index.astro`
4. Cada post debe terminar con un CTA box hacia SinConta

## Landing pages por crear (usa resico.astro como template):
- /actividad-empresarial — Para régimen de actividad empresarial
- /plataformas-digitales — Para conductores Uber/Didi, vendedores ML/Amazon
- /freelancers — Para freelancers y consultores
- /regularizacion — Para gente con atrasos en el SAT
- /precios — Página de precios detallada
- /faq — Preguntas frecuentes

## Blog posts por crear:
- "Cómo declarar impuestos si vendes en Mercado Libre"
- "Guía para conductores Uber/Didi: impuestos en México"
- "5 errores que te hacen pagar más impuestos como freelancer"
- "¿Qué pasa si no he declarado impuestos en meses?"
- "RESICO vs Actividad Empresarial: ¿Cuál te conviene?"
- "Deducciones para personas físicas: qué puedes y qué no"
- "Cómo regularizarte con el SAT si tienes atrasos"
- "Discrepancia fiscal: qué es y cómo evitarla"

## Deploy a Vercel
1. Push el proyecto a un repo en GitHub
2. En vercel.com, importar el repo
3. Framework preset: Astro
4. Deploy automático en cada push

## Formulario de registro
El form en registro.astro envía datos a un Google Apps Script URL.
Reemplazar 'YOUR_GOOGLE_APPS_SCRIPT_URL' con la URL real del web app.
Si falla, el fallback abre WhatsApp con los datos del usuario.
