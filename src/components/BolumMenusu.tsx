/** Sayfa içi menü */
export const BolumMenusu = ({ baglantilar }: { baglantilar: { ad: string; href: string }[] }) => (
  <nav className="bolum-menusu" aria-label="Bu sayfada">
    <ul>
      {baglantilar.map((b) => <li key={b.href}><a href={b.href}>{b.ad}</a></li>)}
    </ul>
  </nav>
);
