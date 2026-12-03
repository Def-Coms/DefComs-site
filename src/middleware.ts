import { defineMiddleware } from 'astro:middleware';

const locales = ['bg', 'en'] as const;

export const onRequest = defineMiddleware(async ({ request, redirect, locals }, next) => {
  const url = new URL(request.url);
  const pathname = url.pathname;

  if (pathname.startsWith('/images/') || pathname.startsWith('/styles.css') || pathname.startsWith('/script') || pathname.startsWith('/sitemap') || pathname.startsWith('/robots') || pathname.startsWith('/llms') || pathname.startsWith('/favicon') || pathname.startsWith('/google') || pathname.startsWith('/chat-widget') || pathname.startsWith('/cookie-consent') || pathname.startsWith('/analytics') || pathname.startsWith('/wizard')) {
    return next();
  }

  const pathLocale = pathname.split('/')[1]?.replace(/\.html$/, '');
  const hasValidLocale = locales.includes(pathLocale as 'bg' | 'en');

  if (!hasValidLocale) {
    const newUrl = `/bg${pathname === '/' ? '' : pathname}`;
    return redirect(newUrl, 302);
  }

  locals.locale = pathLocale as 'bg' | 'en';
  return next();
});