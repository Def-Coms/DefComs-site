export function termMeta(term: { name: string; short: string }, id: string, description: string, locale: 'bg' | 'en' = 'bg') {
  const url = `https://defcoms.eu/${id}`;
  const isBg = locale === 'bg';
  return {
    schema: [
      {
        '@context': 'https://schema.org',
        '@type': 'DefinedTerm',
        name: term.name,
        description,
        inLanguage: isBg ? 'bg' : 'en',
        url,
        isPartOf: { '@type': 'DefinedTermSet', name: isBg ? 'Речник по киберсигурност' : 'Cybersecurity glossary', url: `https://defcoms.eu/${locale}/resources/glossary` },
      },
      {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: isBg ? 'Начало' : 'Home', item: `https://defcoms.eu/${locale}` },
          { '@type': 'ListItem', position: 2, name: isBg ? 'Речник' : 'Glossary', item: `https://defcoms.eu/${locale}/resources/glossary` },
          { '@type': 'ListItem', position: 3, name: term.short, item: url },
        ],
      },
    ],
  };
}
