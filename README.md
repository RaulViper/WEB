# 2cuates.com

Sitio corporativo de 2Cuates. Astro + Sveltia CMS, alojado en Netlify.

## Editar contenido (sin código)
Entrar a https://2cuates.com/admin/ e iniciar sesión con GitHub. Cada cambio publicado se guarda en este repositorio y Netlify actualiza el sitio en 1–2 minutos.

| Qué | Dónde en el panel |
|---|---|
| Textos de Inicio, Nosotros, Industria aérea, Contacto | Páginas |
| Servicios, Casos, Insights, Unidades, Socios | Colección con su nombre |
| Correo, WhatsApp, LinkedIn, agenda | Ajustes |

Cada entrada tiene versión en español y en inglés.

## Estructura
- `src/content/<colección>/<es|en>/<slug>.md` contenido editable
- `src/data/paginas/<es|en>/*.json` textos de páginas
- `src/data/ajustes.json` datos de contacto
- `src/data/legal/` privacidad, cookies, términos
- `src/styles/global.css` colores, tipografía y componentes
- `public/` logos, favicons, imágenes subidas

## Desarrollo local
```
npm install
npm run dev
```

## Colores
Teal #22B1BE · Navy #141B2C · Papel #F6F5F1 · Teal texto #0B7A84
Tipografías: Saira (títulos), Inter (texto), EB Garamond Italic (acentos).
