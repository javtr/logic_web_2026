# Directrices Editoriales y Técnicas para Artículos del Blog

> **Regla obligatoria:** Este archivo debe leerse completo antes de redactar, traducir o editar cualquier artículo en `logic-indicators-web/src/content/blog/{es,en}/`.

---

## 1. Referencia Editorial: Análisis de `axiafutures.com/blog/`

El estándar de comunicación para el blog de **Logic Indicators** toma como referencia directa el estilo de **Axia Futures** (`https://axiafutures.com/blog/`), adaptado a nuestra suite de software de análisis técnico para **NinjaTrader® 8**.

### 1.1 Tono y Voz
- **Autoridad de escritorio institucional (*Prop Desk*):** Escribe como un trader experimentado o mentor hablando de tú a tú con otro trader serio. Evita el tono de marketing vacío, exageraciones, emoticonos excesivos o lenguaje de "vendedor de cursos".
- **Mentoría directa y colaborativa:** Usa primera persona del plural inclusiva para guiar el razonamiento (*"Analicemos qué ocurrió..."*, *"Veamos cómo combinar..."* / *"Let's break down..."*, *"In this article, we will explore..."*), combinada con preguntas retóricas cortas que inviten a cuestionar lo evidente (*"¿Por qué falla el rompimiento aquí?"*, *"What if the breakout fails?"*).
- **Realismo y objetividad mecánica:** Desarma mitos del trading minorista con datos y lógica de mercado (por ejemplo: *"incluso operadores institucionales consistentes trabajan alrededor de un 50 % de acierto, optimizando contexto y tamaño cuando las probabilidades se inclinan a su favor"*; *"una figura visual por sí sola NO es un setup"*). El mercado se explica como un proceso mecánico de subasta (**balance, desbalance, aceptación, rechazo y liquidez atrapada**), nunca desde la emoción o las promesas fáciles.

### 1.2 Arquitectura de un Artículo (Estructura Tipo Axia)
Cada post educativo/estratégico debe seguir un flujo lógico de **macro a micro**:

1. **Hook e Introducción con Objetivo Explícito (2–4 párrafos cortos):**
   - Abre con una situación real de sesión, una fricción técnica o una pregunta incómoda sobre un error habitual.
   - Declara explícitamente **qué** se analizará, **por qué** importa para la toma de decisiones y **qué herramientas** entran en juego (*"El objetivo de esta guía es explicar POR QUÉ y CUÁNDO usar X y cómo combinarlo con Y..."*).
2. **El Contexto Macro ("The Big Picture") antes del Gatillo:**
   - Nunca analices una vela o un cluster aislado sin contexto previo.
   - Sitúa primero el escenario en marcos mayores o estructura de perfil (**Volume Profile / Market Profile**: *Value Area High/Low*, *VPOC*, *HVN/LVN*, máximos/mínimos de sesión previa, balance vs. tendencia).
3. **Mecánica y Confluencia de Herramientas (*The Why & When*):**
   - Explica **la función exacta** de cada herramienta y lo que **NO** puede decirte por sí sola (ej. el DOM muestra intención inmediata; el Heatmap/`Depth Live` revela cómo descansó y evolucionó esa liquidez en el tiempo; el `Footprint` confirma qué volumen se ejecutó realmente Bid × Ask; `Big Trades` resalta bloques agresivos relevantes).
   - Incluye listas estructuradas o tablas comparativas (*Herramienta | Qué aporta | Señal de confirmación*) cuando se combinen 2 o más indicadores.
4. **Regla con Matiz ("Lección / Pero") y Gestión del Escenario:**
   - Evita afirmaciones rígidas. Añade explícitamente el matiz o caso de invalidación al estilo *"Lección / Pero..."* (*Lesson / But*): qué ocurre si el flujo opuesto responde, cómo detectar una subasta fallida o falso rompimiento (*lack of follow-through*), y cómo proteger el riesgo cuando la tesis no se confirma.
5. **Resumen Accionable ("Pistas Clave" / Checklist):**
   - Cierra el desarrollo técnico con 3 a 5 reglas o pistas concretas que el lector pueda verificar en su gráfico durante la sesión.
6. **Cierre Sobrio + Puente al Ecosistema Logic:**
   - Despedida profesional breve (ej. invitando a probar la lectura en gráfico simulado/observación de sesión) y enlace natural hacia el indicador relacionado, documentación técnica o planes (el componente `<BlogCTA />` ya añade el bloque final de conversión debajo del artículo).

