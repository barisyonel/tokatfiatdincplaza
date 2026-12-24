import Link from "next/link";
import type { Kirinti } from "@/data/seo";

export const Kirintilar = ({ kirintilar }: { kirintilar: Kirinti[] }) => (
  <nav aria-label="Sayfa yolu" className="kirinti">
    <ol>
      {kirintilar.map((k, i) => (
        <li key={k.yol}>
          {i === kirintilar.length - 1 ? <span aria-current="page">{k.ad}</span> : <Link href={k.yol}>{k.ad}</Link>}
        </li>
      ))}
    </ol>
  </nav>
);
