// Adresse publique du site : sert à l'URL canonique, au sitemap et aux aperçus de partage.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://auberge-du-fauxcalm.netlify.app"
).replace(/\/$/, "");
