// src/components/Indicators/IndicatorDetail.jsx
// Página de detalle de un indicador.
//
// Estructura de la página (de arriba a abajo):
//   1. Título (h1) + Subtítulo (h2)
//   2. Imagen de cabecera
//   3. Bloques intercalados:  Párrafo 1 → Imagen → Párrafo 2 → Imagen → Párrafo 3 → Imagen → Párrafo 4
//   4. Botón "Volver a Indicadores"
//
// Contrato:
//   - paragraphs    : string[]  — array de 4 párrafos (uno por bloque)
//   - contentImages : string[]  — array de 3 srcs de imagen (sin el prefijo [0]); si está vacío o tiene
//                                  null, el slot de imagen se omite (no se renderiza <img> roto)
//   - content       : string    — LEGACY: párrafo único (longDescription). Se usa como fallback
//                                  cuando `paragraphs` está vacío o no es array. Mantener para
//                                  compat con IndicatorPage mientras se migra la data.
//   - title         : string    — usado en alt de imágenes y como h1
//   - subtitle      : string    — usado como h2 (tagline)
//   - image         : string    — src de la imagen de cabecera
import { Fragment } from 'react';
import { Button } from '../Button';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../context/languageContext';
import { ZoomableImage } from '../ImageLightbox';
import { Info, ShoppingCart, ArrowLeft, ArrowRight, Newspaper } from 'lucide-react';
import imgSample from '../../assets/indicators/sample_image.png';

export const IndicatorDetail = ({
  title,
  subtitle,
  requirement = null,
  image,
  contentImages = [],
  paragraphs = [],
  content = '',
  buyUrl = '/pricing',
  relatedBlogPosts = [],
}) => {
  const { t, language } = useLanguage();

  const hasParagraphs = Array.isArray(paragraphs) && paragraphs.length > 0;

  return (
    <section className="max-w-3xl mx-auto px-4 md:px-6 py-8 md:py-12 text-text-main">
      {/* 1. Título + subtítulo */}
      <h1 className="text-3xl md:text-4xl font-bold mb-3 md:mb-4">{title}</h1>
      <h2 className="text-xl md:text-2xl text-accent-primary mb-3 md:mb-4">{subtitle}</h2>

      {/* Requisito de datos (ej. Nivel 2 en Depth Live y Depth Chart) */}
      {requirement && (
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/25 text-purple-300 text-xs sm:text-sm font-medium mb-6">
          <Info size={16} className="text-purple-400 shrink-0" />
          <span>{requirement}</span>
        </div>
      )}

      {/* 2. Imagen de cabecera */}
      <ZoomableImage
        src={image || imgSample}
        alt={title}
        className="w-full h-48 sm:h-60 md:h-72 object-cover rounded-lg mb-8 md:mb-12"
      />

      {/* 3. Bloques intercalados (P → IMG → P → IMG → P → IMG → P)
              o fallback al párrafo único legacy si no hay paragraphs. */}
      {hasParagraphs ? (
        paragraphs.map((paragraph, i) => (
          <Fragment key={i}>
            {i > 0 && contentImages[i - 1] && (
              <ZoomableImage
                src={contentImages[i - 1]}
                alt={`${title} - detalle ${i}`}
                className="w-full h-auto rounded-xl my-6 md:my-8"
              />
            )}
            <p className="text-base sm:text-lg leading-relaxed mb-6 md:mb-8">{paragraph}</p>
          </Fragment>
        ))
      ) : (
        <p className="text-base sm:text-lg leading-relaxed">{content}</p>
      )}

      {/* 3.5 Guías prácticas relacionadas en el Blog (solo si existen coincidencias) */}
      {relatedBlogPosts.length > 0 && (
        <div className="mt-10 rounded-2xl border border-white/10 bg-dark-800/50 p-5 md:p-6">
          <div className="flex items-center justify-between gap-3 mb-4">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-accent-primary">
              <Newspaper size={14} />
              <span>
                {language === 'es'
                  ? 'Guías prácticas en nuestro Blog'
                  : 'Practical Guides on Our Blog'}
              </span>
            </div>
            <Link
              to="/blog"
              className="text-xs font-semibold text-text-muted hover:text-accent-primary transition-colors"
            >
              {language === 'es' ? 'Ver blog →' : 'View blog →'}
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {relatedBlogPosts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group flex flex-col justify-between gap-2 rounded-xl border border-white/5 bg-dark-900/60 p-4 hover:border-accent-primary/40 transition-colors"
              >
                <span className="text-sm font-semibold text-text-main group-hover:text-accent-primary transition-colors line-clamp-2">
                  {post.frontmatter.title}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-text-muted group-hover:text-accent-primary transition-colors">
                  <span>{language === 'es' ? 'Leer guía' : 'Read guide'}</span>
                  <ArrowRight size={13} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      )}

      {/* 4. Botones de acción: Comprar y Volver a Indicadores */}
      <div className="mt-8 md:mt-12 pt-6 border-t border-dark-750 flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
        <Link to={buyUrl} className="inline-block">
          <Button variant="primary" className="w-full sm:w-auto text-base sm:text-lg px-8 py-3 shadow-lg shadow-accent-primary/20 flex items-center justify-center gap-2">
            <ShoppingCart size={20} />
            <span>{t('indicatorPage.buy')}</span>
          </Button>
        </Link>
        <Link to="/indicators" className="inline-block">
          <Button variant="outline" className="w-full sm:w-auto text-base sm:text-lg px-8 py-3 flex items-center justify-center gap-2">
            <ArrowLeft size={20} />
            <span>{t('indicatorPage.back')}</span>
          </Button>
        </Link>
      </div>
    </section>
  );
};
