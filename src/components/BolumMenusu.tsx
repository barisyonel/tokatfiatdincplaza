/** Sayfa içi menü. Her bölümün kendi renginde görünür. */
export const BolumMenusu = ({ dunya, baglantilar }: { dunya: "ikinciel" | "servis"; baglantilar: { ad: string; href: string }[] }) => (
  <nav className={`bolum-menusu bolum-${dunya}`} aria-label="Bu sayfada">
    <ul>
      {baglantilar.map((b) => <li key={b.href}><a href={b.href}>{b.ad}</a></li>)}
    </ul>
  </nav>
);
