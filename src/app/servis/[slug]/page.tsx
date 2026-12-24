import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Kirintilar } from "@/components/Kirintilar";
import { RandevuBolumu } from "@/components/RandevuBolumu";
import { Sema } from "@/components/Sema";
import { Sorular } from "@/components/Sorular";
import { isletme } from "@/data/isletme";
import { tumMarkalar } from "@/data/markalar";
import { hizmetSemasi, kirintiSemasi, sayfaMeta } from "@/data/seo";
import { hizmetBul, tumHizmetler } from "@/data/servis";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = async () => (await tumHizmetler()).map(({ slug }) => ({ slug }));

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const h = await hizmetBul((await params).slug);
  return h ? sayfaMeta(`/servis/${h.slug}`, h.seoBaslik, h.seoAciklama) : {};
};

export default async function HizmetSayfasi({ params }: Props) {
  const { slug } = await params;
  const [h, hepsi, markalar] = await Promise.all([hizmetBul(slug), tumHizmetler(), tumMarkalar()]);
  if (!h) notFound();

  const yol = `/servis/${h.slug}`;
  const kirintilar = [{ ad: "Ana sayfa", yol: "/" }, { ad: "Eurorepar servis", yol: "/servis" }, { ad: h.ad, yol }];
  const markaNotlari = markalar.flatMap((m) => m.notlar.filter((n) => n.hizmet === h.slug).map((n) => ({ ...n, marka: m })));

  return (
    <main id="icerik" className="servis">
      <Sema veri={[kirintiSemasi(kirintilar), hizmetSemasi(h.ad, h.seoAciklama, yol)]} />
      <section className="h-sahne">
        <div>
          <Kirintilar kirintilar={kirintilar} />
          <h1>{h.baslik}</h1>
          <p>{h.kisa}.</p>
          <div className="dugmeler">
            <a className="s-dugme" href="#randevu">Randevu isteyin</a>
            <a className="s-telefon" href={isletme.sabitTelefon.link}>{isletme.sabitTelefon.yazi}</a>
          </div>
        </div>
        <Image src={h.gorsel} alt={h.gorselAciklamasi} preload quality={90} placeholder="blur" sizes="(max-width: 900px) 100vw, 36vw" />
      </section>

      <div className="h-govde">
        <div className="h-anlatim">
          {h.anlatim.map((p) => <p key={p}>{p}</p>)}
          <h2>Bu başlıkta yaptığımız işlemler</h2>
          <dl className="h-islemler">
            {h.islemler.map((i) => <div key={i.ad}><dt>{i.ad}</dt><dd>{i.not}</dd></div>)}
          </dl>
          <h2>Bilmenizde fayda var</h2>
          <ul>{h.ipuclari.map((i) => <li key={i}>{i}</li>)}</ul>
          <Sorular sorular={[h.soru]} />
        </div>
        <aside className="h-belirti">
          <h2>Şu durumlarda gelin</h2>
          <ul>{h.belirtiler.map((b) => <li key={b}>{b}</li>)}</ul>
          <p className="h-guvence">Parça ve işçilik 2 yıl Eurorepar garantisinde. <Link href="/servis/garanti">Garantiyi okuyun</Link></p>
        </aside>
      </div>

      {markaNotlari.length > 0 && (
        <section className="s-bolum marka-notlar" aria-labelledby="marka-notu">
          <h2 id="marka-notu">Markaya göre {h.ad.toLocaleLowerCase("tr")}</h2>
          {markaNotlari.map((n) => (
            <article key={n.marka.slug + n.baslik}>
              <h3>{n.baslik}</h3>
              <p>{n.metin}</p>
              <Link href={`/servis/markalar/${n.marka.slug}`}>Tokat {n.marka.ad} servisi</Link>
            </article>
          ))}
        </section>
      )}

      <nav className="h-diger" aria-label="Diğer hizmetler">
        <ul>
          {hepsi.map((x) => (
            <li key={x.slug}><Link href={`/servis/${x.slug}`} aria-current={x.slug === slug ? "page" : undefined}>{x.ad}</Link></li>
          ))}
        </ul>
      </nav>

      <RandevuBolumu key={h.slug} ilkGrup={h.ad} />
    </main>
  );
}
