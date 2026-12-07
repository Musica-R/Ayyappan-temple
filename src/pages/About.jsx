import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaOm, FaPrayingHands, FaMapMarkerAlt, FaClock, FaPlaceOfWorship, FaCalendarAlt,
  FaTree, FaHandsHelping, FaChevronDown, FaArrowRight, FaQuoteLeft, FaPhoneAlt,
  FaLandmark, FaRoute, FaHourglassHalf, FaLeaf, FaSeedling, FaGraduationCap, FaMusic, FaBookOpen,
} from 'react-icons/fa';
import { GiLotus } from 'react-icons/gi';
import Reveal from '../components/Reveal.jsx';
import SmartImg from '../components/SmartImg.jsx';
import { useLang } from '../utils/LanguageContext.jsx';
import '../stylesheet/about.css';

const PUBLIC = process.env.PUBLIC_URL || '';
const HERO_BG = `${PUBLIC}/assets/bc1.webp`;

/* one icon for each highlight card (same order as t.highlights.items) */
const HL_ICONS = [FaPlaceOfWorship, FaPrayingHands, FaOm, FaCalendarAlt, FaTree, FaHandsHelping];

/* journey photos (same order as t.abx.journey)
   if any file has a different name or extension, edit it in this list */
const JOURNEY_IMGS = [
  '/assets/r1.jpeg', '/assets/r2.webp', '/assets/r3.jpeg', '/assets/r4.jpeg',
  '/assets/r5.jpeg', '/assets/r6.webp', '/assets/r7.jpeg', '/assets/r8.jpeg',
  '/assets/r9.jpeg', '/assets/r10.jpeg', '/assets/r11.jpeg', '/assets/r12.jpeg',
  '/assets/r13.jpeg', '/assets/m10.jpg', '/assets/r15.jpeg', '/assets/r16.jpeg',
  '/assets/r17.jpeg','/assets/r18.jpeg', '/assets/r19.jpeg', '/assets/r20.jpeg',
];
const journeySrc = (k) => JOURNEY_IMGS[k];

/* ───────── Silasthapanam announcement settings ───────── */
const EVENT_AT = new Date('2026-11-05T07:10:00+05:30').getTime();      // muhurtham start (IST)
const HIDE_AFTER = new Date('2026-11-06T23:59:59+05:30').getTime();    // banner disappears after this

/* countdown to the ceremony; also tells the banner when to hide itself */
function useCountdown(target, hideAfter) {
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30000);
    return () => clearInterval(id);
  }, []);
  const diff = Math.max(0, target - now);
  return {
    show: now < hideAfter,
    done: diff === 0,
    d: Math.floor(diff / 86400000),
    h: Math.floor((diff % 86400000) / 3600000),
    m: Math.floor((diff % 3600000) / 60000),
  };
}


/* ───────── Heritage / vision content (English + Malayalam) ─────────
   Tamil visitors see the English text until a Tamil version is added here. */
