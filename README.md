# whoami

Portfolio personal de **Jesús Jiménez Monteagudo**: estudiante de ASIR con perfil en ciberseguridad e inteligencia artificial, abierto a oportunidades como analista SOC junior y prácticas en ciberseguridad.

🔗 **Web:** https://jjimenez-sec.github.io/whoami/

## Identidad visual

<img src="adjuntos/logo.svg" width="96" alt="Logotipo >J_">

El símbolo `>J_` es un prompt de terminal escribiendo la inicial de Jesús, en referencia al comando `whoami` que da nombre al proyecto.

| Uso | Color |
|---|---|
| Fondo (degradado) | `#1e3a8a` → `#0b1224` |
| Acento (prompt y cursor) | `#22d3ee` |
| Texto sobre fondo oscuro | `#ffffff` |

Archivos: `adjuntos/logo.svg` (símbolo vectorial y favicon), `favicon-32.png`, `apple-touch-icon.png` (180×180, sin esquinas: iOS aplica su máscara) y `og-image.jpg` (1200×630, vista previa al compartir).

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
adjuntos/           Logotipo, iconos, imágenes y CV
```

## Desarrollo

```bash
npm install
npm run dev     # recompila el CSS al guardar
npm run build   # genera css/styles.css minificado
```

Después de cambiar clases en `index.html`, ejecuta `npm run build` y sube también `css/styles.css`.
