import { kontrolNoktalari } from "@/data/servis";

/** Kontrol noktaları, aracın dört bölgesine ayrılmış. */
export const YirmiNokta = () => (
  <div className="nokta">
    {kontrolNoktalari.map((k) => (
      <section key={k.yer}>
        <h3>{k.yer}<span>{k.noktalar.length} nokta</span></h3>
        <ul>{k.noktalar.map((n) => <li key={n}>{n}</li>)}</ul>
      </section>
    ))}
  </div>
);
