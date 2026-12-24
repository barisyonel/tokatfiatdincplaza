import Image from "next/image";
import Link from "next/link";
import { BakimGunu } from "@/components/BakimGunu";
import { BelirtiBulucu } from "@/components/BelirtiBulucu";
import { BolumMenusu } from "@/components/BolumMenusu";
import { HizmetListesi } from "@/components/HizmetListesi";
import { MarkaListesi } from "@/components/MarkaListesi";
import { RandevuBolumu } from "@/components/RandevuBolumu";
import { Sema } from "@/components/Sema";
import { Sorular } from "@/components/Sorular";
import { Sozler } from "@/components/Sozler";
import { YirmiNokta } from "@/components/YirmiNokta";
import { isletme } from "@/data/isletme";
import { tumMarkalar } from "@/data/markalar";
import { kirintiSemasi, sayfaMeta, servisSemasi } from "@/data/seo";
import { servisSorulari, tumHizmetler } from "@/data/servis";
import teslim from "@/images/servis-teslim.jpg";
import pamuk from "@/images/pamuk-araba.webp";

export const metadata = sayfaMeta(
  "/servis",
  "Eurorepar Tokat: Oto Servis, Bakım, Onarım",
  "Eurorepar Car Service Tokat: Fiat, Peugeot, Citroën, Opel ve her markaya bakım ve onarım. 2 yıl parça ve işçilik garantisi, onayınız olmadan işlem yok.",
);

const menu = [
  { ad: "Neden Eurorepar?", href: "#neden" },
  { ad: "Hizmetler", href: "#hizmetler" },
  { ad: "Belirtiden bulun", href: "#belirti" },
  { ad: "Bakım günü", href: "#bakim-gunu" },
  { ad: "Markalar", href: "#markalar" },
  { ad: "20 nokta kontrolü", href: "#kontrol" },
  { ad: "Garanti", href: "#garanti" },
  { ad: "Sorular", href: "#sorular" },
  { ad: "Randevu", href: "#randevu" },
];

