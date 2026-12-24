import type { MetadataRoute } from "next";
import { tumAraclar } from "@/data/araclar";
import { tumYazilar } from "@/data/blog";
import { tumMarkalar } from "@/data/markalar";
import { tamAdres } from "@/data/seo";
import { tumHizmetler } from "@/data/servis";
import { yasalMetinler, yasalOnayli, yasalYolu } from "@/data/yasal";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [hizmetler, markalar, araclar, yazilar] = await Promise.all([tumHizmetler(), tumMarkalar(), tumAraclar(), tumYazilar()]);
  return [
    "/", "/kurumsal", "/blog", "/iletisim", "/servis", "/servis/eurorepar", "/servis/garanti", "/servis/randevu", "/servis/markalar",
    ...markalar.map((m) => `/servis/markalar/${m.slug}`),
    ...hizmetler.map((h) => `/servis/${h.slug}`),
    ...yazilar.map((y) => `/blog/${y.slug}`),
    ...(yasalOnayli ? yasalMetinler.map(yasalYolu) : []),
    "/ikinci-el",
    ...araclar.filter((a) => !a.ornek).map((a) => `/ikinci-el/${a.slug}`),
  ].map((yol) => ({ url: tamAdres(yol) }));
}