### 1.3 Ritmo, Legibilidad y Estilo Visual
- **Párrafos breves (1 a 4 líneas):** Evita bloques densos de texto. Alterna explicaciones cortas con líneas de una sola frase para dar énfasis y ritmo.
- **Sin relleno (*"Cut the fat"*):** Si un indicador, parámetro o párrafo no ayuda al lector a entender mejor la subasta o mejorar su proceso de análisis, elimínalo.
- **Negritas con criterio:** Úsalas únicamente para resaltar términos técnicos clave o ideas centrales (máximo 1–2 frases cortas por sección).
- **Apoyo visual obligatorio:** Referencia capturas reales ubicadas en `/blog/...` (`logic-indicators-web/public/blog/`) o diagramas ASCII simples para explicar interacciones Bid/Ask y flujo de órdenes.
- **Idioma y registro:** Español neutro técnico (tuteo respetuoso profesional) e inglés natural de mesa de trading (*Institutional / Prop style*, sin traducciones literales robóticas).

---

## 2. Identidad Logic Indicators & Cumplimiento Legal (MoR / CFTC)

Todos los artículos representan a **Logic Indicators** (desarrollador de software de análisis técnico y visualización de datos de escritorio para **NinjaTrader® 8**):

- **Productos oficiales que puedes referenciar con precisión:**
  `Logic Footprint`, `Logic Profile`, `Logic Composite`, `Logic Big Trades`, `Logic Analytics`, `Logic Algorithms`, `Logic Footer`, `Logic Depth Live`, `Logic Depth Chart`.
- **Lenguaje permitido:** Hablar con total naturalidad de trading de futuros CME, análisis de Order Flow, Volume Profile, ventajas analíticas/microestructurales, gestión de riesgo, psicología de ejecución y casos educativos en gráficos.
- **Línea roja de Compliance (MoR — Dodo Payments / FastSpring / Paddle & CFTC):**
  - ❌ **PROHIBIDO** prometer ganancias garantizadas (*"gana $X diarios"*, *"rentabilidad asegurada"*, *"sin riesgo"*, *"win-rate del 90 % garantizado"*).
  - ❌ **PROHIBIDO** presentar los indicadores como *"señales automáticas de compra/venta"*, *"bots de trading automático sin intervención"* o *"garantía para pasar cuentas de fondeo"*.
  - ✅ **OBLIGATORIO:** Enmarcar siempre el contenido como análisis técnico, lectura objetiva de datos, proceso de ejecución, educación y herramientas de visualización de software para NinjaTrader® 8.

---

## 3. Reglas Técnicas del Sistema de Blog (Obligatorias)

El cargador de artículos vive en `src/data/blog/loader.js` y `src/data/blog/frontmatter.js`. Respeta estas reglas técnicas para evitar errores de compilación o rutas rotas:

### 3.1 Ubicación y Paridad Bilingüe
Cada artículo oficial debe crearse en **ambos idiomas** usando el **mismo nombre de archivo** (correspondiente al `slug` en inglés):
- `logic-indicators-web/src/content/blog/en/<english-slug>.md`
- `logic-indicators-web/src/content/blog/es/<english-slug>.md`

> ⚠️ No guardes borradores ni documentos guía dentro de `src/content/blog/<carpeta>/`, porque Vite (`import.meta.glob('/src/content/blog/**/*.md', { eager: true })`) los empaqueta automáticamente en el bundle público.

### 3.2 Frontmatter Soportado
El parser propio (`src/data/blog/frontmatter.js`) lee **una clave por línea** (no soporta YAML multilínea ni listas con guiones `-`). Usa exactamente este formato:

```yaml
---
title: "Título Claro Orientado a Búsqueda y Valor"
seoTitle: "Título Corto Optimizado para Google CTR (opcional, 50-60 chars)"
slug: "english-canonical-slug"
alternateSlug: "slug-opcional-en-espanol"
description: "Resumen SEO conciso de ~140-160 caracteres con la propuesta técnica del artículo."
date: "YYYY-MM-DD"
updatedAt: "YYYY-MM-DD"
author: "Equipo Logic Indicators"
category: "Order Flow"
tags: ["Order Flow", "Footprint", "Volume Profile", "NinjaTrader 8"]
readTime: 8
draft: true
featured: false
coverImage: "/blog/nombre-de-imagen.jpg"
---
```