export default async function Servis() {
  const [hizmetler, markalar] = await Promise.all([tumHizmetler(), tumMarkalar()]);
  const hizmetAdlari = Object.fromEntries(hizmetler.map((h) => [h.slug, h.ad]));

  return (
    <main id="icerik" className="servis">
      <Sema veri={[servisSemasi, kirintiSemasi([{ ad: "Ana sayfa", yol: "/" }, { ad: "Eurorepar servis", yol: "/servis" }])]} />
      <section className="s-sahne">
        <div className="s-sahne-yazi">
          <h1><span className="h1-konu">Eurorepar Car Service, Tokat oto servis</span> Aracınızı pamuklara sarmayın, bize getirin.</h1>
          <p>Fiat, Peugeot, Citroën, Opel, DS, Chevrolet ve tüm markalara, fabrika garantisi bozulmadan bakım ve onarım.</p>
          <div className="dugmeler">
            <a className="s-dugme" href="#randevu">Servis randevusu isteyin</a>
            <a className="s-telefon" href={isletme.sabitTelefon.link}>{isletme.sabitTelefon.yazi}</a>
          </div>
        </div>
        <Image className="pamuk" src={pamuk} alt="Tamamı pamukla kaplı beyaz bir otomobil" preload quality={90} sizes="(max-width: 900px) 90vw, 50vw" />
      </section>

      <BolumMenusu baglantilar={menu} />

      <section className="s-bolum s-neden" id="neden" aria-labelledby="neden-baslik">
        <div className="s-bas">
          <h2 id="neden-baslik">Neden Eurorepar?</h2>
          <p>Her noktasında aynı sözleri veren bir servis ağı. Tokat&apos;taki adresi Dinç Plaza.</p>
        </div>
        <Sozler />
        <Link className="s-telefon" href="/servis/eurorepar">Eurorepar&apos;ı tanıyın</Link>
      </section>

      <section className="s-bolum" id="hizmetler" aria-labelledby="hizmet-baslik">
        <div className="s-bas">
          <h2 id="hizmet-baslik">Eurorepar&apos;da yapılan işler</h2>
          <p>Bakımdan şanzımana 12 başlık. Birini açın; ne yapıldığını, ne zaman gerektiğini ve nelere dikkat edeceğinizi okuyun.</p>
        </div>
        <HizmetListesi hizmetler={hizmetler.map(({ slug, ad, kisa, gorsel }) => ({ slug, ad, kisa, gorsel }))} />
      </section>

      <section className="s-bolum s-belirti" id="belirti" aria-labelledby="belirti-baslik">
        <div className="s-bas">
          <h2 id="belirti-baslik">Aracınızda ne fark ettiniz?</h2>
          <p>Parçanın adını bilmeniz gerekmez. Size uyanı seçin, ne yapmanız gerektiğini ve nereye bakacağımızı görün.</p>
        </div>
        <BelirtiBulucu hizmetAdlari={hizmetAdlari} />
        <p className="b-not">Bu rehber yol gösterir, arıza tespiti yerine geçmez. Kesin neden araca bakınca belli olur.</p>
      </section>

      <section className="s-bolum s-gun" id="bakim-gunu" aria-labelledby="gun-baslik">
        <div className="s-bas">
          <h2 id="gun-baslik">Bakım günü nasıl geçer?</h2>
          <p>Aracı bıraktığınız andan anahtarı geri aldığınız ana kadar beş adım.</p>
        </div>
        <BakimGunu />
      </section>

      <section className="s-bolum s-markalar" id="markalar" aria-labelledby="marka-baslik">
        <div className="s-bas">
          <h2 id="marka-baslik">Markanızı seçin</h2>
          <p>Her markanın sayfasında baktığımız modeller, o modellere özgü notlar ve hazır randevu formu var. Aracınız listede yoksa da gelin, bütün markalara bakıyoruz.</p>
        </div>
        <MarkaListesi markalar={markalar} />
      </section>

      <section className="s-bolum s-kontrol" id="kontrol" aria-labelledby="kontrol-baslik">
        <div className="s-bas">
          <h2 id="kontrol-baslik">20 noktada göz kontrolü</h2>
          <p>Muayeneden veya uzun yoldan önce aracın içine, çevresine, kaputuna ve altına bakıyoruz. Resmi muayenenin yerine geçmez, ona hazırlar.</p>
        </div>
        <YirmiNokta />
      </section>

      <section className="s-garanti" id="garanti" aria-labelledby="garanti-baslik">
        <Image src={teslim} alt="Bakımı biten aracın anahtarı müşteriye veriliyor" quality={90} placeholder="blur" sizes="(max-width: 900px) 100vw, 45vw" />
        <div>
          <h2 id="garanti-baslik">Bakımı biz yaparız, garantiniz sürer</h2>
          <p>
            Servisimiz TSE 12047 belgesine sahip. Garantisi süren araçta üreticinin bakım standartlarını
            izliyoruz, garantiniz bozulmuyor.
          </p>
          <p>Randevu alırken aracın garantili olduğunu söyleyin; işlemleri üretici takvimine göre planlayalım.</p>
          <div className="dugmeler">
            <a className="s-dugme" href="#randevu">Randevu isteyin</a>
            <Link className="s-telefon" href="/servis/garanti">Garanti ayrıntıları</Link>
          </div>
          <div className="s-ag">
            <h3>Yaptığımız iş de garantili</h3>
            <p>Serviste takılan parça ve yapılan işçilik 2 yıl Eurorepar garantisindedir. Faturanızı saklamanız yeterli.</p>
          </div>
        </div>
      </section>

      <section className="s-bolum s-sorular" id="sorular" aria-labelledby="soru-baslik">
        <h2 id="soru-baslik">Servise gelmeden sorulanlar</h2>
        <Sorular sorular={servisSorulari} />
      </section>

      <RandevuBolumu />
    </main>
  );
}
