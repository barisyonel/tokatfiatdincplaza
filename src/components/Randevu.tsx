"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { whatsappLinki } from "@/data/isletme";
import type { IslemGrubu } from "@/data/servis";
import { BELIRTI_OLAYI } from "./BelirtiBulucu";

export type RandevuMarkasi = { ad: string; modeller: string[] };
type Props = { markalar: RandevuMarkasi[]; gruplar: IslemGrubu[]; ilkMarka?: string; ilkGrup?: string };

const BASKA = "Başka marka";
const BASKA_MODEL = "Listede yok";
const BILMIYORUM = "Nedenini bilmiyorum, bakılsın";
const YAKITLAR = ["Benzin", "Dizel", "Hibrit", "LPG", "Elektrik"];
const VITESLER = ["Manuel", "Otomatik"];
const SAATLER = ["Sabah", "Öğleden sonra", "Fark etmez"];
const YILLAR = Array.from({ length: 33 }, (_, i) => String(2027 - i));
const ADIMLAR = ["Araç", "İşlem", "Zaman", "Gönder"];

const bos = {
  marka: "", model: "", digerModel: "", yil: "", yakit: "", vites: "", km: "", garanti: "",
  islemler: [] as string[], sikayet: "", gun: "", saat: "Fark etmez", ad: "",
};
type Form = typeof bos;

const bugun = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const gunYaz = (gun: string) =>
  new Date(`${gun}T12:00:00`).toLocaleDateString("tr-TR", { day: "numeric", month: "long", weekday: "long" });

const hataBul = (adim: number, f: Form): string => {
  if (adim === 0) {
    if (!f.marka) return "Aracınızın markasını seçin.";
    if (f.marka !== BASKA && !f.model) return "Modeli seçin. Listede yoksa “Listede yok” deyin.";
    if ((f.marka === BASKA || f.model === BASKA_MODEL) && !f.digerModel.trim()) return "Aracınızın adını yazın.";
    if (!f.yil) return "Model yılını seçin.";
  }
  if (adim === 1 && f.islemler.length === 0) return "En az bir işlem seçin. Emin değilseniz “Nedenini bilmiyorum” deyin.";
  if (adim === 2 && f.gun && f.gun < bugun()) return "Bugün veya sonrası için bir gün seçin.";
  return "";
};

const ozetle = (f: Form): [string, string][] => {
  const model = f.marka === BASKA || f.model === BASKA_MODEL ? f.digerModel.trim() : f.model;
  const satirlar: [string, string][] = [
    ["Araç", [f.yil, f.marka === BASKA ? "" : f.marka, model].filter(Boolean).join(" ")],
    ["Yakıt ve vites", [f.yakit, f.vites].filter(Boolean).join(", ")],
    ["Kilometre", f.km && `${Number(f.km).toLocaleString("tr-TR")} km`],
    ["Garanti", f.garanti],
    ["İşlemler", f.islemler.join(", ")],
    ["Şikâyet", f.sikayet.trim()],
    ["Tercih edilen gün", [f.gun && gunYaz(f.gun), f.gun && f.saat !== "Fark etmez" ? f.saat.toLocaleLowerCase("tr") : ""].filter(Boolean).join(", ") || "Fark etmez"],
    ["Ad", f.ad.trim()],
  ];
  return satirlar.filter(([, deger]) => deger);
};

const Secenekler = ({ ad, etiket, secenekler, deger, degistir }: {
  ad: string; etiket: string; secenekler: string[]; deger: string; degistir: (s: string) => void;
}) => (
  <fieldset>
    <legend>{etiket}</legend>
    <div className="markalar">
      {secenekler.map((s) => (
        <label key={s}>
          <input type="radio" name={ad} checked={deger === s} onChange={() => degistir(s)} />
          <span>{s}</span>
        </label>
      ))}
    </div>
  </fieldset>
);

