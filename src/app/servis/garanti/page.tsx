import Image from "next/image";
import Link from "next/link";
import { Kirintilar } from "@/components/Kirintilar";
import { RandevuBolumu } from "@/components/RandevuBolumu";
import { Sema } from "@/components/Sema";
import { Sorular } from "@/components/Sorular";
import { garantiSorulari } from "@/data/eurorepar";
import { isletme } from "@/data/isletme";
import { hizmetSemasi, kirintiSemasi, sayfaMeta } from "@/data/seo";
import teslim from "@/images/servis-teslim.jpg";

const aciklama = "Garantisi süren aracın bakımı Tokat'ta nerede yapılır? Fabrika garantisi ile Eurorepar'ın 2 yıllık parça ve işçilik garantisinin farkını okuyun.";
export const metadata = sayfaMeta("/servis/garanti", "Tokat'ta Garantili Araç Bakımı", aciklama);

const kirintilar = [{ ad: "Ana sayfa", yol: "/" }, { ad: "Eurorepar servis", yol: "/servis" }, { ad: "Garanti", yol: "/servis/garanti" }];

export default function Garanti() {
  return (
    <main id="icerik" className="servis">
      <Sema veri={[kirintiSemasi(kirintilar), hizmetSemasi("Garantili araç bakımı", aciklama, "/servis/garanti")]} />
      <section className="h-sahne">
        <div>
          <Kirintilar kirintilar={kirintilar} />
          <h1>Tokat&apos;ta garantisi süren araca bakım</h1>
          <p>Bakımı üreticinin istediği gibi yapar, yaptığımız işe de 2 yıl garanti veririz.</p>
          <div className="dugmeler">
            <a className="s-dugme" href="#randevu">Randevu isteyin</a>
            <a className="s-telefon" href={isletme.sabitTelefon.link}>{isletme.sabitTelefon.yazi}</a>
          </div>
        </div>
        <Image src={teslim} alt="Bakımı biten aracın anahtarı müşteriye veriliyor" preload quality={90} placeholder="blur" sizes="(max-width: 900px) 100vw, 60vw" />
      </section>

      <div className="h-govde">
        <div className="h-anlatim">
          <h2>İki ayrı garanti var</h2>
          <dl className="h-islemler">
            <div><dt>Fabrika garantisi</dt><dd>Aracın üreticisi verir. Üretimden gelen hataları kapsar, süresi garanti kitapçığında yazar.</dd></div>
            <div><dt>Eurorepar garantisi</dt><dd>Serviste takılan parçayı ve yapılan işçiliği 2 yıl kapsar.</dd></div>
          </dl>
          <h2>Hangi iş nerede yapılır?</h2>
          <dl className="h-islemler">
            <div><dt>Bizde</dt><dd>Periyodik bakım, yağ ve filtre, fren, lastik, akü, klima ve ücretli onarımlar.</dd></div>
            <div><dt>Markanın yetkili servisinde</dt><dd>Üretim hatası onarımı, üreticinin ücretsiz bakım paketi ve geri çağırma işlemleri.</dd></div>
          </dl>
          <h2>Garantinizi korumak için</h2>
          <ul>
            <li>Bakımı kitapçıktaki kilometre veya süre dolmadan yaptırın, hangisi önce gelirse.</li>
            <li>Garanti kitapçığındaki şartları okuyun, randevuya yanınızda getirin.</li>
            <li>Yağın ve parçanın üreticinin istediği özellikte olduğunu faturadan kontrol edin.</li>
            <li>Bütün bakım faturalarını araç dosyasında saklayın.</li>
          </ul>
          <p><Link href="/servis/arac-bakimi">Periyodik bakımda neler yapılıyor?</Link></p>
        </div>
        <aside className="h-belirti">
          <h2>Randevuya getirin</h2>
          <ul>
            <li>Ruhsat</li>
            <li>Garanti ve bakım kitapçığı</li>
            <li>Önceki bakım faturaları</li>
          </ul>
        </aside>
      </div>

      <section className="s-bolum s-belirti s-sorular" aria-labelledby="soru-baslik">
        <h2 id="soru-baslik">Garanti hakkında sorulanlar</h2>
        <Sorular sorular={garantiSorulari} />
      </section>

      <RandevuBolumu ilkGrup="Araç bakımı" />
    </main>
  );
}
