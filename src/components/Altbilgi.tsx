import Link from "next/link";
import { isletme, kunye, whatsappLinki } from "@/data/isletme";
import type { MenuBaglantisi } from "./KapiMenu";
import { yasalMetinler, yasalYolu } from "@/data/yasal";
import { Tabela } from "./Tabela";

/** Alt bölüm: iletişim, bütün sayfalar ve showroom duvarındaki tabela. */
export const Altbilgi = ({ hizmetler, markalar }: { hizmetler: MenuBaglantisi[]; markalar: MenuBaglantisi[] }) => (
  <footer className="ab" id="iletisim">
    <div className="ab-iletisim">
      <div>
        <h2>Gelmeden önce bir arayın</h2>
        <a className="ab-numara" href={isletme.sabitTelefon.link}>{isletme.sabitTelefon.yazi}</a>
        <a className="ab-numara" href={isletme.cepTelefonu.link}>{isletme.cepTelefonu.yazi}</a>
      </div>
      <div className="ab-adres">
        <address>{isletme.adres}</address>
        <div className="dugmeler">
          <a className="ab-dugme" href={isletme.harita} target="_blank" rel="noopener noreferrer">Yol tarifi al</a>
          <a className="ab-dugme ab-dugme-cizgi" href={whatsappLinki("Merhaba, bilgi almak istiyorum.")} target="_blank" rel="noopener noreferrer">WhatsApp&apos;tan yazın</a>
        </div>
      </div>
    </div>

    <nav className="ab-harita" aria-label="Bütün sayfalar">
      <div>
        <h2><Link href="/servis">Eurorepar servis</Link></h2>
        <ul>
          <li><Link href="/servis/randevu">Servis randevusu</Link></li>
          <li><Link href="/servis/eurorepar">Eurorepar nedir?</Link></li>
          <li><Link href="/servis/garanti">Garanti</Link></li>
          <li><Link href="/servis#belirti">Belirti rehberi</Link></li>
          <li><Link href="/servis#bakim-gunu">Bakım günü</Link></li>
          <li><Link href="/servis/markalar">Markalar ve modeller</Link></li>
          <li><a href={isletme.instagram.servis} target="_blank" rel="noopener noreferrer">Servis Instagram</a></li>
        </ul>
      </div>
      <div>
        <h2><Link href="/ikinci-el">Dinç Plaza</Link></h2>
        <ul>
          <li><Link href="/ikinci-el#araclar">2. el araçlar</Link></li>
          <li><Link href="/ikinci-el#istek">Araç isteği</Link></li>
          <li><Link href="/ikinci-el#sat">Satış ve takas</Link></li>
          <li><a href={isletme.sahibinden} target="_blank" rel="noopener noreferrer">sahibinden mağazası</a></li>
          <li><a href={isletme.instagram.ikinciEl} target="_blank" rel="noopener noreferrer">2. el Instagram</a></li>
        </ul>
      </div>
      <div className="ab-hizmetler">
        <h2>Eurorepar hizmetleri</h2>
        <ul>{hizmetler.map((h) => <li key={h.href}><Link href={h.href}>{h.ad}</Link></li>)}</ul>
      </div>
      <div>
        <h2>Tokat&apos;ta marka servisi</h2>
        <ul>{markalar.map((m) => <li key={m.href}><Link href={m.href}>{m.ad} servisi</Link></li>)}</ul>
      </div>
      <div>
        <h2><Link href="/kurumsal">Kurumsal</Link></h2>
        <ul>
          <li><Link href="/blog">Blog</Link></li>
          <li><Link href="/iletisim">İletişim</Link></li>
          {yasalMetinler.map((m) => <li key={m.slug}><Link href={yasalYolu(m)}>{m.ad}</Link></li>)}
        </ul>
      </div>
    </nav>

    <div className="ab-duvar" aria-hidden="true"><div className="ab-tabela"><Tabela /></div></div>
    <div className="ab-son">
      <p>© {new Date().getFullYear()} {isletme.ad}, Tokat</p>
      {kunye.filter((k) => k.deger).map((k) => <p key={k.ad}>{k.ad}: {k.deger}</p>)}
    </div>
  </footer>
);
