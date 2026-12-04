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
slug: "english-canonical-slug"
alternateSlug: "slug-opcional-en-espanol"
description: "Resumen SEO conciso de ~140-160 caracteres con la propuesta técnica del artículo."
date: "YYYY-MM-DD"
author: "Equipo Logic Indicators"
category: "Order Flow"
tags: ["Order Flow", "Footprint", "Volume Profile", "NinjaTrader 8"]
readTime: 8
featured: false
coverImage: "/blog/nombre-de-imagen.jpg"
---
```

Notas por campo:
- **`slug`:** Debe coincidir en `es/` y `en/` para que el cambio de idioma en el navegador mantenga al usuario en el mismo artículo. `alternateSlug` es opcional en el archivo `.md` en español si quieres redirigir una URL en español hacia el `slug` canónico.
- **`category`:** Mantén categorías consistentes (en ES p. ej.: `Order Flow`, `Volume Profile`, `Profundidad & Liquidez`, `Ejecución & Riesgo`; en EN: `Order Flow`, `Volume Profile`, `Depth & Liquidity`, `Execution & Risk`).
- **`readTime`:** Opcional (si falta, `loader.js` calcula `palabras / 200`, redondeado hacia arriba), pero es buena práctica definirlo explícitamente.
- **`featured`:** Solo un artículo por idioma debería tener `featured: true` (el destacado principal en `/blog`).
- **`coverImage` e imágenes del cuerpo:** Deben existir físicamente dentro de `logic-indicators-web/public/blog/` y referenciarse con ruta absoluta desde raíz (`/blog/...`).

### 3.3 Encabezados, Tabla de Contenidos y Enlaces
- **Sin `#` (`H1`) en el Markdown:** `BlogPost.jsx` ya renderiza el `H1` con `frontmatter.title`. Usa únicamente **`##` (`H2`)** para secciones principales y **`###` (`H3`)** para subsecciones (son los únicos niveles que extrae `extractHeadings()` para `<BlogTOC />`).
- **Enlaces internos:** Usa siempre rutas relativas de la SPA (`/indicators/logic-footprint`, `/pricing`, `/resources/free-indicators`, `/docs/indicators/logic-footprint`, `/blog/<slug>`) para que `BlogPost.jsx` navegue sin recargar la página.

---

## 4. Checklist Antes de Publicar un Blog

- [ ] Se respetó el tono institucional/mentoría (estilo Axia Futures) sin relleno ni promesas financieras prohibidas.
- [ ] Estructura completa: Hook + Propósito → Contexto Macro → Mecánica/Confluencia → Matiz/Gestión de Riesgo → Pistas Clave.
- [ ] Existen las dos versiones (`es/` y `en/`) con `slug` canónico idéntico y frontmatter de una línea por clave.
- [ ] No contiene `#` (`H1`) en el cuerpo y usa `##`/`###` claros para el índice (`BlogTOC`).
- [ ] Todas las imágenes referenciadas (`/blog/...`) existen en `logic-indicators-web/public/blog/`.
- [ ] Compilación verificada con `npm run build` dentro de `logic-indicators-web`.
