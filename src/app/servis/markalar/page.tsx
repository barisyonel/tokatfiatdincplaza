import { Kirintilar } from "@/components/Kirintilar";
import { MarkaListesi } from "@/components/MarkaListesi";
import { RandevuBolumu } from "@/components/RandevuBolumu";
import { Sema } from "@/components/Sema";
import { tumMarkalar } from "@/data/markalar";
import { kirintiSemasi, sayfaMeta } from "@/data/seo";

export const metadata = sayfaMeta(
  "/servis/markalar",
  "Tokat Araç Servisi: Markalar ve Modeller",
  "Tokat'ta Fiat, Peugeot, Citroën, Opel, DS ve Chevrolet servisi. Markanızı seçin, modelinize özel bakım bilgisini görün.",
);

const kirintilar = [{ ad: "Ana sayfa", yol: "/" }, { ad: "Eurorepar servis", yol: "/servis" }, { ad: "Markalar", yol: "/servis/markalar" }];

export default async function Markalar() {
  return (
    <main id="icerik" className="servis">
      <Sema veri={[kirintiSemasi(kirintilar)]} />
      <section className="h-sahne h-sahne-dar">
        <div>
          <Kirintilar kirintilar={kirintilar} />
          <h1>Tokat&apos;ta baktığımız marka ve modeller</h1>
          <p>Markanızı seçin. Hangi modele ne zaman ne gerektiğini okuyun, randevuyu oradan isteyin.</p>
        </div>
      </section>
      <section className="s-bolum" aria-labelledby="marka-baslik">
        <h2 id="marka-baslik" className="gizli">Marka listesi</h2>
        <MarkaListesi markalar={await tumMarkalar()} />
        <p className="marka-son">Markanız burada yoksa da gelin. Eurorepar Car Service bütün marka ve modellerin binek ve hafif ticari araçlarına hizmet verir.</p>
      </section>
      <RandevuBolumu />
    </main>
  );
}
