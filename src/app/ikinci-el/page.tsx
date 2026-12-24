import Image from "next/image";
import Link from "next/link";
import { AracIstegi } from "@/components/AracIstegi";
import { AracSat } from "@/components/AracSat";
import { AracListesi } from "@/components/AracListesi";
import { BolumMenusu } from "@/components/BolumMenusu";
import { IsikliKontrol } from "@/components/IsikliKontrol";
import { Sema } from "@/components/Sema";
import { Sorular } from "@/components/Sorular";
import { aracKartlari } from "@/data/araclar";
import { isletme, whatsappLinki } from "@/data/isletme";
import { galeriSemasi, kirintiSemasi, sayfaMeta } from "@/data/seo";
import { kontrolListesiOnayli, vitrinKontrolleri } from "@/data/vitrin-kontrolu";
import renegade from "@/images/jeep-renegade.jpg";
import pamuk from "@/images/pamuk-araba.webp";
import showroom from "@/images/teslimat/filo.jpg";

export const metadata = sayfaMeta(
  "/ikinci-el",
  "Tokat 2. El Araç ve Satılık İkinci El Araba",
  "Tokat'ta ikinci el araç: Dinç Plaza showroom'undaki araçları görün, aracınızı satın ya da takas edin, aradığınız arabayı WhatsApp'tan sorun.",
);

const menu = [
  { ad: "Araçlar", href: "#araclar" },
  { ad: "Araç arayın", href: "#istek" },
  { ad: "Kontroller", href: "#kontroller" },
  { ad: "Satış ve takas", href: "#sat" },
  { ad: "Showroom", href: "#showroom" },
  { ad: "Sorular", href: "#sorular" },
];

const sorular = [
  { s: "Güncel araçları ve fiyatları nerede görürüm?", c: "Satıştaki araçlar ve fiyatlar sahibinden mağazamızda. Bu sayfada showroom'dan geçen araçları görürsünüz." },
  { s: "Aracı yerinde görebilir miyim?", c: `Evet. Showroom ${isletme.adres} adresinde. Gelmeden önce arayın, aradığınız aracın hâlâ burada olduğunu söyleyelim.` },
  { s: "Aradığım araç sizde yoksa?", c: "Araç isteği formunu doldurup WhatsApp'tan gönderin. Uygun bir araç olduğunda size dönelim." },
  { s: "Aracımı takasa verebilir miyim?", c: "Satış ve takas formunda aracınızı ve istediğiniz aracı yazın. Değerini, aracı görüp kontrol ettikten sonra konuşuruz." },
  { s: "Aldığım aracın bakımını nerede yaptırırım?", c: "Aynı binada. Dinç Plaza'nın Eurorepar servisi bakım, kontrol ve onarım yapıyor." },
];

