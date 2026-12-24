import Image from "next/image";
import Link from "next/link";
import { Kirintilar } from "@/components/Kirintilar";
import { Kunye } from "@/components/Kunye";
import { BolumMenusu } from "@/components/BolumMenusu";
import { Sema } from "@/components/Sema";
import { YaziKartlari } from "@/components/YaziKartlari";
import { tumYazilar } from "@/data/blog";
import { isletme, whatsappLinki } from "@/data/isletme";
import { galeriSemasi, kirintiSemasi, sayfaMeta, servisSemasi } from "@/data/seo";
import { yasalMetinler, yasalYolu } from "@/data/yasal";
import teslim from "@/images/servis-teslim.jpg";
import renegade from "@/images/jeep-renegade.jpg";
import showroom from "@/images/teslimat/filo.jpg";

export const metadata = sayfaMeta(
  "/kurumsal",
  "Kurumsal: Eurorepar Servis ve 2. El Araç",
  "Dinç Plaza, Tokat'ta Eurorepar oto servisi ile ikinci el araç showroom'unu aynı binada buluşturur. İlkelerimizi, belgelerimizi ve yasal metinleri okuyun.",
);

const kirintilar = [{ ad: "Ana sayfa", yol: "/" }, { ad: "Kurumsal", yol: "/kurumsal" }];

const menu = [
  { ad: "Hakkımızda", href: "#hakkimizda" },
  { ad: "Amacımız", href: "#amac" },
  { ad: "İlkelerimiz", href: "#ilkeler" },
  { ad: "Belgeler", href: "#belgeler" },
  { ad: "Blog", href: "#blog" },
  { ad: "Öneri ve şikâyet", href: "#oneri" },
  { ad: "Yasal metinler", href: "#yasal" },
];

/** Eurorepar ağının sözlerinden ve sitedeki çalışma düzeninden derlendi. Yayından önce işletme onaylamalı. */
const ilkeler = [
  { ad: "Önce anlatırız", not: "Aracınızda ne gördüğümüzü ve ne önerdiğimizi, işe başlamadan söyleriz." },
  { ad: "Onayınızı bekleriz", not: "Konuştuğumuz işin dışında bir ihtiyaç çıkarsa önce sizi ararız." },
  { ad: "Kaydını veririz", not: "Yapılan işlem ve tutarı faturada ayrı ayrı yazar." },
  { ad: "Doğru parçayı seçeriz", not: "Yağ ve parça, üreticinin aracınız için istediği özellikte olur." },
  { ad: "Kusuru saklamayız", not: "İkinci el araçta bildiğimiz boya, değişen ve hasarı satıştan önce söyleriz." },
  { ad: "Verinizi koruruz", not: "Sitedeki formlar bilgilerinizi saklamaz, verinizi satmayız." },
];

