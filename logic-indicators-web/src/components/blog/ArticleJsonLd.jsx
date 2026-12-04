// src/components/blog/ArticleJsonLd.jsx
import { Helmet } from 'react-helmet-async';
import { useLanguage } from '../../context/languageContext';
import { buildArticleJsonLd } from '../../data/blog/schema';

export const ArticleJsonLd = ({ post }) => {
  const { language } = useLanguage();
  const ld = buildArticleJsonLd(post, language);
  if (!ld) return null;

  return (
    <Helmet>
      <script type="application/ld+json">{JSON.stringify(ld)}</script>
    </Helmet>
  );
};

