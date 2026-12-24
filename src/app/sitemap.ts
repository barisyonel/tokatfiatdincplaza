import type { MetadataRoute } from "next";
import { tumAraclar } from "@/data/araclar";
import { tumMarkalar } from "@/data/markalar";
import { tamAdres } from "@/data/seo";
import { tumHizmetler } from "@/data/servis";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [hizmetler, markalar, araclar] = await Promise.all([tumHizmetler(), tumMarkalar(), tumAraclar()]);
  return [
    "/", "/hakkimizda", "/iletisim", "/servis", "/servis/randevu", "/servis/markalar",
    ...markalar.map((m) => `/servis/markalar/${m.slug}`),
    ...hizmetler.map((h) => `/servis/${h.slug}`),
    "/ikinci-el",
    ...araclar.filter((a) => !a.ornek).map((a) => `/ikinci-el/${a.slug}`),
  ].map((yol) => ({ url: tamAdres(yol) }));
}