const HERITAGE = {
  en: {
    eyebrow: 'Our Heritage',
    title: 'Not Just a Temple… A Heritage!',
    sub: 'The strength of faith… A source of inner strength… A sanctuary of courage, hope and fearlessness.',
    lead: 'A heritage that had lost its wings is now spreading them and rising again, from the darkness of oblivion to the light of its former glory; from history to revival.',
    cards: [
      { t: 'Rooted in Ancient Land', d: 'The megalithic monuments at Kava in Malampuzha are part of the ancient history that lies buried in the soil of Palakkad. They are markers of ancient ways of life and beliefs. Ayyappankadu in Puthussery is not far from this historic land, and even today people travel from Kava to Ayyappankadu along the forest path.' },
      { t: 'Questions History Is Asking', d: 'How old is this route? Does Ayyappankadu have a connection with ancient cultures? History is searching for answers! The abandoned ponds still remain as remnants of memories from the past, when they were once part of people’s everyday lives and culture.' },
      { t: 'A Greatness Lost to Time', d: 'According to local belief, Ayyappankadu was once a prominent centre of worship. The Deva Prashnam (traditional astrological ritual inquiry) has indicated the presence of a remarkable personality who excelled in temple architecture and local governance, and that arts and music held an important place here. Who was this remarkable personality? The search continues!' },
    ],
    idolEyebrow: 'The Vision Revealed in the Idol',
    idolLines: ['A crown of matted hair. A halo. A prayer rosary.', 'Ayyappan seated in a heroic posture, absorbed in meditation.', 'Half-open eyes. Meditation within; alertness without.'],
    idolPillars: [['The meditation', 'of a yogi'], ['The valour', 'of a warrior'], ['The grandeur', 'of royalty']],
    idolClose: 'A symbol of self-discipline, wisdom and strength.',
    natEyebrow: 'Nature and Worship',
    natTitle: 'A Sacred Land Where Nature and Trees Are Part of Worship',
    natText: 'The soul of Ayyappankadu is rooted in the eternal vision of seeing the Divine in nature and experiencing the life force of nature in the Divine. The tall bilva trees, palm trees and Indian gooseberry trees standing around the temple evoke the divine concepts of Mahalakshmi, Mahavishnu, Shiva and Ahirbudhnya, as well as the spiritual presence of the Nagas (serpent deities).',
    trees: ['Bilva', 'Palm', 'Indian gooseberry'],
    natCall: 'Let us protect nature. Let us preserve our heritage.',
    dreamEyebrow: 'A Greater Dream',
    dreamTitle: 'More Than the Reconstruction of a Temple',
    dreamSub: 'Ayyappankadu’s vision goes far beyond rebuilding a shrine.',
    dream: [
      { t: 'Devotion and Righteousness', d: 'A centre of devotion and righteousness' },
      { t: 'Education and Values', d: 'A centre of education and values' },
      { t: 'Arts and Music', d: 'A platform for arts and musical culture' },
      { t: 'Conserving Nature', d: 'A model for the conservation of nature' },
      { t: 'For the Next Generation', d: 'A place that passes heritage on to the next generation' },
    ],
    dreamClose: ['The temple must rise. Our heritage must be reclaimed. Our culture must flourish.', 'Let us seek our history. Let us reclaim our heritage!'],
    dreamNote: 'This is not merely the renovation of a temple. It is the spiritual and cultural revival of an entire region.',
    joinEyebrow: 'Come… Let Us Join Hands!',
    joinTitle: 'Punarpratishta Mahotsavam',
    joinSub: 'Re-consecration festival',
    joinDateL: 'Date', joinDate: '27 January 2027',
    joinText: 'Everyone is invited to participate in the Punarpratishta Mahotsavam and to witness the sacred moments at this divine abode.',
    joinMotto: 'Our faith. Our heritage. Our responsibility.',
    joinPray: 'May Ayyappankadu rise! May Dharma and culture flourish!',
    joinSaranam: 'Swamiye Saranam Ayyappa',
    joinMaha: 'Ayyappankadu is taking its first steps towards becoming a Maha Kshetram (a grand temple).',
    joinCta1: 'Call the Committee', joinCta2: 'Donate / Contact Details',
  },
  ml: {
    eyebrow: 'നമ്മുടെ പൈതൃകം',
    title: 'ഇത് വെറുമൊരു ക്ഷേത്രമല്ല… ഒരു പൈതൃകമാണ്!',
    sub: 'വിശ്വാസത്തിന്റെ കരുത്ത്… ആത്മബലത്തിന്റെ ഉറവിടം… ധൈര്യത്തിന്റെയും പ്രതീക്ഷയുടെയും നിർഭയത്വത്തിന്റെയും സങ്കേതം.',
    lead: 'ചിറകറ്റുപോയ ഒരു പൈതൃകം ഇതാ വീണ്ടും ചിറകുവിടർത്തി ഉയരുന്നു; വിസ്മൃതിയുടെ ഇരുളിൽ നിന്ന് പഴയ പ്രതാപത്തിന്റെ വെളിച്ചത്തിലേക്ക്; ചരിത്രത്തിൽ നിന്ന് പുനരുജ്ജീവനത്തിലേക്ക്.',
    cards: [
      { t: 'പുരാതന മണ്ണിൽ വേരുറച്ച്', d: 'മലമ്പുഴയിലെ കാവയിലുള്ള മഹാശില സ്മാരകങ്ങൾ പാലക്കാടിന്റെ മണ്ണിൽ ഉറങ്ങിക്കിടക്കുന്ന പുരാതന ചരിത്രത്തിന്റെ ഭാഗമാണ്. പുരാതന ജീവിതരീതികളുടെയും വിശ്വാസങ്ങളുടെയും അടയാളങ്ങളാണ് അവ. പുതുശ്ശേരിയിലെ അയ്യപ്പൻകാട് ഈ ചരിത്രഭൂമിയിൽ നിന്ന് അധികം അകലെയല്ല. ഇന്നും കാവയിൽ നിന്ന് അയ്യപ്പൻകാട്ടിലേക്ക് വനപാതയിലൂടെ ആളുകൾ സഞ്ചരിക്കുന്നു.' },
      { t: 'ചരിത്രം തേടുന്ന ചോദ്യങ്ങൾ', d: 'ഈ പാതയ്ക്ക് എത്ര പഴക്കമുണ്ട്? അയ്യപ്പൻകാടിന് പുരാതന സംസ്കാരങ്ങളുമായി ബന്ധമുണ്ടോ? ചരിത്രം ഉത്തരം തേടുകയാണ്! ഒരുകാലത്ത് ജനങ്ങളുടെ നിത്യജീവിതത്തിന്റെയും സംസ്കാരത്തിന്റെയും ഭാഗമായിരുന്ന ഉപേക്ഷിക്കപ്പെട്ട കുളങ്ങൾ ഇന്നും ഭൂതകാല സ്മരണകളുടെ ശേഷിപ്പുകളായി നിലകൊള്ളുന്നു.' },
      { t: 'കാലം മറച്ച മഹത്വം', d: 'നാട്ടുവിശ്വാസമനുസരിച്ച് അയ്യപ്പൻകാട് ഒരുകാലത്ത് പ്രധാന ആരാധനാകേന്ദ്രമായിരുന്നു. ക്ഷേത്രവാസ്തുവിലും നാട്ടുഭരണത്തിലും മികവു പുലർത്തിയ ഒരു മഹദ്‌വ്യക്തിയുടെ സാന്നിധ്യം ദേവപ്രശ്നത്തിൽ തെളിഞ്ഞിട്ടുണ്ട്. കലകൾക്കും സംഗീതത്തിനും ഇവിടെ പ്രധാന സ്ഥാനമുണ്ടായിരുന്നതായും സൂചനകളുണ്ട്. ആരായിരുന്നു ആ മഹദ്‌വ്യക്തി? അന്വേഷണം തുടരുന്നു!' },
    ],
    idolEyebrow: 'വിഗ്രഹത്തിൽ തെളിയുന്ന ദർശനം',
    idolLines: ['ജടാമകുടം. പ്രഭാവലയം. ജപമാല.', 'ധ്യാനത്തിൽ ലയിച്ച്, വീരാസനത്തിൽ ഇരിക്കുന്ന അയ്യപ്പൻ.', 'പാതി തുറന്ന കണ്ണുകൾ. അകമേ ധ്യാനം; പുറമേ ജാഗ്രത.'],
    idolPillars: [['യോഗിയുടെ', 'ധ്യാനം'], ['യോദ്ധാവിന്റെ', 'വീര്യം'], ['രാജകീയമായ', 'പ്രൗഢി']],
    idolClose: 'ആത്മനിയന്ത്രണത്തിന്റെയും ജ്ഞാനത്തിന്റെയും ശക്തിയുടെയും പ്രതീകം.',
    natEyebrow: 'പ്രകൃതിയും ആരാധനയും',
    natTitle: 'പ്രകൃതിയും വൃക്ഷങ്ങളും ആരാധനയുടെ ഭാഗമായ പുണ്യഭൂമി',
    natText: 'പ്രകൃതിയിൽ ദൈവത്തെ കാണുകയും ദൈവത്തിൽ പ്രകൃതിയുടെ ജീവചൈതന്യം അനുഭവിക്കുകയും ചെയ്യുന്ന ശാശ്വത ദർശനത്തിലാണ് അയ്യപ്പൻകാടിന്റെ ആത്മാവ് വേരൂന്നിയിരിക്കുന്നത്. ക്ഷേത്രത്തിനു ചുറ്റും ഉയർന്നുനിൽക്കുന്ന കൂവളം, പന, നെല്ലി മരങ്ങൾ മഹാലക്ഷ്മി, മഹാവിഷ്ണു, ശിവൻ, അഹിർബുധ്ന്യൻ എന്നീ ദൈവസങ്കൽപ്പങ്ങളെയും നാഗങ്ങളുടെ ആത്മീയ സാന്നിധ്യത്തെയും ഓർമ്മിപ്പിക്കുന്നു.',
    trees: ['കൂവളം', 'പന', 'നെല്ലി'],
    natCall: 'നമുക്ക് പ്രകൃതിയെ സംരക്ഷിക്കാം. നമ്മുടെ പൈതൃകം കാത്തുസൂക്ഷിക്കാം.',
    dreamEyebrow: 'ഒരു വലിയ സ്വപ്നം',
    dreamTitle: 'ഒരു ക്ഷേത്ര പുനർനിർമ്മാണത്തിനും അപ്പുറം',
    dreamSub: 'അയ്യപ്പൻകാടിന്റെ കാഴ്ചപ്പാട് ഒരു ക്ഷേത്രം പുതുക്കിപ്പണിയുന്നതിനും ഏറെ അപ്പുറമാണ്.',
    dream: [
      { t: 'ഭക്തിയും ധർമ്മവും', d: 'ഭക്തിയുടെയും ധർമ്മത്തിന്റെയും കേന്ദ്രം' },
      { t: 'വിദ്യാഭ്യാസവും മൂല്യങ്ങളും', d: 'വിദ്യാഭ്യാസത്തിന്റെയും മൂല്യങ്ങളുടെയും കേന്ദ്രം' },
      { t: 'കലയും സംഗീതവും', d: 'കലകൾക്കും സംഗീത സംസ്കാരത്തിനും ഒരു വേദി' },
      { t: 'പ്രകൃതി സംരക്ഷണം', d: 'പ്രകൃതി സംരക്ഷണത്തിന് ഒരു മാതൃക' },
      { t: 'വരും തലമുറയ്ക്കായി', d: 'പൈതൃകം അടുത്ത തലമുറയ്ക്ക് കൈമാറുന്ന ഇടം' },
    ],
    dreamClose: ['ക്ഷേത്രം ഉയരണം. നമ്മുടെ പൈതൃകം വീണ്ടെടുക്കണം. നമ്മുടെ സംസ്കാരം തഴച്ചുവളരണം.', 'നമുക്ക് നമ്മുടെ ചരിത്രം തേടാം. നമ്മുടെ പൈതൃകം വീണ്ടെടുക്കാം!'],
    dreamNote: 'ഇത് വെറുമൊരു ക്ഷേത്ര നവീകരണമല്ല. ഒരു നാടിന്റെ ആത്മീയവും സാംസ്കാരികവുമായ പുനരുജ്ജീവനമാണ്.',
    joinEyebrow: 'വരൂ… നമുക്ക് കൈകോർക്കാം!',
    joinTitle: 'പുനഃപ്രതിഷ്ഠാ മഹോത്സവം',
    joinSub: 'പുനഃപ്രതിഷ്ഠാ ഉത്സവം',
    joinDateL: 'തീയതി', joinDate: '2027 ജനുവരി 27',
    joinText: 'പുനഃപ്രതിഷ്ഠാ മഹോത്സവത്തിൽ പങ്കെടുക്കാനും ഈ ദിവ്യസന്നിധിയിലെ പവിത്ര നിമിഷങ്ങൾക്ക് സാക്ഷ്യം വഹിക്കാനും എല്ലാവരെയും ക്ഷണിക്കുന്നു.',
    joinMotto: 'നമ്മുടെ വിശ്വാസം. നമ്മുടെ പൈതൃകം. നമ്മുടെ ഉത്തരവാദിത്തം.',
    joinPray: 'അയ്യപ്പൻകാട് ഉയരട്ടെ! ധർമ്മവും സംസ്കാരവും തഴയ്ക്കട്ടെ!',
    joinSaranam: 'സ്വാമിയേ ശരണമയ്യപ്പാ',
    joinMaha: 'അയ്യപ്പൻകാട് ഒരു മഹാക്ഷേത്രമാകാനുള്ള ആദ്യ ചുവടുകൾ വയ്ക്കുകയാണ്.',
    joinCta1: 'സമിതിയെ വിളിക്കുക', joinCta2: 'സംഭാവന / ബന്ധപ്പെടാൻ',
  },
};
const DREAM_ICONS = [FaPrayingHands, FaGraduationCap, FaMusic, FaLeaf, FaSeedling];
const HER_ICONS = [FaRoute, FaHourglassHalf, FaLandmark];
const JOIN_PHONE = '9847960323';

