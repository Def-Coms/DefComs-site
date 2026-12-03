export type ResourceCard = {
  title: string;
  description: string;
  href: string;
  buttonText: string;
};

export type ResourceList = {
  id: string;
  title: string;
  description: string;
  breadcrumb: string;
  cards: ResourceCard[];
};

export const resources: Record<string, ResourceList> = {
  guides: {
    id: 'guides',
    title: 'Практически Ръководства за Киберсигурност',
    description: 'Детайлни технически указания и практически стъпки за защита на мрежи, облачни среди и регулаторно съответствие.',
    breadcrumb: 'Ръководства',
    cards: [
      {
        title: 'Ръководство за NIS2 Подготовка',
        description: 'Стъпка-по-стъпка план за техническа и организационна готовност по Член 21 от директивата NIS2.',
        href: '/blog/nis2-requirements',
        buttonText: 'Прочетете ръководството →',
      },
      {
        title: 'Как Работи SOC Мониторингът?',
        description: 'От прихващане на сигнали и триаж до координирана реакция при инцидент с EDR и SIEM.',
        href: '/blog/how-soc-monitoring-works',
        buttonText: 'Прочетете ръководството →',
      },
      {
        title: 'Внедряване на Zero Trust Архитектура',
        description: 'Поетапен план за интеграция на Zero Trust принципи според NIST SP 800-207 в корпоративна среда.',
        href: '/blog/zero-trust-implementation',
        buttonText: 'Прочетете ръководството →',
      },
    ],
  },
  whitepapers: {
    id: 'whitepapers',
    title: 'Стратегически Whitepapers & Анализи',
    description: 'Задълбочени технически и регулаторни анализи за ръководители на сигурността (CISO), ИТ директори и мениджъри.',
    breadcrumb: 'Whitepapers',
    cards: [
      {
        title: 'Внедряване на Zero Trust в Български Предприятия',
        description: 'Практическо ръководство за преход от периметрова защита към архитекура Zero Trust според NIST SP 800-207.',
        href: '/blog/zero-trust-architecture',
        buttonText: 'Прочетете анализа →',
      },
      {
        title: 'DORA и Устойчивост на ИКТ Доставчиците',
        description: 'Подробен одит на изискванията за управление на трети страни и тестове за проникване (TLPT) за финансовия сектор.',
        href: '/blog/dora-penetration-testing',
        buttonText: 'Прочетете анализа →',
      },
    ],
  },
  reports: {
    id: 'reports',
    title: 'Доклади и Проучвания за Киберсигурност',
    description: 'Официални годишни анализи, изследвания на заплахите и проучвания за нивата на подготвеност на българските компании.',
    breadcrumb: 'Доклади & Проучвания',
    cards: [
      {
        title: 'Състояние на Киберсигурността в Българския Бизнес 2026',
        description: 'Подробен доклад за готовността за NIS2/DORA, честата употреба на EDR и предизвикателствата пред SOC екипите в България.',
        href: '/resources/reports/state-of-cybersecurity-bulgaria-2026',
        buttonText: 'Разгледайте пълния доклад →',
      },
    ],
  },
};

export const resourcesEn: Record<string, ResourceList> = {
  guides: {
    id: 'guides',
    title: 'Practical Cybersecurity Guides',
    description: 'Detailed technical guidance and practical steps for protecting networks, cloud environments and regulatory compliance.',
    breadcrumb: 'Guides',
    cards: [
      {
        title: 'NIS2 Readiness Guide',
        description: 'A step-by-step plan for technical and organizational readiness under Article 21 of the NIS2 directive.',
        href: '/en/blog/nis2-requirements',
        buttonText: 'Read the guide →',
      },
      {
        title: 'How Does SOC Monitoring Work?',
        description: 'From signal ingestion and triage to coordinated incident response with EDR and SIEM.',
        href: '/en/blog/how-soc-monitoring-works',
        buttonText: 'Read the guide →',
      },
      {
        title: 'Implementing a Zero Trust Architecture',
        description: 'A phased plan for integrating Zero Trust principles per NIST SP 800-207 in a corporate environment.',
        href: '/en/blog/zero-trust-implementation',
        buttonText: 'Read the guide →',
      },
    ],
  },
  whitepapers: {
    id: 'whitepapers',
    title: 'Strategic Whitepapers & Analyses',
    description: 'In-depth technical and regulatory analyses for security leaders (CISO), IT directors and managers.',
    breadcrumb: 'Whitepapers',
    cards: [
      {
        title: 'Implementing Zero Trust in Bulgarian Enterprises',
        description: 'A practical guide to moving from perimeter defense to a Zero Trust architecture per NIST SP 800-207.',
        href: '/en/blog/zero-trust-architecture',
        buttonText: 'Read the analysis →',
      },
      {
        title: 'DORA and ICT Provider Resilience',
        description: 'A detailed audit of third-party management requirements and penetration testing (TLPT) for the financial sector.',
        href: '/en/blog/dora-penetration-testing',
        buttonText: 'Read the analysis →',
      },
    ],
  },
  reports: {
    id: 'reports',
    title: 'Cybersecurity Reports & Studies',
    description: 'Official annual analyses, threat research and readiness surveys of Bulgarian companies.',
    breadcrumb: 'Reports & Studies',
    cards: [
      {
        title: 'State of Cybersecurity in Bulgarian Business 2026',
        description: 'A detailed report on NIS2/DORA readiness, EDR adoption and the challenges facing SOC teams in Bulgaria.',
        href: '/en/resources/reports/state-of-cybersecurity-bulgaria-2026',
        buttonText: 'View the full report →',
      },
    ],
  },
};
