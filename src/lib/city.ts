export interface City {
  name: string;
  region: string;
  lead: string;
  risks: { title: string; text: string }[];
  others: string[];
  loc?: string;
}

export type Locale = 'bg' | 'en';

// "в София", "във Варна" / "in Sofia", "in Varna"
export const inCity = (c: City, locale: Locale = 'bg') =>
  c.loc ?? (locale === 'en' ? `in ${c.name}` : `${/^[вф]/i.test(c.name) ? 'във' : 'в'} ${c.name}`);

export const cityCardText = (c: City, locale: Locale = 'bg') =>
  locale === 'en'
    ? `${c.region}. Cybersecurity, SOC/NOC, NIS2 and DORA for businesses ${inCity(c, locale)}.`
    : `${c.region}. Киберсигурност, SOC/NOC, NIS2 и DORA за фирми ${inCity(c)}.`;

const ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

export function faq(c: City, locale: Locale = 'bg') {
  if (locale === 'en') {
    const w = inCity(c, locale);
    return [
      [`Does DefComs provide services ${w}?`, `Yes. SOC and NOC services are delivered remotely 24/7 for organizations ${w} and across Bulgaria, and on-site work is available by prior request.`],
      [`Does a business ${w} have to comply with NIS2?`, 'It depends on the sector and the size of the organization, not on the city. Medium and large entities in over 18 sectors (energy, transport, healthcare, ICT services, manufacturing, food, etc.) are in scope. Our self-assessment shows where you stand.'],
      [`How quickly do you respond to an incident ${w}?`, 'Our duty analysts monitor the environment continuously. Once an incident is confirmed, we start containment and analysis immediately after notification; exact timeframes are agreed in the SLA.'],
    ];
  }
  const w = inCity(c);
  return [
    [`Предлага ли DefComs услуги ${w}?`, `Да. SOC и NOC услугите се предоставят дистанционно 24/7 за организации ${w} и в цяла България, а на място работим по предварителна заявка.`],
    [`Задължен ли е бизнесът ${w} да спазва NIS2?`, 'Зависи от сектора и размера на организацията, а не от града. Средни и големи субекти в над 18 сектора (енергетика, транспорт, здравеопазване, ИКТ услуги, производство, храни и др.) са в обхвата. Самооценката ни показва къде сте.'],
    [`Колко бързо реагирате при инцидент ${w}?`, 'Дежурните ни анализатори следят средата непрекъснато. При потвърден инцидент започваме изолиране и анализ веднага след уведомяване; конкретните срокове се договарят в SLA.'],
  ];
}

// Head data derived from the city record: title, description, meta and JSON-LD
export function cityMeta(c: City, id: string, locale: Locale = 'bg') {
  const w = inCity(c, locale);
  const url = `https://defcoms.eu/${id}`;
  const isBg = locale === 'bg';
  const title = isBg
    ? `Киберсигурност ${w} | SOC, NOC, NIS2 и DORA | DefComs`
    : `Cybersecurity ${w} | SOC, NOC, NIS2 & DORA | DefComs`;
  const ogTitle = isBg
    ? `Киберсигурност ${w} | SOC, NOC, NIS2 и DORA за бизнеса | DefComs`
    : `Cybersecurity ${w} | SOC, NOC, NIS2 & DORA for business | DefComs`;
  const description = isBg
    ? `Киберсигурност за фирми ${w}: SOC мониторинг 24/7, NOC, тестове за проникване, NIS2/DORA съответствие и обучения. Дистанционно и на място по заявка.`
    : `Cybersecurity for businesses ${w}: 24/7 SOC monitoring, NOC, penetration testing, NIS2/DORA compliance and training. Remote and on-site by request.`;
  return {
    title, ogTitle, description, robots: ROBOTS, bodyClass: 'service-landing',
    meta: { author: 'DefComs', 'geo.region': 'BG', 'geo.placename': c.name, 'theme-color': '#050811', 'color-scheme': 'dark' },
    schema: [{
      '@context': 'https://schema.org',
      '@graph': [
        { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: ogTitle, description, inLanguage: isBg ? 'bg-BG' : 'en', isPartOf: { '@id': 'https://defcoms.eu/#website' }, about: { '@id': 'https://defcoms.eu/#organization' } },
        { '@type': 'Service', '@id': `${url}#service`, name: isBg ? `Услуги по киберсигурност ${w}` : `Cybersecurity services ${w}`, serviceType: 'Cybersecurity services', provider: { '@id': 'https://defcoms.eu/#organization' }, areaServed: { '@type': 'City', name: c.name, containedInPlace: { '@type': 'Country', name: 'Bulgaria' } }, availableChannel: { '@type': 'ServiceChannel', serviceUrl: url } },
        { '@type': 'BreadcrumbList', itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'DefComs', item: 'https://defcoms.eu/' },
          { '@type': 'ListItem', position: 2, name: isBg ? 'Покритие в България' : 'Bulgaria coverage', item: isBg ? 'https://defcoms.eu/bulgaria' : 'https://defcoms.eu/en/bulgaria' },
          { '@type': 'ListItem', position: 3, name: c.name, item: url },
        ] },
        { '@type': 'FAQPage', mainEntity: faq(c, locale).map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      ],
    }],
  };
}
