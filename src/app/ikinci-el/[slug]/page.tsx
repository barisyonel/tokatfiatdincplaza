import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BolumMenusu } from "@/components/BolumMenusu";
import { BoyaSemasi } from "@/components/BoyaSemasi";
import { Galeri } from "@/components/Galeri";
import { Kirintilar } from "@/components/Kirintilar";
import { Paylas } from "@/components/Paylas";
import { Plakalik } from "@/components/Plakalik";
import { Sema } from "@/components/Sema";
import { TeslimatDuvari } from "@/components/TeslimatDuvari";
import { durumYazisi, type Satir } from "@/data/arac-tipleri";
import { aracBul, benzerAraclar, tumAraclar } from "@/data/araclar";
import { isletme, whatsappLinki } from "@/data/isletme";
import { kirintiSemasi, sayfaMeta } from "@/data/seo";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = async () => (await tumAraclar()).map(({ slug }) => ({ slug }));

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const arac = await aracBul((await params).slug);
  if (!arac) return {};
  const ad = `${arac.yil} ${arac.marka} ${arac.model}`;
  return {
    ...sayfaMeta(`/ikinci-el/${arac.slug}`, `${ad} İkinci El Tokat`, `${ad}, ${arac.ozet}. Tokat Dinç Plaza'da fotoğraflar, kilometre, boya ve değişen bilgisi, donanım listesi ve teknik özellikler.`),
    ...(arac.ornek && { robots: { index: false, follow: true } }),
  };
};

const Tablo = ({ satirlar }: { satirlar: Satir[] }) => (
  <dl className="a-tablo">{satirlar.map((s) => <div key={s.ad}><dt>{s.ad}</dt><dd>{s.deger}</dd></div>)}</dl>
);