export default async function IkinciEl() {
  const araclar = await aracKartlari();

  return (
    <main id="icerik" className="ikinciel">
      <Sema veri={[galeriSemasi, kirintiSemasi([{ ad: "Ana sayfa", yol: "/" }, { ad: "Dinç Plaza", yol: "/ikinci-el" }])]} />
      <section className="sahne">
        <div className="sahne-kolon">
          <h1><span className="h1-konu">Dinç Plaza, Tokat 2. el araç showroom&apos;u</span> Her araç önce bu duvarın önünden geçer.</h1>
          <p>
            Tokat&apos;taki showroom&apos;umuza gelen ikinci el araçları aynı yerde, aynı ışıkta çekiyoruz. Fotoğrafta
            gördüğünüzü kapıda da görürsünüz.
          </p>
          <div className="dugmeler">
            <a className="dugme dugme-kirmizi" href="#araclar">Araçlara bakın</a>
            <a
              className="dugme dugme-cizgi"
              href={whatsappLinki("Merhaba, ikinci el araçlarınız hakkında bilgi almak istiyorum.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp&apos;tan sorun
            </a>
          </div>
        </div>
        <div className="sahne-foto">
          <Image src={renegade} alt="Lacivert Jeep Renegade, DİNÇ PLAZA tabelasının önünde" fill preload quality={90} placeholder="blur" sizes="(max-width: 900px) 100vw, 68vw" />
        </div>
      </section>

      <BolumMenusu baglantilar={menu} />

      <section className="araclar" id="araclar" aria-labelledby="araclar-baslik">
        <div className="araclar-bas">
          <h2 id="araclar-baslik">Showroom&apos;dan geçen araçlar</h2>
          <p>
            Karta dokunun; ilan bilgileri, boya durumu ve donanımı açılsın. Yeni gelenler{" "}
            <a href={isletme.instagram.ikinciEl} target="_blank" rel="noopener noreferrer">Instagram hesabımızda</a>.
          </p>
        </div>
        {araclar.some((a) => a.ornek) && <p className="ornek-uyari">Kilometreler şimdilik örnektir. Gerçek bilgi ve fiyat için bizi arayın.</p>}
        <AracListesi araclar={araclar} />
      </section>

      <section className="istek-bolum" id="istek" aria-labelledby="istek-baslik">
        <div className="istek-bas">
          <h2 id="istek-baslik">Aradığınız aracı söyleyin</h2>
          <p>Seçtikçe mesajınız hazırlanır. Göndermeden önce WhatsApp&apos;ta bir kez daha görürsünüz.</p>
        </div>
        <AracIstegi />
      </section>

      <section className="kontrol-bolum" id="kontroller" aria-labelledby="kontroller-baslik">
        <div className="istek-bas">
          <h2 id="kontroller-baslik">Vitrine çıkmadan nelere bakılır?</h2>
          <p>Bir maddeye dokunun, ışık aracın o noktasına gelsin. Başka bir galeriden alacaksanız da aynı soruları sorun.</p>
        </div>
        {!kontrolListesiOnayli && <p className="ornek-uyari taslak">Bu liste taslaktır, işletmenin onayı bekleniyor.</p>}
        <IsikliKontrol kontroller={vitrinKontrolleri} />
      </section>

      <section className="istek-bolum sat-bolum" id="sat" aria-labelledby="sat-baslik">
        <div className="istek-bas">
          <h2 id="sat-baslik">Aracınızı satın veya takas edin</h2>
          <p>Aracınızı birkaç dokunuşla anlatın, mesaj kendiliğinden yazılsın. Yalnızca marka ve model zorunlu.</p>
        </div>
        <AracSat takasSecenekleri={araclar.map((a) => ({ slug: a.slug, ad: `${a.yil} ${a.marka} ${a.model}${a.durum === "teslim-edildi" ? " benzeri" : ""}` }))} />
      </section>

      <section className="showroom" id="showroom" aria-labelledby="showroom-baslik">
        <Image src={showroom} alt="Dinç Plaza showroom'unda sıra sıra ikinci el araçlar" quality={90} placeholder="blur" sizes="(max-width: 900px) 100vw, 45vw" />
        <div>
          <h2 id="showroom-baslik">Gelin, aracın başında konuşalım</h2>
          <p>Kontrol listesindeki soruları aracın yanında sorun, kaputu açın, motoru çalıştırın. İsterseniz istediğiniz ekspertizde baktırın.</p>
          <a className="dugme dugme-koyu" href={isletme.harita} target="_blank" rel="noopener noreferrer">Yol tarifi al</a>
        </div>
      </section>

      <section className="i-sorular" id="sorular" aria-labelledby="soru-baslik">
        <h2 id="soru-baslik">Gelmeden önce sorulanlar</h2>
        <Sorular sorular={sorular} />
      </section>

      <Link href="/servis" className="gecis">
        <span className="gecis-yazi">
          <strong>Aldığınız aracın bakımı da burada</strong>
          <span>Eurorepar servise geçin</span>
        </span>
        <Image src={pamuk} alt="" quality={90} sizes="(max-width: 700px) 80vw, 480px" />
      </Link>
    </main>
  );
}
