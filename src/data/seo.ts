import type { Metadata } from "next";
import { isletme } from "./isletme";

/** Alan adı belli olunca NEXT_PUBLIC_SITE_URL ortam değişkenine yazılır (ör. https://www.alanadi.com). Yazılmazsa Vercel'in yayın adresi kullanılır. */
const vercelAdresi = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const siteAdresi = (process.env.NEXT_PUBLIC_SITE_URL || (vercelAdresi ? `https://${vercelAdresi}` : "http://localhost:3000")).replace(/\/$/, "");
export const tamAdres = (yol: string) => `${siteAdresi}${yol === "/" ? "" : yol}`;

export const sayfaMeta = (yol: string, title: string, description: string): Metadata => ({
  title,
  description,
  alternates: { canonical: yol },
  openGraph: { type: "website", locale: "tr_TR", siteName: isletme.ad, url: yol, title, description, images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Dinç Plaza Tokat showroom'unda Opel Grandland, yanında Eurorepar servis ve 2. el araçlar yazısı" }] },
});

const adres = {
  "@type": "PostalAddress",
  streetAddress: "Yeniyurt Mahallesi, Çeçenistan Caddesi No: 115",
  addressLocality: "Tokat",
  addressRegion: "Tokat",
  postalCode: "60100",
  addressCountry: "TR",
};
const SERVIS_ID = `${siteAdresi}/servis#isletme`;

export const servisSemasi = {
  "@type": "AutoRepair",
  "@id": SERVIS_ID,
  name: isletme.servisAdi,
  url: tamAdres("/servis"),
  image: tamAdres("/opengraph-image.jpg"),
  telephone: isletme.sabitTelefon.link.replace("tel:", ""),
  address: adres,
  areaServed: { "@type": "City", name: "Tokat" },
  hasMap: isletme.harita,
  sameAs: [isletme.instagram.servis],
};

export const galeriSemasi = {
  "@type": "AutoDealer",
  "@id": `${siteAdresi}/ikinci-el#isletme`,
  name: "Dinç Plaza 2. El",
  url: tamAdres("/ikinci-el"),
  image: tamAdres("/opengraph-image.jpg"),
  telephone: isletme.sabitTelefon.link.replace("tel:", ""),
  address: adres,
  hasMap: isletme.harita,
  sameAs: [isletme.instagram.ikinciEl, isletme.sahibinden],
};

export const hizmetSemasi = (ad: string, aciklama: string, yol: string, marka?: string) => ({
  "@type": "Service",
  name: ad,
  description: aciklama,
  url: tamAdres(yol),
  serviceType: ad,
  provider: { "@id": SERVIS_ID },
  areaServed: { "@type": "City", name: "Tokat" },
  ...(marka && { brand: { "@type": "Brand", name: marka } }),
});

export type Kirinti = { ad: string; yol: string };
export const kirintiSemasi = (kirintilar: Kirinti[]) => ({
  "@type": "BreadcrumbList",
  itemListElement: kirintilar.map((k, i) => ({ "@type": "ListItem", position: i + 1, name: k.ad, item: tamAdres(k.yol) })),
});