export default async function AracSayfasi({ params }: Props) {
  const arac = await aracBul((await params).slug);
  if (!arac) notFound();

  const benzerler = await benzerAraclar(arac);
  const ad = `${arac.yil} ${arac.marka} ${arac.model}`;
  const teslim = arac.durum === "teslim-edildi";
  const deger = (alan: string) => arac.ilan.find((s) => s.ad === alan)?.deger ?? "";
  const mesaj = teslim
    ? `Merhaba, ${ad} (${deger("İlan no")}) benzeri bir araç arıyorum. Elinizde var mı?`
    : `Merhaba, ${ad} (${deger("İlan no")}) hâlâ satışta mı? Bilgi almak istiyorum.`;
  const kirintilar = [{ ad: "Dinç Plaza", yol: "/" }, { ad: "2. el araçlar", yol: "/ikinci-el" }, { ad, yol: `/ikinci-el/${arac.slug}` }];
  const menu = [
    { ad: "İlan bilgileri", href: "#ilan" }, { ad: "Açıklama", href: "#aciklama" },
    { ad: arac.boya ? "Boya ve hasar" : "Hasar", href: "#boya" },
    { ad: "Donanım", href: "#donanim" }, { ad: "Teknik özellikler", href: "#teknik" }, { ad: "Konum", href: "#konum" },
  ];

  return (
    <main id="icerik" className="ikinciel arac">
      <Sema veri={[kirintiSemasi(kirintilar)]} />
      {arac.ornek && <p className="ornek-uyari">Bu sayfadaki fiyat, kilometre, hasar, donanım ve teknik bilgiler örnektir. Gerçek bilgi için bizi arayın.</p>}

      <div className="a-ust">
        {arac.fotolar.length > 0
          ? <Galeri fotolar={arac.fotolar} ad={ad} slug={arac.slug} />
          : <div className="g-yok"><Plakalik ust={`${arac.marka} ${arac.model}`} alt={String(arac.yil)} /><p>Bu aracın fotoğrafı henüz eklenmedi.</p></div>}
        <div className="a-kunye">
          <Kirintilar kirintilar={kirintilar} />
          <h1>{arac.marka} {arac.model} <span>{arac.yil}, {arac.ozet}</span></h1>
          <p className="fiyat a-fiyat">{arac.fiyat.toLocaleString("tr-TR")} TL</p>
          <p className={`durum durum-${arac.durum}`}>{durumYazisi[arac.durum]}{arac.ay && `, ${arac.ay} 2026`}</p>
          <dl className="a-kisa">
            {["Kilometre", "Yakıt tipi", "Vites", "Renk"].map((k) => <div key={k}><dt>{k}</dt><dd>{deger(k)}</dd></div>)}
          </dl>
          <div className="dugmeler">
            <a className="dugme dugme-kirmizi" href={whatsappLinki(mesaj)} target="_blank" rel="noopener noreferrer">{teslim ? "Benzerini sorun" : "Bu aracı sorun"}</a>
            <a className="dugme dugme-cizgi" href={isletme.sabitTelefon.link}>{isletme.sabitTelefon.yazi}</a>
          </div>
          <Link className="a-takas" href={`/ikinci-el?takas=${arac.slug}#sat`}>{teslim ? "Benzeriyle takas isteyin" : "Aracınızla takas edin"}</Link>
          <Paylas baslik={ad} />
        </div>
      </div>

      <BolumMenusu dunya="ikinciel" baglantilar={menu} />

      <section className="a-bolum" id="ilan" aria-labelledby="ilan-baslik">
        <h2 id="ilan-baslik">İlan bilgileri</h2>
        <Tablo satirlar={arac.ilan} />
      </section>

      <section className="a-bolum a-aciklama" id="aciklama" aria-labelledby="aciklama-baslik">
        <h2 id="aciklama-baslik">Açıklama</h2>
        <div>
          {arac.aciklama.map((p) => <p key={p}>{p}</p>)}
          <p>{teslim ? "Bu araç yeni sahibine teslim edildi. Benzerini arıyorsanız yazın, uygun bir araç gelince haber verelim." : "Araç showroom'umuzda görülebilir. Gelmeden önce arayın, istediğiniz ekspertizde baktırabilirsiniz."}</p>
        </div>
      </section>

      <section className="a-bolum" id="boya" aria-labelledby="boya-baslik">
        <h2 id="boya-baslik">{arac.boya ? "Boya, değişen ve hasar" : "Hasar bilgisi"}</h2>
        <div>
          {arac.boya && <BoyaSemasi boya={arac.boya} />}
          <dl className="a-tablo a-tek">
            <div><dt>Tramer kaydı</dt><dd>{arac.tramer}</dd></div>
            <div><dt>Ağır hasar kaydı</dt><dd>{deger("Ağır hasar kayıtlı")}</dd></div>
          </dl>
        </div>
      </section>

      <section className="a-bolum" id="donanim" aria-labelledby="donanim-baslik">
        <h2 id="donanim-baslik">Donanım</h2>
        <div className="a-donanim">
          {arac.donanim.map((g) => (
            <section key={g.baslik}>
              <h3>{g.baslik}</h3>
              <ul>
                {g.ozellikler.map((o) => (
                  <li key={o.ad} className={o.var ? "var" : "yok"}>
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d={o.var ? "M4 13l5 5L20 5" : "M6 12h12"} /></svg>
                    {o.ad}{!o.var && <span className="gizli"> yok</span>}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </section>

      <section className="a-bolum" id="teknik" aria-labelledby="teknik-baslik">
        <h2 id="teknik-baslik">Teknik özellikler</h2>
        <div className="a-teknik">
          {arac.teknik.map((t) => <section key={t.baslik}><h3>{t.baslik}</h3><Tablo satirlar={t.satirlar} /></section>)}
        </div>
      </section>

      <section className="a-konum" id="konum" aria-labelledby="konum-baslik">
        <div>
          <h2 id="konum-baslik">{teslim ? "Diğer araçları görmeye gelin" : "Aracı görmeye gelin"}</h2>
          <address>{isletme.adres}</address>
        </div>
        <div className="dugmeler">
          <a className="dugme dugme-acik" href={isletme.harita} target="_blank" rel="noopener noreferrer">Yol tarifi al</a>
          <a className="dugme dugme-cizgi" href={isletme.cepTelefonu.link}>{isletme.cepTelefonu.yazi}</a>
          <Link className="dugme dugme-cizgi" href="/servis/arac-kontrolu">Serviste kontrol ettirin</Link>
        </div>
      </section>

      <section className="vitrin" aria-labelledby="benzer-baslik">
        <div className="vitrin-bas"><h2 id="benzer-baslik">Benzer araçlar</h2><Link className="dugme dugme-koyu" href="/ikinci-el" transitionTypes={[`ac-${arac.slug}`]}>Bütün araçlar</Link></div>
        <TeslimatDuvari teslimatlar={benzerler} />
      </section>
    </main>
  );
}
