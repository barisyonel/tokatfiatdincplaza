import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Kirintilar } from "@/components/Kirintilar";
import { RandevuBolumu } from "@/components/RandevuBolumu";
import { Sema } from "@/components/Sema";
import { Sorular } from "@/components/Sorular";
import { isletme } from "@/data/isletme";
import { markaBul, tumMarkalar } from "@/data/markalar";
import { hizmetSemasi, kirintiSemasi, sayfaMeta } from "@/data/seo";
import { tumHizmetler } from "@/data/servis";
import grandland from "@/images/opel-grandland.jpg";
import c3 from "@/images/detay/c3-aircross-1.jpg";
import egea from "@/images/teslimat/egea-hb.jpg";
import kontrol from "@/images/hizmet/kontrol.jpg";
import mekanik from "@/images/hizmet/mekanik-onarim.jpg";
import triger from "@/images/hizmet/triger-kayisi.jpg";

type Props = { params: Promise<{ slug: string }> };

const gorseller: Record<string, [StaticImageData, string]> = {
  fiat: [egea, "Dinç Plaza tabelasının önünde beyaz Fiat Egea Hatchback"],
  citroen: [c3, "Gri Citroën C3 Aircross'un önden görünüşü"],
  opel: [grandland, "Dinç Plaza'da açık mavi Opel Grandland"],
  peugeot: [triger, "Motorda triger kayışı ve gergisi ayarlanıyor"],
  ds: [kontrol, "Arıza tespit cihazıyla araç kontrolü"],
  chevrolet: [mekanik, "Motor üzerinde mekanik onarım"],
};

export const generateStaticParams = async () => (await tumMarkalar()).map(({ slug }) => ({ slug }));

export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const m = await markaBul((await params).slug);
  return m ? sayfaMeta(`/servis/markalar/${m.slug}`, `Tokat ${m.ad} Servisi: Bakım ve Onarım`, m.aciklama) : {};
};

export default async function MarkaSayfasi({ params }: Props) {
  const { slug } = await params;
  const [m, markalar, hizmetler] = await Promise.all([markaBul(slug), tumMarkalar(), tumHizmetler()]);
  if (!m) notFound();

  const yol = `/servis/markalar/${m.slug}`;
  const kirintilar = [
    { ad: "Ana sayfa", yol: "/" }, { ad: "Eurorepar servis", yol: "/servis" },
    { ad: "Markalar", yol: "/servis/markalar" }, { ad: m.ad, yol },
  ];
  const [gorsel, alt] = gorseller[m.slug] ?? [kontrol, ""];

  return (
    <main id="icerik" className="servis">
      <Sema veri={[kirintiSemasi(kirintilar), hizmetSemasi(`${m.ad} bakım ve onarım`, m.aciklama, yol, m.ad)]} />
      <section className="h-sahne">
        <div>
          <Kirintilar kirintilar={kirintilar} />
          <h1>Tokat {m.ad} servisi</h1>
          <p>{m.giris}</p>
          <div className="dugmeler">
            <a className="s-dugme" href="#randevu">{m.ad} için randevu isteyin</a>
            <a className="s-telefon" href={isletme.sabitTelefon.link}>{isletme.sabitTelefon.yazi}</a>
          </div>
        </div>
        <Image src={gorsel} alt={alt} preload quality={90} placeholder="blur" sizes="(max-width: 900px) 100vw, 36vw" />
      </section>

      <section className="s-bolum marka-modeller" aria-labelledby="model-baslik">
        <h2 id="model-baslik">Baktığımız {m.ad} modelleri</h2>
        <div>
          <ul>
            {m.modeller.map((x) => <li key={x.ad}><h3>{m.ad} {x.ad}</h3><p>{x.not}.</p></li>)}
          </ul>
          {m.digerModeller.length > 0 && <p className="marka-son">Ayrıca {m.digerModeller.join(", ")} ve listede olmayan diğer {m.ad} modelleri.</p>}
        </div>
      </section>

      <section className="s-bolum marka-notlar" aria-labelledby="not-baslik">
        <h2 id="not-baslik">{m.iyelik} için bilmeniz gerekenler</h2>
        {m.notlar.map((n) => {
          const h = hizmetler.find((x) => x.slug === n.hizmet);
          return (
            <article key={n.baslik}>
              <h3>{n.baslik}</h3>
              <p>{n.metin}</p>
              {h && <Link href={`/servis/${h.slug}`}>{h.ad} hakkında daha fazlası</Link>}
            </article>
          );
        })}
      </section>

      <section className="s-bolum marka-anlatim" aria-labelledby="islem-baslik">
        <h2 id="islem-baslik">{m.ad} bakımına nasıl bakıyoruz?</h2>
        <div>
          {m.anlatim.map((p) => <p key={p}>{p}</p>)}
          <p>Takılan parça ve yapılan işçilik 2 yıl Eurorepar garantisindedir. <Link href="/servis/garanti">Garantili {m.ad} bakımı nasıl yapılır?</Link></p>
          <h3>{m.ad} için yapılan işler</h3>
          <ul>{hizmetler.map((h) => <li key={h.slug}><Link href={`/servis/${h.slug}`}>{h.ad}</Link></li>)}</ul>
        </div>
      </section>

      <section className="s-bolum s-sorular marka-sorular" aria-labelledby="soru-baslik">
        <h2 id="soru-baslik">{m.ad} sahiplerinin sorduğu</h2>
        <Sorular sorular={m.sorular} />
      </section>

      <RandevuBolumu key={m.slug} ilkMarka={m.ad} />

      <nav className="h-diger h-diger-ust" aria-label="Diğer markalar">
        <ul>
          {markalar.map((x) => (
            <li key={x.slug}><Link href={`/servis/markalar/${x.slug}`} aria-current={x.slug === slug ? "page" : undefined}>{x.ad} servisi</Link></li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
