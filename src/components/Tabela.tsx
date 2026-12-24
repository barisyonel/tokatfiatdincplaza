/** Showroom duvarındaki tabela: iki yanında üçer çizgi olan DİNÇ PLAZA yazısı. */
const Cizgiler = ({ ters = false }: { ters?: boolean }) => (
  <svg viewBox="0 0 22 24" aria-hidden="true" style={ters ? { transform: "scaleX(-1)" } : undefined}>
    <path d="M0 1h22l-2 6H0zM0 9h19l-2 6H0zM0 17h16l-2 6H0z" fill="currentColor" />
  </svg>
);

export const Tabela = () => (
  <span className="tabela">
    <Cizgiler />
    {/* Harfin bozuk noktası kırpılır, yerine CSS ile düzgün nokta çizilir */}
    <span>D<span className="tabela-i"><span>İ</span></span>NÇ PLAZA</span>
    <Cizgiler ters />
  </span>
);
