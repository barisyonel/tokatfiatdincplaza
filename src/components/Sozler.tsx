import { sozler } from "@/data/eurorepar";

/** Eurorepar ağının dört sözü, yan yana dört sütun. */
export const Sozler = () => (
  <ul className="sozler">
    {sozler.map((s) => <li key={s.ad}><h3>{s.ad}</h3><p>{s.not}</p></li>)}
  </ul>
);
