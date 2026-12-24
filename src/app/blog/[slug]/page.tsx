import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Kirintilar } from "@/components/Kirintilar";
import { Sema } from "@/components/Sema";
import { YaziKartlari } from "@/components/YaziKartlari";
import { tumYazilar, yaziBul } from "@/data/blog";
import { isletme } from "@/data/isletme";
import { kirintiSemasi, sayfaMeta, tamAdres } from "@/data/seo";
import { tarihYaz } from "@/data/tarih";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = async () => (await tumYazilar()).map(({ slug }) => ({ slug }));

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const y = await yaziBul((await params).slug);
  return y ? sayfaMeta(`/blog/${y.slug}`, y.baslik, y.aciklama) : {};
};

export default async function YaziSayfasi({ params }: Props) {
  const { slug } = await params;
  const [y, hepsi] = await Promise.all([yaziBul(slug), tumYazilar()]);
  if (!y) notFound();

  const yol = `/blog/${y.slug}`;
  const kirintilar = [{ ad: "Ana sayfa", yol: "/" }, { ad: "Blog", yol: "/blog" }, { ad: y.baslik, yol }];
  const isletmeSemasi = { "@type": "Organization", name: isletme.ad, url: tamAdres("/") };
  const digerleri = [...hepsi.filter((x) => x.slug !== slug && x.konu === y.konu), ...hepsi.filter((x) => x.slug !== slug && x.konu !== y.konu)].slice(0, 3);

  return (
    <main id="icerik" className="ana">
      <Sema veri={[kirintiSemasi(kirintilar), { "@type": "BlogPosting", headline: y.baslik, description: y.aciklama, image: tamAdres(y.gorsel.src), datePublished: y.tarih, inLanguage: "tr", mainEntityOfPage: tamAdres(yol), author: isletmeSemasi, publisher: isletmeSemasi }]} />
      <article>
        <header className="k-sahne b-sahne">
          <div>
            <Kirintilar kirintilar={kirintilar} />
            <h1>{y.baslik}</h1>
            <p><time dateTime={y.tarih}>{tarihYaz(y.tarih)}</time></p>
          </div>
          <Image src={y.gorsel} alt={y.gorselAciklamasi} quality={90} preload placeholder="blur" sizes="(max-width: 900px) 100vw, 50vw" />
        </header>
        <div className="yazi b-yazi">
          <p className="b-giris">{y.giris}</p>
          {y.bolumler.map((b) => (
            <section key={b.baslik}>
              <h2>{b.baslik}</h2>
              {b.p?.map((p) => <p key={p}>{p}</p>)}
              {b.ul && <ul>{b.ul.map((x) => <li key={x}>{x}</li>)}</ul>}
              {b.son && <p>{b.son}</p>}
            </section>
          ))}
          <aside className="b-son" aria-label="Sonraki adım">
            <p>Emin değilseniz aracınızın modelini ve kilometresini yazın, birlikte bakalım.</p>
            <div className="dugmeler">
              <Link className="s-dugme" href="/servis/randevu">Randevu isteyin</Link>
              <Link className="s-dugme s-dugme-cizgi" href={y.ilgili.href}>{y.ilgili.ad}</Link>
            </div>
          </aside>
        </div>
      </article>
      <section className="yk-alan k-gri" aria-labelledby="diger-yazilar">
        <h2 id="diger-yazilar">Bunları da okuyun</h2>
        <YaziKartlari yazilar={digerleri} baslik="h3" />
      </section>
    </main>
  );
}
