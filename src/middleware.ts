import { defineMiddleware } from 'astro:middleware';

const locales = ['bg', 'en'] as const;
const defaultLocale = 'bg';

export const onRequest = defineMiddleware(async ({ request, cookies, redirect, locals }, next) => {
  const url = new URL(request.url);
  const pathname = url.pathname;

  if (pathname.startsWith('/images/') || pathname.startsWith('/styles.css') || pathname.startsWith('/script') || pathname.startsWith('/sitemap') || pathname.startsWith('/robots') || pathname.startsWith('/llms') || pathname.startsWith('/favicon') || pathname.startsWith('/google') || pathname.startsWith('/chat-widget') || pathname.startsWith('/cookie-consent') || pathname.startsWith('/analytics') || pathname.startsWith('/wizard')) {
    return next();
  }

  const pathLocale = pathname.split('/')[1];
  const hasValidLocale = locales.includes(pathLocale as 'bg' | 'en');

  if (!hasValidLocale) {
    const acceptLanguage = request.headers.get('accept-language');
    let preferredLocale = defaultLocale;

    if (acceptLanguage) {
      const langs = acceptLanguage.split(',').map(l => l.split(';')[0].trim().toLowerCase());
      for (const lang of langs) {
        if (locales.includes(lang as 'bg' | 'en')) {
          preferredLocale = lang as 'bg' | 'en';
          break;
        }
        if (lang.startsWith('en')) {
          preferredLocale = 'en';
          break;
        }
      }
    }

    const cookieLocale = cookies.get('locale')?.value;
    if (cookieLocale && locales.includes(cookieLocale as 'bg' | 'en')) {
      preferredLocale = cookieLocale as 'bg' | 'en';
    }

    const newUrl = `/${preferredLocale}${pathname === '/' ? '' : pathname}`;
    return redirect(newUrl, 302);
  }

  locals.locale = pathLocale as 'bg' | 'en';
  return next();
});