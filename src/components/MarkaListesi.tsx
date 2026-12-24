import Link from "next/link";
import { type Marka, modelAdlari } from "@/data/markalar";

export const MarkaListesi = ({ markalar }: { markalar: Marka[] }) => (
  <ul className="marka-listesi">
    {markalar.map((m) => (
      <li key={m.slug}>
        <Link href={`/servis/markalar/${m.slug}`}>
          <strong>{m.ad} servisi</strong>
          <span>{modelAdlari(m).slice(0, 6).join(", ")}</span>
        </Link>
      </li>
    ))}
  </ul>
);