/* ───────── Photos for the heritage sections (Unsplash, free to use) ─────────
   Each key = Unsplash photo id.  To swap a picture, replace the id (the part after
   "images.unsplash.com/photo-").  If Unsplash can't load, the local fallback is shown. */
const UNS = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;
const PHOTOS = {
  road:    { id: '1560840510-a53340ca1948', alt: 'A quiet road under tall trees',            fb: '/assets/r3.jpeg' },
  lake:    { id: '1678780910715-9592ca6d2098', alt: 'A still pond among palm trees',        fb: '/assets/a4.jpg' },
  temple:  { id: '1652960245376-17eb4a87f98b', alt: 'Kerala temple with garlands',          fb: '/assets/back.webp' },
  forest:  { id: '1707444283046-533054837e5b', alt: 'A small shrine in the forest',         fb: '/assets/back.webp' },
  shrine:  { id: '1685677259744-3db9dce68f47', alt: 'A small wooden shrine with a red roof', fb: '/assets/r3.jpeg' },
  bell:    { id: '1685677260082-dbec4b1303ee', alt: 'A wooden temple with a bell',          fb: '/assets/a4.jpg' },
  palms:   { id: '1704365159747-1f7b8913044f', alt: 'Palm trees along a river',             fb: '/assets/bc1.webp' },
  elephant:{ id: '1652961573558-fd8de8cf4e77', alt: 'Decorated temple elephant',            fb: '/assets/bc1.webp' },
};

