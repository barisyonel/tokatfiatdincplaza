import { Kirintilar } from "@/components/Kirintilar";
import { Sema } from "@/components/Sema";
import { YaziKartlari } from "@/components/YaziKartlari";
import { tumYazilar } from "@/data/blog";
import { kirintiSemasi, sayfaMeta } from "@/data/seo";

export const metadata = sayfaMeta(
  "/blog",
  "Blog: Araç Bakımı ve 2. El Rehberi",
  "Akü, motor yağı, kış lastiği, triger, klima ve ikinci el araç alımı hakkında Dinç Plaza Tokat'tan kısa, anlaşılır ve işe yarar yazılar.",
);

const kirintilar = [{ ad: "Ana sayfa", yol: "/" }, { ad: "Kurumsal", yol: "/kurumsal" }, { ad: "Blog", yol: "/blog" }];

export default async function Blog() {
  return (
    <main id="icerik" className="ana">
      <Sema veri={[kirintiSemasi(kirintilar)]} />
      <div className="k-ust">
        <Kirintilar kirintilar={kirintilar} />
        <h1>Tokat&apos;ta araç sahipleri için kısa rehberler</h1>
        <p>Servise gelmeden veya araç almadan önce en çok merak edilenler.</p>
      </div>
      <div className="yk-alan"><YaziKartlari yazilar={await tumYazilar()} /></div>
    </main>
  );
}