Notas por campo:
- **`draft` (workflow de revisión en `/blog-preview`):** Todo artículo nuevo nace con `draft: true`. Mientras tenga `draft: true`, **NO** se muestra en `/blog`, **NO** entra en `sitemap.xml` ni se pre-renderiza en `dist/blog/`, y **únicamente** aparece en la ruta privada no indexada `/blog-preview` y `/blog-preview/<slug>` (`noindex, nofollow`). Cuando el equipo apruebe el artículo, cambia `draft: true` a `draft: false` (o elimina la línea) para publicarlo oficialmente en `/blog`.
- **`seoTitle` (opcional):** Permite optimizar el `<title>` de Google y JSON-LD (`50–60` caracteres) sin modificar el `H1` (`title`) que lee el usuario dentro del artículo.
- **`slug`:** Debe coincidir en `es/` y `en/` para que el cambio de idioma en el navegador mantenga al usuario en el mismo artículo. `alternateSlug` es opcional en el archivo `.md` en español si quieres redirigir una URL en español hacia el `slug` canónico.
- **`updatedAt` (opcional):** Si actualizas un artículo más adelante, indícalo aquí para refrescar `dateModified` en Schema.org y `lastmod` en `sitemap.xml`.
- **`category`:** Mantén categorías consistentes (en ES p. ej.: `Order Flow`, `Volume Profile`, `Profundidad & Liquidez`, `Ejecución & Riesgo`; en EN: `Order Flow`, `Volume Profile`, `Depth & Liquidity`, `Execution & Risk`).
- **`readTime`:** Opcional (si falta, `loader.js` calcula `palabras / 200`, redondeado hacia arriba), pero es buena práctica definirlo explícitamente.
- **`featured`:** Solo un artículo por idioma debería tener `featured: true` (el destacado principal en `/blog`).
- **`coverImage` e imágenes del cuerpo:** Deben existir físicamente dentro de `logic-indicators-web/public/blog/` y referenciarse con ruta absoluta desde raíz (`/blog/...`).

### 3.3 Encabezados, Tabla de Contenidos y Enlaces
- **Sin `#` (`H1`) en el Markdown:** `BlogPost.jsx` ya renderiza el `H1` con `frontmatter.title`. Usa únicamente **`##` (`H2`)** para secciones principales y **`###` (`H3`)** para subsecciones (son los únicos niveles que extrae `extractHeadings()` para `<BlogTOC />`).
- **Enlaces internos:** Usa siempre rutas relativas de la SPA (`/indicators/logic-footprint`, `/pricing`, `/resources/free-indicators`, `/docs/indicators/logic-footprint`, `/blog/<slug>`) para que `BlogPost.jsx` navegue sin recargar la página.

---

## 4. Estrategia SEO de Alto Impacto (Sin Dañar el Contenido)

> **Principio rector:** El artículo se escribe **100 % para el trader humano** (respetando el tono y flujo de la Sección 1). Prohibido repetir palabras clave de forma artificial (*keyword stuffing*), inflar párrafos con texto de relleno o meter secciones forzadas "para Google". Todo el empuje SEO se concentra en la **elección inteligente del tema**, el **empaquetado de clics (CTR)** y las **herramientas técnicas invisibles**.

### 4.1 Selección Inteligente de Tema (*Search Intent* del Nicho)
Antes de redactar, elige temas que respondan dudas reales con intención de búsqueda en nuestro triple nicho (**Futuros + NinjaTrader 8 + Order Flow**):
- **Consultas de problema / dolor:** ej. por qué fallan los rompimientos, lag en indicadores de profundidad, cómo detectar liquidez falsa (*spoofing*).
- **Consultas comparativas / alternativas:** ej. alternativas nativas a herramientas costosas dentro de NinjaTrader 8, DOM vs. Heatmap vs. Footprint.
- **Consultas educativas de mecánica:** ej. lectura de Delta, Value Area, POC, subastas fallidas en ES / NQ.
- **Arquitectura *Topic Cluster*:** Cada artículo apunta de forma natural hacia una ficha de producto (`/indicators/...`), su documentación (`/docs/indicators/...`) y a 1–2 artículos complementarios del blog, construyendo autoridad temática sin forzar la redacción.

### 4.2 Palancas SEO de Alto CTR (Solo en Metadatos, Cero Ruido en el Texto)
Google y redes deciden si muestran tu enlace y si el usuario hace clic según elementos que **no alteran el cuerpo del artículo**:
- **URL / `slug` limpio en inglés:** Corto, descriptivo y sin palabras vacías (`order-flow-absorption-ninjatrader-8`, nunca `como-hacer-para-ver-paso-a-paso`).
- **Título (`title`) pensado para el clic (`50–62` caracteres ideal):** Combina claridad técnica con gancho real de búsqueda (mencionando `NinjaTrader 8`, `Order Flow`, `Footprint` o el problema exacto cuando aplique), manteniendo un `H1` elegante.
- **Meta `description` persuasiva (`145–158` caracteres):** Es el "anuncio gratuito" bajo el título en Google. Resume el beneficio técnico específico del análisis para maximizar el CTR.
- **Portada (`coverImage`) optimizada para Open Graph / Discover:** Formato `16:9` (ej. `1200×630` o `1280×720`) nítida y con alto contraste en `/blog/...`; mejora los clics en X, Discord, WhatsApp y Google Discover.

