import Image from "next/image";
import Link from "next/link";
import { Kirintilar } from "@/components/Kirintilar";
import { RandevuBolumu } from "@/components/RandevuBolumu";
import { Sema } from "@/components/Sema";
import { Sorular } from "@/components/Sorular";
import { Sozler } from "@/components/Sozler";
import { euroreparSorulari } from "@/data/eurorepar";
import { isletme } from "@/data/isletme";
import { kirintiSemasi, sayfaMeta, servisSemasi } from "@/data/seo";
import gorsel from "@/images/hizmet/mekanik-onarim.jpg";

export const metadata = sayfaMeta(
  "/servis/eurorepar",
  "Eurorepar Car Service Nedir?",
  "Eurorepar Car Service nedir, hangi araçlara bakar, ne garanti verir? 5.000'den fazla noktalı servis ağının Tokat'taki adresi Dinç Plaza'yı tanıyın.",
);

const kirintilar = [{ ad: "Ana sayfa", yol: "/" }, { ad: "Eurorepar servis", yol: "/servis" }, { ad: "Eurorepar nedir?", yol: "/servis/eurorepar" }];

export default function EuroreparNedir() {
  return (
    <main id="icerik" className="servis">
      <Sema veri={[servisSemasi, kirintiSemasi(kirintilar)]} />
      <section className="h-sahne">
        <div>
          <Kirintilar kirintilar={kirintilar} />
          <h1>Eurorepar Car Service Tokat&apos;ta, Dinç Plaza&apos;da</h1>
          <p>Dünyada 5.000&apos;den fazla noktası olan bir servis ağı. Aracınızla ilgilenen ise Tokat&apos;taki ekip.</p>
          <div className="dugmeler">
            <a className="s-dugme" href="#randevu">Randevu isteyin</a>
            <a className="s-telefon" href={isletme.sabitTelefon.link}>{isletme.sabitTelefon.yazi}</a>
          </div>
        </div>
        <Image src={gorsel} alt="Usta tezgâhtaki motorun üst kapağında çalışıyor" preload quality={90} placeholder="blur" sizes="(max-width: 900px) 100vw, 36vw" />
      </section>

      <div className="h-govde">
        <div className="h-anlatim">
          <h2>Eurorepar Car Service nedir?</h2>
          <p>
            Bütün marka ve modellere bakım ve onarım yapan uluslararası bir oto servis ağıdır. 5.000&apos;den fazla servis
            noktasının 1.500&apos;den fazlası Fransa&apos;da.
          </p>
          <p>
            Her noktayı kendi şehrinin işletmecisi yönetir. Ağ ise teknik bilgi, lojistik ve yedek parça desteği verir.
            Tokat&apos;taki noktayı Dinç Plaza işletir.
          </p>
          <h2>Bir markanın kendi servisinden farkı ne?</h2>
          <dl className="h-islemler">
            <div><dt>Marka</dt><dd>Tek bir markaya bağlı değiliz. Evdeki iki farklı markayı aynı yere getirebilirsiniz.</dd></div>
            <div><dt>Bakım</dt><dd>Üreticinin kilometre, süre, yağ ve parça şartlarına göre yapılır.</dd></div>
            <div><dt>Üretim hatası</dt><dd>Üreticinin ücretsiz garanti onarımı markanın yetkili servisinde yapılır, bizde değil.</dd></div>
          </dl>
          <p><Link href="/servis/garanti">Garantisi süren araçta hangi iş nerede yapılır?</Link></p>
        </div>
        <aside className="h-belirti">
          <h2>Kimler için uygun?</h2>
          <ul>
            <li>Periyodik bakımı yaklaşan araç sahipleri</li>
            <li>Evinde birden fazla marka araç olanlar</li>
            <li>Hafif ticari aracıyla işe çıkanlar</li>
            <li>Yeni aldığı ikinci el aracı kontrol ettirmek isteyenler</li>
          </ul>
        </aside>
      </div>

      <section className="s-bolum s-soz" aria-labelledby="soz-baslik">
        <div className="s-bas"><h2 id="soz-baslik">Ağın size verdiği sözler</h2></div>
        <Sozler />
      </section>

      <section className="s-bolum s-sorular" aria-labelledby="soru-baslik">
        <h2 id="soru-baslik">Eurorepar hakkında sorulanlar</h2>
        <Sorular sorular={euroreparSorulari} />
      </section>

      <RandevuBolumu />
    </main>
  );
}
