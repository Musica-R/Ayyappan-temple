import { useState } from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaPaperPlane, FaDirections, FaUniversity, FaCopy, FaCheck, FaUserTie } from 'react-icons/fa';
import Reveal from '../components/Reveal.jsx';
import { useLang } from '../utils/LanguageContext.jsx';
import '../stylesheet/contact.css';
import LightALamp from '../components/LightALamp.jsx';

/* Contact details – change them here only */
const PHONE_RAW = '9847960323';
const PHONE_SHOW = '+91 9847960323';
const PHONE_HREF = `tel:+91${PHONE_RAW}`;
const WHATSAPP_NUMBER = `91${PHONE_RAW}`; // country code + number, no "+" or spaces

/* Location – your Google Maps link */
const MAP_LINK = 'https://www.google.com/maps?q=10.7825761,76.7001539&z=17&hl=en';
/* Embedded map. For an exact pin, replace with the src from
   Google Maps > Share > Embed a map */
const MAP_EMBED =
  'https://www.google.com/maps?q=10.7825761,76.7001539&z=17&hl=en&output=embed';


/* Committee + donation details (English + Malayalam). Edit numbers here only. */
const BANK = { acc: '0008000100003995', ifsc: 'UTAX0PKDU97' };
const COMMITTEE = [
  { k: 'president', phones: ['9847960323', '98955177323'],
    en: { name: 'Prof. G. Shobharani', role: 'President', detail: 'Retd. Principal · Krishna Vihar, Vidyut Nagar, Palakkad' },
    ml: { name: 'പ്രൊഫ. ജി. ശോഭാറാണി', role: 'പ്രസിഡന്റ്', detail: 'റിട്ട. പ്രിൻസിപ്പൽ · കൃഷ്ണ വിഹാർ, വിദ്യുത് നഗർ, പാലക്കാട്' } },
  { k: 'secretary', phones: ['9539152612'],
    en: { name: 'Mrs. Radha Ramunni', role: 'Secretary', detail: 'Hereditary Trustee' },
    ml: { name: 'ശ്രീമതി രാധ രാമുണ്ണി', role: 'സെക്രട്ടറി', detail: 'പാരമ്പര്യ ട്രസ്റ്റി' } },
  { k: 'treasurer', phones: ['9446567504'],
    en: { name: 'Mrs. Saraswathi Antharjanam', role: 'Treasurer', detail: '' },
    ml: { name: 'ശ്രീമതി സരസ്വതി അന്തർജനം', role: 'ട്രഷറർ', detail: '' } },
];
const SUPPORT = {
  en: {
    eyebrow: 'Ayyappankadu Temple Protection Committee',
    title: 'Support the Renovation',
    sub: 'Reg. No. 3436/2029 · Puthussery, Palakkad',
    comTitle: 'Committee Members',
    bankTitle: 'Bank Account Details for Donations',
    accL: 'Account Number', ifscL: 'IFSC', copy: 'Copy', copied: 'Copied',
    thanks: 'Your help and support are valuable to the Ayyappankadu Temple renovation activities.',
    saranam: 'Swamiye Saranam Ayyappa',
    maha: 'Ayyappankadu is taking its first steps towards becoming a Maha Kshetram (a grand temple).',
  },
  ml: {
    eyebrow: 'അയ്യപ്പൻകാട് ക്ഷേത്ര സംരക്ഷണ സമിതി',
    title: 'നവീകരണത്തിന് കൈത്താങ്ങാകാം',
    sub: 'രജി. നമ്പർ 3436/2029 · പുതുശ്ശേരി, പാലക്കാട്',
    comTitle: 'സമിതി ഭാരവാഹികൾ',
    bankTitle: 'സംഭാവനയ്ക്കുള്ള ബാങ്ക് അക്കൗണ്ട് വിവരങ്ങൾ',
    accL: 'അക്കൗണ്ട് നമ്പർ', ifscL: 'IFSC', copy: 'പകർത്തുക', copied: 'പകർത്തി',
    thanks: 'അയ്യപ്പൻകാട് ക്ഷേത്ര നവീകരണ പ്രവർത്തനങ്ങൾക്ക് നിങ്ങളുടെ സഹായവും പിന്തുണയും വിലപ്പെട്ടതാണ്.',
    saranam: 'സ്വാമിയേ ശരണമയ്യപ്പാ',
    maha: 'അയ്യപ്പൻകാട് ഒരു മഹാക്ഷേത്രമാകാനുള്ള ആദ്യ ചുവടുകൾ വയ്ക്കുകയാണ്.',
  },
};

/* small copy-to-clipboard button */
function CopyBtn({ value, label, done }) {
  const [ok, setOk] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setOk(true);
      setTimeout(() => setOk(false), 1800);
    } catch { /* clipboard blocked: the number is still visible to copy by hand */ }
  };
  return (
    <button type="button" className="c-copy" onClick={copy} aria-label={`${label} ${value}`}>
      {ok ? <FaCheck /> : <FaCopy />} {ok ? done : label}
    </button>
  );
}