/** Dört adımlı randevu isteği. Sonunda WhatsApp mesajı açılır, bu sitede hiçbir bilgi saklanmaz. */
export const Randevu = ({ markalar, gruplar, ilkMarka = "", ilkGrup }: Props) => {
  const [f, setF] = useState<Form>({ ...bos, marka: ilkMarka });
  const [adim, setAdim] = useState(0);
  const [hata, setHata] = useState("");
  const baslik = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ekle = (e: Event) => {
      const belirti = (e as CustomEvent<string>).detail;
      setF((once) => ({
        ...once,
        sikayet: once.sikayet.includes(belirti) ? once.sikayet : [once.sikayet.trim(), belirti].filter(Boolean).join(", ").slice(0, 400),
        islemler: once.islemler.length ? once.islemler : [BILMIYORUM],
      }));
    };
    window.addEventListener(BELIRTI_OLAYI, ekle);
    return () => window.removeEventListener(BELIRTI_OLAYI, ekle);
  }, []);

  const yaz = (yeni: Partial<Form>) => { setHata(""); setF((once) => ({ ...once, ...yeni })); };
  const git = (hedef: number) => {
    setHata("");
    setAdim(hedef);
    requestAnimationFrame(() => baslik.current?.focus());
  };
  const isiDegistir = (ad: string) =>
    yaz({ islemler: f.islemler.includes(ad) ? f.islemler.filter((x) => x !== ad) : [...f.islemler, ad] });

  const gonder = (e: React.FormEvent) => {
    e.preventDefault();
    const sorun = hataBul(adim, f);
    if (sorun) return setHata(sorun);
    if (adim < 3) return git(adim + 1);
    const mesaj = ["Merhaba, Eurorepar servis için randevu almak istiyorum.", ...ozetle(f).map(([k, v]) => `${k}: ${v}`)].join("\n");
    window.open(whatsappLinki(mesaj), "_blank", "noopener,noreferrer");
  };

  const modeller = markalar.find((m) => m.ad === f.marka)?.modeller ?? [];
  const elle = f.marka === BASKA || f.model === BASKA_MODEL;

  return (
    <form className="isemri" onSubmit={gonder} noValidate>
      <div className="isemri-bas">
        <h2 id="randevu-baslik">Servis randevusu isteyin</h2>
        <p>Aracı ve işlemi seçin, WhatsApp&apos;tan gönderin. Kesin gün ve saati biz onaylarız.</p>
      </div>

      <ol className="r-adimlar">
        {ADIMLAR.map((ad, i) => (
          <li key={ad} aria-current={i === adim ? "step" : undefined} className={i < adim ? "bitti" : undefined}>
            {i < adim ? <button type="button" onClick={() => git(i)}>{ad}</button> : <span>{ad}</span>}
          </li>
        ))}
      </ol>

      <h3 ref={baslik} tabIndex={-1} className="r-baslik">
        {["Hangi araç gelecek?", "Ne yaptırmak istiyorsunuz?", "Size ne zaman uyar?", "Kontrol edip gönderin"][adim]}
      </h3>

      {adim === 0 && (
        <>
          {f.sikayet && <p className="r-not">Şikâyetiniz forma eklendi: {f.sikayet}</p>}
          <Secenekler ad="marka" etiket="Marka" secenekler={[...markalar.map((m) => m.ad), BASKA]} deger={f.marka} degistir={(marka) => yaz({ marka, model: "", digerModel: "" })} />
          {modeller.length > 0 && (
            <Secenekler ad="model" etiket={`${f.marka} modeli`} secenekler={[...modeller, BASKA_MODEL]} deger={f.model} degistir={(model) => yaz({ model })} />
          )}
          {elle && (
            <label className="alan">
              <span>{f.marka === BASKA ? "Marka ve model" : "Model"}</span>
              <input type="text" value={f.digerModel} maxLength={60} onChange={(e) => yaz({ digerModel: e.target.value })} />
            </label>
          )}
          <div className="isemri-ikili">
            <label className="alan">
              <span>Model yılı</span>
              <select value={f.yil} onChange={(e) => yaz({ yil: e.target.value })}>
                <option value="">Seçin</option>
                {YILLAR.map((y) => <option key={y}>{y}</option>)}
              </select>
            </label>
            <label className="alan">
              <span>Kilometre (isteğe bağlı)</span>
              <input type="text" inputMode="numeric" value={f.km && Number(f.km).toLocaleString("tr-TR")} onChange={(e) => yaz({ km: e.target.value.replace(/\D/g, "").slice(0, 7) })} />
            </label>
          </div>
          <div className="isemri-ikili">
            <Secenekler ad="yakit" etiket="Yakıt (isteğe bağlı)" secenekler={YAKITLAR} deger={f.yakit} degistir={(yakit) => yaz({ yakit })} />
            <Secenekler ad="vites" etiket="Vites (isteğe bağlı)" secenekler={VITESLER} deger={f.vites} degistir={(vites) => yaz({ vites })} />
          </div>
          <Secenekler ad="garanti" etiket="Fabrika garantisi (isteğe bağlı)" secenekler={["Sürüyor", "Bitti", "Bilmiyorum"]} deger={f.garanti} degistir={(garanti) => yaz({ garanti })} />
        </>
      )}

      {adim === 1 && (
        <>
          <div className="r-gruplar">
            {gruplar.map((g) => {
              const sayi = g.islemler.filter((i) => f.islemler.includes(i)).length;
              return (
                <details key={g.ad} open={g.ad === ilkGrup || undefined}>
                  <summary><span>{g.ad}</span>{sayi > 0 && <b>{sayi} seçili</b>}</summary>
                  <ul className="isler">
                    {g.islemler.map((ad) => <Islem key={ad} ad={ad} secili={f.islemler.includes(ad)} degistir={isiDegistir} />)}
                  </ul>
                </details>
              );
            })}
          </div>
          <ul className="isler"><Islem ad={BILMIYORUM} secili={f.islemler.includes(BILMIYORUM)} degistir={isiDegistir} /></ul>
          <label className="alan">
            <span>Şikâyetiniz (isteğe bağlı)</span>
            <textarea rows={3} maxLength={400} value={f.sikayet} placeholder="Sabah ilk çalıştırmada ses geliyor" onChange={(e) => yaz({ sikayet: e.target.value })} />
          </label>
        </>
      )}

      {adim === 2 && (
        <>
          <label className="alan">
            <span>Tercih ettiğiniz gün (isteğe bağlı)</span>
            <input type="date" value={f.gun} min={bugun()} onChange={(e) => yaz({ gun: e.target.value })} />
          </label>
          <Secenekler ad="saat" etiket="Günün hangi saati?" secenekler={SAATLER} deger={f.saat} degistir={(saat) => yaz({ saat })} />
          <label className="alan">
            <span>Adınız (isteğe bağlı)</span>
            <input type="text" autoComplete="name" value={f.ad} maxLength={60} onChange={(e) => yaz({ ad: e.target.value })} />
          </label>
        </>
      )}

      {adim === 3 && (
        <dl className="r-ozet">
          {ozetle(f).map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
      )}

      <div className="isemri-son">
        <p role="alert" className="hata">{hata}</p>
        <div className="dugmeler">
          <button type="submit" className="s-dugme">{["İşlem seçimine geçin", "Zaman seçimine geçin", "Özeti görün", "WhatsApp'ta aç"][adim]}</button>
          {adim > 0 && <button type="button" className="r-geri" onClick={() => git(adim - 1)}>Geri dönün</button>}
        </div>
        <p className="saklanmaz">Yazdıklarınız bu sitede saklanmaz. Mesajı göndermeden önce WhatsApp&apos;ta görürsünüz. <Link href="/kurumsal/kvkk-aydinlatma-metni">Aydınlatma metni</Link></p>
      </div>
    </form>
  );
};

const Islem = ({ ad, secili, degistir }: { ad: string; secili: boolean; degistir: (ad: string) => void }) => (
  <li>
    <label>
      <input type="checkbox" checked={secili} onChange={() => degistir(ad)} />
      <span className="kutu" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 13l5 5L20 5" /></svg></span>
      <span className="is-ad">{ad}</span>
    </label>
  </li>
);