/* photo with automatic fallback chain:
   1) `local` (your own file in /public, e.g. "/images/new.webp")  2) Unsplash  3) local backup image */
function Pic({ k, w = 1200, className = '', local }) {
  const ph = PHOTOS[k];
  const chain = [local, UNS(ph.id, w), ph.fb].filter(Boolean);
  const [i, setI] = useState(0);
  const [dead, setDead] = useState(false);
  return (
    <img
      className={className}
      src={chain[i]}
      alt={ph.alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      style={dead ? { opacity: 0 } : undefined}
      onError={() => { if (i < chain.length - 1) setI(i + 1); else setDead(true); }}
    />
  );
}
const ROMAN = ['I', 'II', 'III'];
const HER_PICS = ['road', 'lake', 'temple'];
/* your own photos for the three chapters (put them in public/images/) */
const HER_LOCAL = ['/images/new1.webp', '/images/new2.webp', '/images/new3.webp'];

/* compact section heading (own component so sizes stay small) */
function Head({ title, sub, eyebrow, light = false }) {
  return (
    <div className={`ab-head ${light ? 'light' : ''}`}>
      {eyebrow && <span className="ab-eyebrow ab-eyebrow-c"><FaOm /> {eyebrow}</span>}
      <h2>{title}</h2>
      <span className="ab-head-line"><i /><GiLotus /><i /></span>
      {sub && <p>{sub}</p>}
    </div>
  );
}

export default function About() {
  const { t, lang } = useLang();
  const H = HERITAGE[lang] || HERITAGE.en;
  const [more, setMore] = useState(false);
  const x = t.abx;
  const s = t.silas;
  const cd = useCountdown(EVENT_AT, HIDE_AFTER);

  const facts = [
    [FaPrayingHands, t.about.deity, t.about.deityV],
    [FaClock, t.about.est, t.about.estV],
  ];

  return (
    <>
      {/* ================= hero banner with photo ================= */}
      <section className="ab-hero" style={{ backgroundImage: `url(${HERO_BG})` }}>
        <div className="ab-hero-shade" />
        <Reveal className="ab-hero-in">
          <span className="ab-om"><FaOm /></span>
          <h1>{t.about.title}</h1>
          <p>{t.about.eyebrow}</p>
        </Reveal>
      </section>


      {/* ================= story : photos + short text ================= */}
      <section className="ab-sec">
        <div className="container ab-intro">
          <Reveal dir="left" className="ab-photos">
            <SmartImg src="/assets/back.webp" alt="temple" className="ab-p ab-p1" />
            <SmartImg src="/assets/r3.jpeg" alt="" className="ab-p ab-p2" />
            <SmartImg src="/assets/a4.jpg" alt="" className="ab-p ab-p3" />
            <div className="ab-badge">
              <FaOm />
              <span><small>{t.about.est}</small><strong>{t.about.estV}</strong></span>
            </div>
          </Reveal>

          <div className="ab-text">
            <Reveal><span className="ab-eyebrow"><FaOm /> {t.about.eyebrow}</span></Reveal>
            <Reveal index={1}><h2 className="ab-h2">{t.about.historyTitle}</h2></Reveal>
            <Reveal index={2}><p className="ab-lead">{t.about.p1}</p></Reveal>

            <Reveal index={3}>
              <blockquote className="ab-quote">
                <FaQuoteLeft />
                <p>{t.about.p2}</p>
              </blockquote>
            </Reveal>

            {/* longer story stays hidden until the visitor asks for it */}
            <div className={`ab-more ${more ? 'open' : ''}`}>
              <div><p className="ab-history">{t.about.history}</p></div>
            </div>
            <button type="button" className={`ab-link ${more ? 'on' : ''}`} onClick={() => setMore(!more)} aria-expanded={more}>
              {t.about.more} <FaChevronDown />
            </button>

            <div className="ab-facts">
              {facts.map(([Ic, a, b], k) => (
                <Reveal key={k} index={k} className="ab-fact">
                  <span className="ab-fact-ic"><Ic /></span>
                  <span><small>{a}</small><strong>{b}</strong></span>
                </Reveal>
              ))}
            </div>
          </div>
        </div>

        
      {/* ================= silasthapanam announcement ================= */}
      {cd.show && (
        <section className="ab-sil">
          <div className="container">
            <Reveal className="ab-sil-card">
              <div className="ab-sil-main">
                <span className="ab-sil-tag"><FaCalendarAlt /> {s.eyebrow}</span>
                <h2>{s.title}</h2>
                <p className="ab-sil-sub">{s.subtitle}</p>
                <p className="ab-sil-temple"><FaMapMarkerAlt /> <span>{s.temple}</span></p>

                <div className="ab-sil-when">
                  <div><small>{s.dateL}</small><strong>{s.date}</strong></div>
                  <div><small>{s.timeL}</small><strong>{s.time}</strong></div>
                </div>

                {/* {cd.done ? (
                  <p className="ab-sil-done">{s.done}</p>
                ) : (
                  <div className="ab-sil-count" role="timer" aria-label={s.cdT}>
                    <span><b>{cd.d}</b><small>{s.dLabel}</small></span>
                    <span><b>{cd.h}</b><small>{s.hLabel}</small></span>
                    <span><b>{cd.m}</b><small>{s.mLabel}</small></span>
                  </div>
                )} */}
              </div>

              <div className="ab-sil-side">
                <h3>{s.guestsT}</h3>
                <ul className="ab-sil-guests">
                  {s.guests.map((g, k) => (
                    <li key={k}>
                      <span className="ab-sil-guest-ic"><FaPrayingHands /></span>
                      <div><strong>{g.n}</strong><small>{g.r}</small></div>
                    </li>
                  ))}
                </ul>

                <p className="ab-sil-org"><small>{s.orgL}</small><strong>{s.org}</strong></p>
                {/* <p className="ab-sil-invite">{s.invite}</p> */}

                <div className="ab-sil-btns">
                  <a href={`tel:${s.phone}`} className="ab-sil-call"><FaPhoneAlt /> {s.phone}</a>
                  <Link to="/renovation" className="ab-sil-ghost">{s.cta2} <FaArrowRight /></Link>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      )}
      </section>

      {/* ================= heritage : not just a temple (chapters with photos) ================= */}
      <section className="ab-sec ab-alt">
        <div className="container">
          <Head eyebrow={H.eyebrow} title={H.title} sub={H.sub} />

          <Reveal className="ab-her-hero">
            <Pic k="forest" w={1600} local="/images/new.webp" />
            <div className="ab-her-hero-cap">
              <span><FaOm /></span>
              <p>{H.lead}</p>
            </div>
          </Reveal>

          <div className="ab-chapters">
            {H.cards.map((c, k) => {
              const Ic = HER_ICONS[k];
              return (
                <Reveal key={k} dir={k % 2 ? 'right' : 'left'} className={`ab-chap ${k % 2 ? 'flip' : ''}`}>
                  <div className="ab-chap-img">
                    <Pic k={HER_PICS[k]} w={900} local={HER_LOCAL[k]} />
                    <span className="ab-chap-no">{ROMAN[k]}</span>
                  </div>
                  <div className="ab-chap-txt">
                    <span className="ab-card-ic"><Ic /></span>
                    <h3>{c.t}</h3>
                    <p>{c.d}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= our journey : photo moments ================= */}
      <section className="ab-sec">
        <div className="container">
          <Head eyebrow={x.journeyEyebrow} title={x.journeyTitle} sub={x.journeySub} />
          <div className="ab-journey">
            {x.journey.map((title, k) => (
              <Reveal key={k} index={k % 4} className="ab-jcard">
                <div className="ab-jimg">
                  <SmartImg src={journeySrc(k)} alt={title} className="ab-jpic" />
                  <span className="ab-jnum">{k + 1}</span>
                </div>
                <p>{title}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= the idol : features, symbols, guiding idea ================= */}
      <section className="ab-sec ab-alt">
        <div className="container">
          <Head eyebrow={x.deityEyebrow} title={x.deityTitle} sub={x.deitySub} />

          <Reveal className="ab-vision">
            <Pic k="bell" w={1400} className="ab-vision-bg" />
            <div className="ab-vision-in">
              <span className="ab-vision-eyebrow">{H.idolEyebrow}</span>
              {H.idolLines.map((l, k) => <p key={k}>{l}</p>)}
              <div className="ab-vision-pills">
                {H.idolPillars.map(([a, b], k) => (
                  <span key={k}><small>{a}</small><strong>{b}</strong></span>
                ))}
              </div>
              <em>{H.idolClose}</em>
            </div>
          </Reveal>

          <Reveal className="ab-tablewrap">
            <table className="ab-table">
              <thead>
                <tr>{x.tableHead.map((h, k) => <th key={k}>{h}</th>)}</tr>
              </thead>
              <tbody>
                {x.form.map((r, k) => (
                  <tr key={k}>
                    <td data-label={x.tableHead[0]}><strong>{r.p}</strong></td>
                    <td data-label={x.tableHead[1]}>{r.f}</td>
                    <td data-label={x.tableHead[2]}>{r.m}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>

          <h3 className="ab-sub">{x.chipsTitle}</h3>
          <div className="ab-chips">
            {x.chips.map(([a, b], k) => (
              <Reveal key={k} index={k} className="ab-chip">
                <strong>{a}</strong>
                <small>{b}</small>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= guiding idea band (pasha + ankusha) ================= */}
      <section className="ab-tattva">
        <div className="container">
          <Reveal className="ab-tattva-in">
            <span className="ab-tattva-eyebrow">{x.tattvaEyebrow}</span>
            <h2 className="ab-mantra">{x.mantra}</h2>
            <p>{x.mantraMeaning}</p>
          </Reveal>
          <div className="ab-roles">
            {x.roles.map((r, k) => (
              <Reveal key={k} index={k} className="ab-role">
                <h3>{r.t}</h3>
                <ul>
                  {r.pts.map((p, i) => <li key={i}>{p}</li>)}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= twelve shaktis ================= */}
      <section className="ab-sec ab-alt">
        <div className="container">
          <Head eyebrow={x.shaktiEyebrow} title={x.shaktiTitle} sub={x.shaktiSub} />
          <div className="ab-shaktis">
            {x.shaktis.map((sh, k) => (
              <Reveal key={k} index={k % 4} className="ab-sh">
                <span className="ab-sh-n">{String(k + 1).padStart(2, '0')}</span>
                <h3>{sh.t}</h3>
                <p>{sh.d}</p>
              </Reveal>
            ))}
          </div>
          <p className="ab-note">{x.note}</p>
        </div>
      </section>

      {/* ================= nature as worship (photo collage + text) ================= */}
      <section className="ab-sec">
        <div className="container ab-nat">
          <Reveal dir="left" className="ab-collage">
            <figure className="ab-col ab-col1"><Pic k="palms" w={900} local="/assets/m9.jpg" /></figure>
            <figure className="ab-col ab-col2"><Pic k="lake" w={700} local="/images/new2.webp"/></figure>
            <figure className="ab-col ab-col3"><Pic k="shrine" w={700} local="/assets/bc1.webp" /></figure>
            <span className="ab-col-seal"><FaTree /></span>
          </Reveal>

          <div className="ab-nat-text">
            <Reveal><span className="ab-eyebrow"><FaOm /> {H.natEyebrow}</span></Reveal>
            <Reveal index={1}><h2 className="ab-h2">{H.natTitle}</h2></Reveal>
            <Reveal index={2}><p className="ab-lead">{H.natText}</p></Reveal>
            <Reveal index={3} className="ab-trees">
              {H.trees.map((tr, k) => <span key={k}><FaTree /> {tr}</span>)}
            </Reveal>
            <Reveal index={4}><strong className="ab-nat-call">{H.natCall}</strong></Reveal>
          </div>
        </div>
      </section>

      {/* ================= highlights ================= */}
      <section className="ab-sec ab-alt">
        <div className="container">
          <Head title={t.highlights.title} sub={t.highlights.sub} />
          <div className="ab-grid">
            {t.highlights.items.map((h, k) => {
              const Ic = HL_ICONS[k] || FaOm;
              return (
                <Reveal key={k} index={k} className="ab-card">
                  <span className="ab-card-ic"><Ic /></span>
                  <div><h3>{h.t}</h3><p>{h.d}</p></div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= a greater dream (arch photo with petals around it) ================= */}
      <section className="ab-sec">
        <div className="container">
          <Head eyebrow={H.dreamEyebrow} title={H.dreamTitle} sub={H.dreamSub} />
          <div className="ab-dream">
            <div className="ab-dream-col">
              {H.dream.slice(0, 3).map((d, k) => {
                const Ic = DREAM_ICONS[k];
                return (
                  <Reveal key={k} index={k} dir="left" className="ab-dream-item">
                    <span className="ab-card-ic"><Ic /></span>
                    <div><h3>{d.t}</h3><p>{d.d}</p></div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal className="ab-arch">
              <Pic k="temple" w={800} local="/assets/r3.jpeg" />
              <span className="ab-arch-om"><FaOm /></span>
            </Reveal>

            <div className="ab-dream-col">
              {H.dream.slice(3).map((d, k) => {
                const Ic = DREAM_ICONS[k + 3];
                return (
                  <Reveal key={k} index={k} dir="right" className="ab-dream-item">
                    <span className="ab-card-ic"><Ic /></span>
                    <div><h3>{d.t}</h3><p>{d.d}</p></div>
                  </Reveal>
                );
              })}
              <Reveal index={2} dir="right" className="ab-dream-note">
                <strong>{H.dreamNote}</strong>
              </Reveal>
            </div>
          </div>

          <Reveal className="ab-dream-close">
            {H.dreamClose.map((l, k) => <p key={k}>{l}</p>)}
          </Reveal>
        </div>
      </section>

      {/* ================= path forward (a real sequence -> numbered) ================= */}
      <section className="ab-sec ab-alt">
        <div className="container">
          <Head title={t.reno.stepsTitle} sub={t.reno.sub} />
          <div className="ab-steps">
            {t.reno.steps.map((st, k) => (
              <Reveal key={k} index={k} className="ab-step">
                <span className="ab-num">{k + 1}</span>
                <p>{st}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= invitation : punarpratishta ================= */}
      <section className="ab-join">
        <Pic k="elephant" w={1600} className="ab-join-bg" local="/images/new1.webp" />
        <div className="ab-join-shade" />
        <div className="container">
          <Reveal className="ab-join-in">
            <span className="ab-join-eyebrow"><FaOm /> {H.joinEyebrow}</span>
            <h2>{H.joinTitle}</h2>
            <p className="ab-join-sub">{H.joinSub}</p>
            <div className="ab-join-date"><FaCalendarAlt /><span><small>{H.joinDateL}</small><strong>{H.joinDate}</strong></span></div>
            <p className="ab-join-text">{H.joinText}</p>
            <p className="ab-join-motto">{H.joinMotto}</p>
            <p className="ab-join-pray">{H.joinPray}</p>
            <div className="ab-join-btns">
              <a href={`tel:+91${JOIN_PHONE}`} className="ab-sil-call"><FaPhoneAlt /> {H.joinCta1}</a>
              <Link to="/contact" className="ab-join-ghost">{H.joinCta2} <FaArrowRight /></Link>
            </div>
            <p className="ab-join-maha">{H.joinMaha}</p>
            <strong className="ab-join-saranam">🙏 {H.joinSaranam} 🙏</strong>
            <small className="ab-credit">Photos: Unsplash</small>
          </Reveal>
        </div>
      </section>

      {/* ================= festivals strip ================= */}
      <section className="ab-fest">
        <div className="container">
          <div className="ab-fest-head">
            <h2>{t.festivals.title}</h2>
            <Link to="/festivals" className="ab-fest-all">{t.festivals.all} <FaArrowRight /></Link>
          </div>
          <div className="ab-fest-row">
            {t.festivals.items.map((f, k) => (
              <Reveal key={k} index={k} className="ab-fest-item">
                <span className="ab-fest-m">{f.m}</span>
                <strong>{f.t}</strong>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}