const EMPTY_FORM = { name: '', email: '', message: '' };

export default function Contact() {
  const { t, lang } = useLang();
  const S = SUPPORT[lang] || SUPPORT.en;
  const f = t.footer; // address lines live in the footer translations
  const [form, setForm] = useState(EMPTY_FORM);
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (sent) setSent(false);
  };

  const submit = (e) => {
    e.preventDefault();

    const text =
      `*New message from website*\n\n` +
      `*Name:* ${form.name.trim()}\n` +
      `*Email:* ${form.email.trim()}\n` +
      `*Message:* ${form.message.trim()}`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

    // Open WhatsApp (app on mobile, WhatsApp Web on desktop)
    const win = window.open(url, '_blank', 'noopener,noreferrer');
    if (!win) window.location.href = url; // fallback if popup is blocked

    setSent(true);
    setForm(EMPTY_FORM);
  };

  /* Three-line address */
  const address = (
    <>
      {f.addr1}<br />
      {f.addr2}<br />
      {f.addr3}
    </>
  );

  /* [icon, content, link (optional), opens in new tab?] */
  const rows = [
    [FaMapMarkerAlt, address, MAP_LINK, true],
    [FaPhoneAlt, PHONE_SHOW, PHONE_HREF, false],
  ];

  return (
    <>
      <section className="page-hero">
        <Reveal><h1>{t.contact.title}</h1><p>{t.contact.sub}</p></Reveal>
      </section>

      <section className="section">
        <div className="container contact-grid">
          <div className="c-info">
            {rows.map(([Ic, tx, href, external], k) => (
              <Reveal key={k} index={k} className="c-row">
                <Ic />
                {href ? (
                  <a
                    className="c-link"
                    href={href}
                    {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {tx}
                  </a>
                ) : (
                  <span>{tx}</span>
                )}
              </Reveal>
            ))}

            {/* Location map */}
            <Reveal index={2} className="c-map">
              <iframe
                title="Temple location"
                src={MAP_EMBED}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
              <a
                className="btn btn-maroon c-map-btn"
                href={MAP_LINK}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaDirections /> Open in Google Maps
              </a>
            </Reveal>
          </div>

          <Reveal index={1}>
            <form className="c-form" onSubmit={submit}>
              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder={t.contact.name}
              />
              <input
                required
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                placeholder={t.contact.email}
              />
              <textarea
                required
                rows="5"
                name="message"
                value={form.message}
                onChange={handleChange}
                placeholder={t.contact.msg}
              />
              <button className="btn btn-maroon" type="submit">
                <FaPaperPlane /> {t.contact.send}
              </button>
              {sent && <p className="thanks" role="status">{t.contact.thanks}</p>}
            </form>
          </Reveal>
        </div>
      </section>

      {/* ================= committee + donation details ================= */}
      <section className="section cream-2 c-support">
        <div className="container">
          <Reveal className="c-sup-head">
            <span className="c-sup-eyebrow">{S.eyebrow}</span>
            <h2>{S.title}</h2>
            <p>{S.sub}</p>
          </Reveal>

          <h3 className="c-sup-sub">{S.comTitle}</h3>
          <div className="c-com">
            {COMMITTEE.map((m, k) => {
              const L = m[lang] || m.en;
              return (
                <Reveal key={m.k} index={k} className="c-member">
                  <span className="c-member-ic"><FaUserTie /></span>
                  <small>{L.role}</small>
                  <strong>{L.name}</strong>
                  {L.detail && <em>{L.detail}</em>}
                  <div className="c-member-ph">
                    {m.phones.map((p) =>
                      /^\d{10}$/.test(p)
                        ? <a key={p} href={`tel:+91${p}`}><FaPhoneAlt /> {p}</a>
                        : <span key={p}><FaPhoneAlt /> {p}</span>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="c-bank">
            <h3><FaUniversity /> {S.bankTitle}</h3>
            <div className="c-bank-row">
              <span><small>{S.accL}</small><strong>{BANK.acc}</strong></span>
              <CopyBtn value={BANK.acc} label={S.copy} done={S.copied} />
            </div>
            <div className="c-bank-row">
              <span><small>{S.ifscL}</small><strong>{BANK.ifsc}</strong></span>
              <CopyBtn value={BANK.ifsc} label={S.copy} done={S.copied} />
            </div>
            <p className="c-bank-thanks">{S.thanks}</p>
          </Reveal>

          <Reveal className="c-sup-close">
            <p>{S.maha}</p>
            <strong>🙏 {S.saranam} 🙏</strong>
          </Reveal>
        </div>
      </section>

      <LightALamp />
    </>
  );
}