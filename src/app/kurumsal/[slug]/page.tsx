import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Kirintilar } from "@/components/Kirintilar";
import { Sema } from "@/components/Sema";
import { kirintiSemasi, sayfaMeta } from "@/data/seo";
import { tarihYaz } from "@/data/tarih";
import { guncelleme, yasalBul, yasalMetinler, yasalOnayli, yasalYolu } from "@/data/yasal";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => yasalMetinler.map(({ slug }) => ({ slug }));

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const m = yasalBul((await params).slug);
  return m ? { ...sayfaMeta(yasalYolu(m), m.ad, m.aciklama), ...(!yasalOnayli && { robots: { index: false } }) } : {};
};

export default async function YasalSayfa({ params }: Props) {
  const m = yasalBul((await params).slug);
  if (!m) notFound();
  const kirintilar = [{ ad: "Ana sayfa", yol: "/" }, { ad: "Kurumsal", yol: "/kurumsal" }, { ad: m.ad, yol: yasalYolu(m) }];

  return (
    <main id="icerik" className="ana">
      <Sema veri={[kirintiSemasi(kirintilar)]} />
      <div className="k-ust">
        <Kirintilar kirintilar={kirintilar} />
        <h1>{m.baslik}</h1>
        <p>Son güncelleme: <time dateTime={guncelleme}>{tarihYaz(guncelleme)}</time></p>
        {!yasalOnayli && <p className="ornek-uyari taslak">Taslak metin: işletmenin ticari unvanı ve onayı bekleniyor.</p>}
      </div>
      <div className="y-govde">
        <nav className="y-menu" aria-label="Yasal metinler">
          <ul>
            {yasalMetinler.map((x) => <li key={x.slug}><Link href={yasalYolu(x)} aria-current={x.slug === m.slug ? "page" : undefined}>{x.ad}</Link></li>)}
          </ul>
        </nav>
        <article className="yazi">
          {m.bolumler.map((b) => (
            <section key={b.baslik}>
              <h2>{b.baslik}</h2>
              {b.p?.map((p) => <p key={p}>{p}</p>)}
              {b.ul && <ul>{b.ul.map((x) => <li key={x}>{x}</li>)}</ul>}
              {b.son && <p>{b.son}</p>}
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
