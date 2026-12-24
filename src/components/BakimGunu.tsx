import { bakimGunu } from "@/data/servis";

/** Aracın teslim edilmesinden geri alınmasına kadar numaralı beş adım. */
export const BakimGunu = () => (
  <ol className="gun">
    {bakimGunu.map((a) => <li key={a.ad}><h3>{a.ad}</h3><p>{a.not}</p></li>)}
  </ol>
);
