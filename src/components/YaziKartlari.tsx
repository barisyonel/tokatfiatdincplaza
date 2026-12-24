import Image from "next/image";
import Link from "next/link";
import type { Yazi } from "@/data/blog";

export const YaziKartlari = ({ yazilar, baslik: Baslik = "h2" }: { yazilar: Yazi[]; baslik?: "h2" | "h3" }) => (
  <ul className="yk">
    {yazilar.map((y) => (
      <li key={y.slug}>
        <Link href={`/blog/${y.slug}`}>
          <Image src={y.gorsel} alt="" quality={90} placeholder="blur" sizes="(max-width: 640px) 90vw, (max-width: 1000px) 45vw, 30vw" />
          <Baslik>{y.baslik}</Baslik>
          <p>{y.ozet}</p>
          <small>{y.konu}</small>
        </Link>
      </li>
    ))}
  </ul>
);
