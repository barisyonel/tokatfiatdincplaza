import Image from "next/image";
import Link from "next/link";
import type { Hizmet } from "@/data/servis";

export const HizmetIzgarasi = ({ hizmetler }: { hizmetler: Hizmet[] }) => (
  <ul className="hizmetler">
    {hizmetler.map((h) => (
      <li key={h.slug}>
        <Link href={`/servis/${h.slug}`}>
          <span className="hizmet-foto"><Image src={h.gorsel} alt="" sizes="(max-width: 640px) 45vw, 310px" /></span>
          <strong>{h.ad}</strong>
          <span>{h.kisa}</span>
        </Link>
      </li>
    ))}
  </ul>
);
