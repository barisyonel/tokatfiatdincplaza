import { kunye } from "@/data/isletme";

/** İşletme bilgileri tablosu. Yalnızca girilmiş satırlar görünür; hiçbiri yoksa hiç çizilmez. */
export const Kunye = () => {
  const dolu = kunye.filter((k) => k.deger);
  if (dolu.length === 0) return null;
  return <dl className="k-tablo">{dolu.map((k) => <div key={k.ad}><dt>{k.ad}</dt><dd>{k.deger}</dd></div>)}</dl>;
};
