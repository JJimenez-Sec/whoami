# whoami

Portfolio personal de **Jesús Jiménez Monteagudo**: estudiante de ASIR con perfil en ciberseguridad e inteligencia artificial, abierto a oportunidades como analista SOC junior y prácticas en ciberseguridad.

🔗 **Web:** https://jjimenez-sec.github.io/whoami/

## Tecnología

- HTML estático, sin dependencias en tiempo de ejecución ni CDNs externos.
- [Tailwind CSS](https://tailwindcss.com/) compilado a `css/styles.css` (solo las clases usadas, minificado).
- Iconos SVG de [Font Awesome Free](https://fontawesome.com/) (CC BY 4.0) incrustados en la página.
- Imágenes en WebP redimensionadas a su tamaño de visualización.

## Seguridad

- `Content-Security-Policy` restrictiva: solo se cargan recursos del propio dominio, sin scripts ni estilos en línea.
- Enlaces externos con `rel="noopener noreferrer"`.
- Metadatos eliminados de las imágenes y del CV en PDF; datos personales del certificado ocultados.

## Estructura

```
index.html          Página principal
css/input.css       Fuente de Tailwind (estilos propios incluidos)
css/styles.css      CSS compilado (no editar a mano)
js/main.js          Menú móvil
adjuntos/           Imágenes, iconos y CV
```

## Desarrollo

```bash
npm install
npm run dev     # recompila el CSS al guardar
npm run build   # genera css/styles.css minificado
```

Después de cambiar clases en `index.html`, ejecuta `npm run build` y sube también `css/styles.css`.