### 4.3 Herramientas Técnicas SEO (100 % Invisibles para el Lector)
Estas palancas potencian el posicionamiento sin tocar ni una sola línea de prosa:
1. **Sitemap XML bilingüe (`public/sitemap.xml`):**
   - Toda nueva URL `/blog/<slug>` y la portada `/blog` deben quedar registradas en `sitemap.xml` con `<xhtml:link rel="alternate" hreflang="en" ...>`, `?lang=es` y `x-default`, más `lastmod` actualizado.
   - *(Mejora técnica recomendada en el repo: automatizar la actualización de `sitemap.xml` en build time desde `src/content/blog/**/*.md` para no olvidar ningún artículo).*
2. **Datos Estructurados Schema.org (`ArticleJsonLd.jsx` + `BreadcrumbJsonLd.jsx`):**
   - Los buscadores e IAs leen el JSON-LD (`BlogPosting`) en el `<head>` para entender el tema y autoría sin verlo en pantalla.
   - Enriquecer `ArticleJsonLd.jsx` con `inLanguage`, `keywords` (desde `frontmatter.tags`), `articleSection` (desde `category`), `wordCount` y entidades `about` (*Futures Trading*, *Order Flow*, *NinjaTrader 8*), asegurando un `publisher.logo` en formato PNG/JPG válido dentro de `public/` (no SVG).
3. **Meta etiquetas `<head>` (`SEO.jsx`):**
   - `canonical` y `hreflang` bilingüe automáticos (`en` base vs `?lang=es`).
   - En artículos, añadir soporte para `article:published_time`, `og:image:alt` y un `seoTitle` opcional en frontmatter por si alguna vez conviene diferenciar el `<title>` de Google del `H1` editorial.
4. **Google Imágenes (Nombres de archivo y `alt`):**
   - Guarda las capturas en `public/blog/` con nombres descriptivos con guiones (ej. `footprint-imbalance-nq-ninjatrader-8.png`, no `captura1.png`) y escribe atributos `alt` técnicos y precisos (`![Desbalance en Footprint sobre futuros NQ en NinjaTrader 8](/blog/...)`).
5. **Pre-renderizado HTML estático (SPA → HTML rastreable):**
   - Al ser una SPA React (`vite build` en Render), Google ejecuta JS pero otros rastreadores rápidos (Bing, ChatGPT Search, Perplexity, previews sociales) leen primero el HTML inicial. Pre-renderizar las rutas `/blog` y `/blog/<slug>` en build (o mediante edge prerendering) acelera la indexación sin cambiar el contenido.

### 4.4 Herramientas Externas Gratuitas (Fuera del Código)
- **Google Search Console:** Enviar el `sitemap.xml`, solicitar indexación inmediata al publicar un post y detectar qué búsquedas reales ya generan impresiones pero bajo CTR (para afinar solo `title`/`description`).
- **Google Rich Results Test & Schema Validator:** Verificar que `BlogPosting` y `BreadcrumbList` validen sin advertencias.
- **Bing Webmaster Tools:** Indexación directa en Bing, DuckDuckGo y motores de búsqueda conversacionales.
- **Ahrefs Webmaster Tools / Google Trends:** Detectar oportunidades *long-tail* de futuros y NinjaTrader 8 con baja competencia antes de planear nuevos artículos.

---

## 5. Checklist Antes de Publicar un Blog

- [ ] Se respetó el tono institucional/mentoría (estilo Axia Futures) sin relleno ni promesas financieras prohibidas.
- [ ] Estructura completa: Hook + Propósito → Contexto Macro → Mecánica/Confluencia → Matiz/Gestión de Riesgo → Pistas Clave.
- [ ] Existen las dos versiones (`es/` y `en/`) con `slug` canónico idéntico y frontmatter de una línea por clave.
- [ ] Frontmatter SEO optimizado (`title`, `description` ~145–158 caracteres, `tags` precisos y `slug` corto en inglés) sin forzar repeticiones en el texto.
- [ ] No contiene `#` (`H1`) en el cuerpo y usa `##`/`###` claros para el índice (`BlogTOC`).
- [ ] Todas las imágenes referenciadas (`/blog/...`) existen en `logic-indicators-web/public/blog/`, tienen nombre descriptivo y `alt` claro.
- [ ] Para revisión previa, incluir `draft: true` en ambos `.md`, desplegar y validar en `/blog-preview` (verificando que no aparece en `/blog` ni en `sitemap.xml`).
- [ ] Al aprobarse para publicación oficial, cambiar a `draft: false` (o eliminar `draft`), verificar `sitemap.xml` y validar `npm run build` dentro de `logic-indicators-web`.