export default async function Kurumsal() {
  const yazilar = (await tumYazilar()).slice(0, 3);
  return (
    <main id="icerik" className="ana">
      <Sema veri={[servisSemasi, galeriSemasi, kirintiSemasi(kirintilar)]} />
      <section className="k-sahne">
        <div>
          <Kirintilar kirintilar={kirintilar} />
          <h1>Tokat&apos;ta servis ve 2.&nbsp;el araç için tek adres</h1>
          <p>
            Dinç Plaza&apos;da araç alıp satabilir, aracınızın bakımını da aynı binada yaptırabilirsiniz. Showroom ile
            Eurorepar servisimiz yan yana çalışır.
          </p>
        </div>
        <Image src={showroom} alt="Dinç Plaza showroom'unda sıralanmış ikinci el araçlar" quality={90} preload placeholder="blur" sizes="(max-width: 900px) 100vw, 50vw" />
      </section>

      <BolumMenusu baglantilar={menu} />

      <section className="k-iki" id="hakkimizda" aria-label="İki bölümümüz">
        <article>
          <Image src={teslim} alt="Bakımı biten aracın anahtarı müşteriye veriliyor" quality={90} placeholder="blur" sizes="(max-width: 900px) 100vw, 45vw" />
          <h2>Eurorepar oto servis</h2>
          <p>
            Periyodik bakımdan frene, triger kayışından klimaya 12 başlıkta hizmet veriyoruz. Fiat, Peugeot, Citroën,
            Opel, DS ve Chevrolet için ayrı sayfalarımız var, diğer markalara da bakıyoruz.
          </p>
          <Link className="s-dugme" href="/servis">Servisi inceleyin</Link>
        </article>
        <article>
          <Image src={renegade} alt="Lacivert Jeep Renegade, DİNÇ PLAZA tabelasının önünde" quality={90} placeholder="blur" sizes="(max-width: 900px) 100vw, 45vw" />
          <h2>2. el araç showroom&apos;u</h2>
          <p>
            Araçları showroom&apos;da yakından görebilir, kendi aracınızı satabilir veya takas edebilirsiniz. Karar
            vermeden önce aracı istediğiniz ekspertizde baktırabilirsiniz.
          </p>
          <Link className="s-dugme s-dugme-cizgi" href="/ikinci-el">Araçları görün</Link>
        </article>
      </section>

      <section className="k-iki k-gri k-amac" id="amac" aria-label="Amacımız ve hedefimiz">
        <article>
          <h2>Amacımız</h2>
          <p>Tokat&apos;ta araç sahibinin işini tek yerde çözmek: aracını güvenle alsın, bakımını aynı binada, ne yapıldığını bilerek yaptırsın.</p>
        </article>
        <article>
          <h2>Hedefimiz</h2>
          <p>Tokat&apos;ta araç bakımı ve ikinci el denince ilk akla gelen, açık konuşan ve sözünü tutan adres olmak.</p>
        </article>
      </section>

      <section className="k-bolum" id="ilkeler" aria-labelledby="ilke-baslik">
        <h2 id="ilke-baslik">Çalışma ilkelerimiz</h2>
        <dl className="k-tablo">{ilkeler.map((i) => <div key={i.ad}><dt>{i.ad}</dt><dd>{i.not}</dd></div>)}</dl>
      </section>

      <section className="k-bolum k-gri" id="belgeler" aria-labelledby="belge-baslik">
        <h2 id="belge-baslik">Belgelerimiz ve garanti</h2>
        <dl className="k-tablo">
          <div><dt>TSE 12047</dt><dd>Servisimiz TSE 12047 belgesine sahip.</dd></div>
          <div><dt>Fabrika garantisi</dt><dd>Garantisi süren araçta bakımı üreticinin şartlarına göre yapıyoruz. <Link href="/servis/garanti">Ayrıntıları okuyun</Link></dd></div>
          <div><dt>Parça ve işçilik</dt><dd>Serviste takılan parça ve yapılan işçilik 2 yıl Eurorepar garantisindedir.</dd></div>
          <div><dt>Uluslararası ağ</dt><dd>Eurorepar Car Service&apos;in dünyada 5.000&apos;den fazla servis noktası var. Tokat&apos;taki adres Dinç Plaza. <Link href="/servis/eurorepar">Eurorepar nedir?</Link></dd></div>
        </dl>
      </section>

      <section className="yk-alan" id="blog" aria-labelledby="blog-baslik">
        <div className="vitrin-bas">
          <h2 id="blog-baslik">Blog&apos;dan</h2>
          <Link className="s-dugme s-dugme-cizgi" href="/blog">Bütün yazılar</Link>
        </div>
        <YaziKartlari yazilar={yazilar} baslik="h3" />
      </section>

      <section className="k-bolum k-gri" id="oneri" aria-labelledby="oneri-baslik">
        <h2 id="oneri-baslik">Öneri ve şikâyet</h2>
        <div className="k-yer">
          <p>Bir şey istediğiniz gibi gitmediyse doğrudan bize söyleyin. İşlem tarihini ve aracınızın modelini yazarsanız kaydı daha çabuk buluruz.</p>
          <div className="dugmeler">
            <a className="s-dugme" href={whatsappLinki("Merhaba, bir önerim veya şikâyetim var.")} target="_blank" rel="noopener noreferrer">WhatsApp&apos;tan yazın</a>
            <a className="s-dugme s-dugme-cizgi" href={isletme.sabitTelefon.link}>{isletme.sabitTelefon.yazi}</a>
          </div>
        </div>
      </section>

      <section className="k-bolum" id="yasal" aria-labelledby="yasal-baslik">
        <h2 id="yasal-baslik">Yasal metinler</h2>
        <dl className="k-tablo k-yasal">{yasalMetinler.map((m) => <div key={m.slug}><dt><Link href={yasalYolu(m)}>{m.ad}</Link></dt><dd>{m.ozet}</dd></div>)}</dl>
      </section>

      <section className="k-bolum k-gri" aria-labelledby="yer-baslik">
        <h2 id="yer-baslik">Bize uğrayın</h2>
        <div className="k-yer">
          <address>{isletme.adres}</address>
          <Kunye />
          <div className="dugmeler">
            <Link className="s-dugme" href="/iletisim">İletişim bilgileri</Link>
            <a className="s-dugme s-dugme-cizgi" href={isletme.harita} target="_blank" rel="noopener noreferrer">Yol tarifi al</a>
          </div>
        </div>
      </section>
    </main>
  );
}
