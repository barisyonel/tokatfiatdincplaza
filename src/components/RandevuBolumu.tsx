import { modelAdlari, tumMarkalar } from "@/data/markalar";
import { islemGruplari } from "@/data/servis";
import { Randevu } from "./Randevu";

/** Formun ihtiyaç duyduğu sade listeleri sunucuda hazırlar. */
export const RandevuBolumu = async ({ ilkMarka, ilkGrup }: { ilkMarka?: string; ilkGrup?: string }) => {
  const [markalar, gruplar] = await Promise.all([tumMarkalar(), islemGruplari()]);
  return (
    <section className="s-isemri" id="randevu" aria-labelledby="randevu-baslik">
      <Randevu markalar={markalar.map((m) => ({ ad: m.ad, modeller: modelAdlari(m) }))} gruplar={gruplar} ilkMarka={ilkMarka} ilkGrup={ilkGrup} />
    </section>
  );
};
