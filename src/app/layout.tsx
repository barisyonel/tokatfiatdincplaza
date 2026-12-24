import type { Metadata, Viewport } from "next";
import { Anybody, Hanken_Grotesk, Rubik } from "next/font/google";
import { Cati } from "@/components/Cati";
import { Altbilgi } from "@/components/Altbilgi";
import { MobilCubuk } from "@/components/MobilCubuk";
import { tumMarkalar } from "@/data/markalar";
import { siteAdresi } from "@/data/seo";
import { tumHizmetler } from "@/data/servis";
import "./globals.css";

const tabela = Anybody({ subsets: ["latin", "latin-ext"], axes: ["wdth"], variable: "--f-tabela" });
const metin = Hanken_Grotesk({ subsets: ["latin", "latin-ext"], variable: "--f-metin" });
const servis = Rubik({ subsets: ["latin", "latin-ext"], variable: "--f-servis" });

export const metadata: Metadata = {
  metadataBase: new URL(siteAdresi),
  title: { default: "Tokat Oto Servis ve 2. El Araç | Dinç Plaza", template: "%s | Dinç Plaza" },
};

export const viewport: Viewport = { themeColor: "#202326" };

export default async function KokDuzen({ children }: { children: React.ReactNode }) {
  const hizmetler = (await tumHizmetler()).map((h) => ({ ad: h.ad, href: `/servis/${h.slug}` }));
  const markalar = (await tumMarkalar()).map((m) => ({ ad: m.ad, href: `/servis/markalar/${m.slug}` }));
  return (
    <html lang="tr" data-scroll-behavior="smooth" className={`${tabela.variable} ${metin.variable} ${servis.variable}`}>
      <body>
        <a className="atla" href="#icerik">İçeriğe geç</a>
        <Cati hizmetler={hizmetler} markalar={markalar} />
        {children}
        <Altbilgi hizmetler={hizmetler} markalar={markalar} />
        <MobilCubuk />
      </body>
    </html>
  );
}
