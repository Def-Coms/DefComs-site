export const certificates = [
  {
    href: 'https://www.credly.com/org/opswat/badge/opswat-data-transfer-security-associate-odsa',
    image: '/images/OPSWAT/3x-odsa-thumbnail.webp',
    alt: 'OPSWAT Data Transfer Security Associate (ODSA)',
    title: 'Data Transfer Security Associate',
    description: 'Защита на преносими медии и трансфер на данни през air-gap (Purdue Model).',
  },
  {
    href: 'https://www.credly.com/org/opswat/badge/opswat-endpoint-compliance-associate-oeca',
    image: '/images/OPSWAT/3x-oeca-thumbnail.webp',
    alt: 'OPSWAT Endpoint Compliance Associate (OECA)',
    title: 'Endpoint Compliance Associate',
    description: 'Техники и добри практики за обезпечаване и съответствие на крайни устройства (endpoints).',
  },
  {
    href: 'https://www.credly.com/org/opswat/badge/opswat-secure-storage-associate-ossa',
    image: '/images/OPSWAT/secure-storage-associate.webp',
    alt: 'OPSWAT Secure Storage Associate (OSSA)',
    title: 'Secure Storage Associate',
    description: 'Защита на данните в покой (data at rest) в критични мрежи и съхранителни системи.',
  },
  {
    href: 'https://www.credly.com/org/opswat/badge/opswat-web-traffic-protection-associate-owpa',
    image: '/images/OPSWAT/web-traffic-protection-associate.webp',
    alt: 'OPSWAT Web Traffic Protection Associate (OWPA)',
    title: 'Web Traffic Protection Associate',
    description: 'Защита на уеб трафика и рисковете при достъп до мрежата.',
  },
  {
    href: 'https://www.credly.com/org/opswat/badge/opswat-legacy-system-associate-olsa',
    image: '/images/OPSWAT/legacy-system-security-associate.webp',
    alt: 'OPSWAT Legacy Systems Security Associate (OLSA)',
    title: 'Legacy Systems Security Associate',
    description: 'Защита на остарели (legacy) системи в критичната инфраструктура.',
  },
];

export const certificatesEn = certificates.map((c, i) => ({
  ...c,
  description: [
    'Protection of removable media and data transfer across air-gap (Purdue Model).',
    'Techniques and best practices for securing and ensuring compliance of endpoints.',
    'Protection of data at rest in critical networks and storage systems.',
    'Protection of web traffic and the risks of network access.',
    'Protection of legacy systems in critical infrastructure.',
  ][i],
}));
