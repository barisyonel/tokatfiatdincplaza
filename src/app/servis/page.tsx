import Image from "next/image";
import { BakimGunu } from "@/components/BakimGunu";
import { BelirtiBulucu } from "@/components/BelirtiBulucu";
import { BolumMenusu } from "@/components/BolumMenusu";
import { HizmetListesi } from "@/components/HizmetListesi";
import { MarkaListesi } from "@/components/MarkaListesi";
import { RandevuBolumu } from "@/components/RandevuBolumu";
import { Sema } from "@/components/Sema";
import { Sorular } from "@/components/Sorular";
import { YirmiNokta } from "@/components/YirmiNokta";
import { isletme } from "@/data/isletme";
import { tumMarkalar } from "@/data/markalar";
import { kirintiSemasi, sayfaMeta, servisSemasi } from "@/data/seo";
import { servisSorulari, tumHizmetler } from "@/data/servis";
import fren from "@/images/fren-diski.jpg";
import pamuk from "@/images/pamuk-araba.webp";

export const metadata = sayfaMeta(
  "/servis",
  "Tokat Oto Servis: Eurorepar Bakım ve Onarım",
  "Tokat oto servis: Fiat, Peugeot, Citroën, Opel, DS ve tüm markalara bakım, yağ, triger, fren, klima ve arıza tespiti. TSE 12047 belgeli.",
);

const menu = [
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
      <Sema veri={[servisSemasi, kirintiSemasi([{ ad: "Dinç Plaza", yol: "/" }, { ad: "Servis", yol: "/servis" }])]} />
      <section className="s-sahne">
        <div className="s-sahne-yazi">
          <h1><span className="h1-konu">Tokat oto servis, Eurorepar Car Service</span> Aracınızı pamuklara sarmayın, bize getirin.</h1>
          <p>Fiat, Peugeot, Citroën, Opel, DS, Chevrolet ve tüm markalara, fabrika garantisi bozulmadan bakım ve onarım.</p>
          <div className="dugmeler">
            <a className="s-dugme" href="#randevu">Servis randevusu isteyin</a>
            <a className="s-telefon" href={isletme.sabitTelefon.link}>{isletme.sabitTelefon.yazi}</a>
          </div>
        </div>
        <Image className="pamuk" src={pamuk} alt="Tamamı pamukla kaplı beyaz bir otomobil" preload sizes="(max-width: 900px) 90vw, 50vw" />
      </section>

      <BolumMenusu dunya="servis" baglantilar={menu} />

      <section className="s-bolum" id="hizmetler" aria-labelledby="hizmet-baslik">
        <div className="s-bas">
          <h2 id="hizmet-baslik">Tokat&apos;taki servisimizde yapılan işler</h2>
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
        <Image src={fren} alt="Işıkta parlayan fren diski ve kaliperi" placeholder="blur" sizes="(max-width: 900px) 100vw, 45vw" />
        <div>
          <h2 id="garanti-baslik">Bakımı biz yaparız, garantiniz sürer</h2>
          <p>
            Servisimiz TSE 12047 yetkili servis belgesine sahip. Garantisi süren araçta üreticinin bakım standartlarını
            izliyoruz, garantiniz bozulmuyor.
          </p>
          <p>Randevu alırken aracın garantili olduğunu söyleyin; işlemleri üretici takvimine göre planlayalım.</p>
          <a className="s-dugme" href="#randevu">Randevu isteyin</a>
          <div className="s-ag">
            <h3>Uluslararası ağ, Tokat&apos;taki ekip</h3>
            <p>
              Eurorepar Car Service&apos;in dünyada 5.000&apos;den fazla servis noktası var, 1.500&apos;ü Fransa&apos;da. Her
              noktayı kendi şehrinin işletmecisi yönetir. Tokat&apos;taki adres Dinç Plaza.
            </p>
            <p>Ağın yedek parça gamı pek çok marka ve modeli kapsar. Parça ve işçilik Eurorepar garantisindedir.</p>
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
