# whoami

Web personal de Jesús Jiménez Monteagudo, estudiante de ASIR con perfil en ciberseguridad. Contiene una presentación, la experiencia, la formación y el CV.

Web: https://jjimenez-sec.github.io/whoami/

## Identidad visual

<img src="adjuntos/logo.svg" width="96" alt="Logotipo >J_">

El símbolo `>J_` es un prompt de terminal escribiendo la inicial de Jesús, en referencia al comando `whoami` que da nombre al proyecto.

| Uso | Color |
|---|---|
| Fondo de la web | `#070d1a` (`ink-950`) |
| Fondo del símbolo (degradado) | `#1e3a8a` a `#0b1224` |
| Enlaces y foco | `#67e8f9` (`cyan-300`) |
| Texto | `#ffffff` títulos, `#cbd5e1` cuerpo, `#94a3b8` secundario |

Tipografía: Inter (licencia SIL OFL 1.1).

El diseño es deliberadamente sobrio: fondo plano, secciones separadas por líneas finas y la información ordenada por tipografía, sin tarjetas ni animaciones. Las transiciones se limitan a cambios de color de 150 ms.

Archivos: `adjuntos/logo.svg` (símbolo vectorial y favicon), `favicon-32.png`, `apple-touch-icon.png` (180x180, sin esquinas porque iOS aplica su propia máscara) y `og-image.jpg` (1200x630, vista previa al compartir).

## Tecnología

- HTML estático, sin dependencias en tiempo de ejecución ni CDNs externos.
- [Tailwind CSS](https://tailwindcss.com/) compilado a `css/styles.css` (solo las clases usadas, minificado). Colores y tipografía de la marca en `tailwind.config.js`.
- Tipografía Inter (variable, subconjunto latino) alojada en `fonts/`.
- Iconos SVG de [Font Awesome Free](https://fontawesome.com/) (CC BY 4.0) incrustados en la página.
- Imágenes en WebP redimensionadas a su tamaño de visualización.

## Seguridad

- `Content-Security-Policy` restrictiva: solo se cargan recursos del propio dominio (incluidas las tipografías), sin scripts ni estilos en línea.
- Enlaces externos con `rel="noopener noreferrer"`.
- Metadatos eliminados de las imágenes y del CV en PDF. Los datos personales del certificado están ocultos.

## Estructura

```
index.html          Página principal
css/input.css       Fuente de Tailwind (estilos propios incluidos)
css/styles.css      CSS compilado (no editar a mano)
js/main.js          Menú móvil y botón para copiar el correo
fonts/              Tipografías (woff2)
cv/cv.html          Fuente del CV (genera adjuntos/cv.pdf)
adjuntos/           Logotipo, iconos, imágenes y CV
```

## Desarrollo

```bash
npm install
npm run dev     # recompila el CSS al guardar
npm run build   # genera css/styles.css minificado
```

Después de cambiar clases en `index.html`, ejecuta `npm run build` y sube también `css/styles.css`.

## CV

`adjuntos/cv.pdf` se genera desde `cv/cv.html` (una página A4, una columna, apto para ATS).
Para actualizarlo: edita `cv/cv.html`, ábrelo en Chrome y usa Imprimir, Guardar como PDF
(tamaño A4, márgenes "Predeterminados", sin encabezados ni pies) y sustituye `adjuntos/cv.pdf`.
La versión pública no incluye teléfono.
