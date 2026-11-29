export const site = {
  name: 'DefComs',
  url: 'https://defcoms.eu',
  locale: 'bg_BG',
  lang: 'bg',
  defaultImage: 'https://defcoms.eu/images/PR_image/Киберсигурността__Щит_на_модерния_бизнес.webp',
  logo: '/images/Logos/DefComs-logo.svg',
  year: 2026,
};

export type Locale = 'bg' | 'en';

export interface NavItem {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: { label: string; href: string }[];
}

export interface FooterData {
  about: string;
  columns: FooterColumn[];
  legal: { label: string; href: string }[];
}

export interface SocialItem {
  label: string;
  href: string;
}

export const nav: Record<Locale, NavItem[]> = {
  bg: [
    { label: 'Начало', href: '/' },
    { label: 'За нас', href: '/about' },
    { label: 'Услуги', href: '/services' },
    { label: 'Регулации', href: '/compliance' },
    { label: 'Cybersecurity OS', href: '/cybersecurity-os' },
    { label: 'NIS2 & DORA Оценка', href: '/wizard' },
    { label: 'Справочник', href: '/spravochnik' },
    { label: 'Блог', href: '/blog' },
    { label: 'Контакти', href: '/contact' },
  ],
  en: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Services', href: '/services' },
    { label: 'Compliance', href: '/compliance' },
    { label: 'Cybersecurity OS', href: '/cybersecurity-os' },
    { label: 'NIS2 & DORA Assessment', href: '/wizard' },
    { label: 'Knowledge Base', href: '/spravochnik' },
    { label: 'Blog', href: '/blog' },
    { label: 'Contact', href: '/contact' },
  ],
};

export const navCta: Record<Locale, { label: string; href: string }> = {
  bg: { label: 'Свържете се с нас', href: '/contact' },
  en: { label: 'Contact Us', href: '/contact' },
};

export const social: SocialItem[] = [
  { label: 'YouTube', href: 'https://www.youtube.com/@DefComs' },
  { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61590374520528' },
];

export const footer: Record<Locale, FooterData> = {
  bg: {
    about: 'Вашият високотехнологичен партньор в киберсигурността. Предотвратяване, засичане и бърза неутрализация на съвременните заплахи.',
    columns: [
      {
        title: 'Услуги',
        links: [
          { label: 'SOC Мониторинг 24/7', href: '/services/soc-monitoring' },
          { label: 'NOC Управление', href: '/services/noc-services' },
          { label: 'Обучения за фирми', href: '/services/corporate-training' },
          { label: 'Penetration Testing', href: '/services/penetration-testing' },
          { label: 'GDPR/NIS2/DORA Съответствие', href: '/compliance/nis2' },
          { label: 'Управление на уязвимости', href: '/services/vulnerability-management' },
        ],
      },
      {
        title: 'Ресурси',
        links: [
          { label: 'Регулаторен Хъб', href: '/spravochnik' },
          { label: 'Cybersecurity OS', href: '/cybersecurity-os' },
          { label: 'ShieldAcademy', href: '/shield-academy' },
          { label: 'Статии & Блог', href: '/blog' },
          { label: 'За Нас', href: '/about' },
          { label: 'Покритие в България', href: '/bulgaria' },
        ],
      },
      {
        title: 'Правна рамка',
        links: [
          { label: 'Регулация NIS2', href: '/compliance/nis2' },
          { label: 'Регламент GDPR', href: '/compliance/gdpr' },
          { label: 'Стандарт ISO 27001', href: '/compliance/iso-27001' },
          { label: 'DORA съответствие', href: '/compliance/dora' },
          { label: 'NIST CSF', href: '/compliance/nist-csf' },
          { label: 'Контакти', href: '/#contact' },
        ],
      },
    ],
    legal: [
      { label: 'Условия за ползване', href: '/terms' },
      { label: 'Защита на данни', href: '/privacy' },
    ],
  },
  en: {
    about: 'Your high-tech partner in cybersecurity. Prevention, detection, and rapid neutralization of modern threats.',
    columns: [
      {
        title: 'Services',
        links: [
          { label: 'SOC Monitoring 24/7', href: '/services/soc-monitoring' },
          { label: 'NOC Management', href: '/services/noc-services' },
          { label: 'Corporate Training', href: '/services/corporate-training' },
          { label: 'Penetration Testing', href: '/services/penetration-testing' },
          { label: 'GDPR/NIS2/DORA Compliance', href: '/compliance/nis2' },
          { label: 'Vulnerability Management', href: '/services/vulnerability-management' },
        ],
      },
      {
        title: 'Resources',
        links: [
          { label: 'Regulatory Hub', href: '/spravochnik' },
          { label: 'Cybersecurity OS', href: '/cybersecurity-os' },
          { label: 'ShieldAcademy', href: '/shield-academy' },
          { label: 'Articles & Blog', href: '/blog' },
          { label: 'About Us', href: '/about' },
          { label: 'Bulgaria Coverage', href: '/bulgaria' },
        ],
      },
      {
        title: 'Legal Framework',
        links: [
          { label: 'NIS2 Regulation', href: '/compliance/nis2' },
          { label: 'GDPR Regulation', href: '/compliance/gdpr' },
          { label: 'ISO 27001 Standard', href: '/compliance/iso-27001' },
          { label: 'DORA Compliance', href: '/compliance/dora' },
          { label: 'NIST CSF', href: '/compliance/nist-csf' },
          { label: 'Contact', href: '/#contact' },
        ],
      },
    ],
    legal: [
      { label: 'Terms of Use', href: '/terms' },
      { label: 'Privacy Policy', href: '/privacy' },
    ],
  },
};