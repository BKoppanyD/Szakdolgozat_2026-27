import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { fetchTrainers } from '../services/api';

const FEATURES = [
  {
    title: '52+ Minősített Edző',
    desc: 'Ellenőrzött végzettségű szakemberek 10 szakterületen.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    ),
  },
  {
    title: 'Azonnali Foglalás',
    desc: 'Élő szabad idősávok dupla foglalás elleni védelemmel.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
  },
  {
    title: '14 Magyar Város',
    desc: 'Személyes teremben, online vagy hibrid formában is.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    title: 'Közvetlen Üzenet',
    desc: 'Kérdezz regisztráció nélkül közvetlenül az edződtől.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
];

const PROGRAMS = [
  {
    mediaClass: 'program-media-1',
    title: 'Erőnléti Edzés',
    desc: 'Szabad súlyos alapozás, erőemelés és mérhető teljesítménynövelés biztonságos technikával.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6.5 6.5h11M6.5 17.5h11M4 9v6M20 9v6M7 5v14M17 5v14" />
      </svg>
    ),
  },
  {
    mediaClass: 'program-media-2',
    title: 'Funkcionális Tréning',
    desc: 'Kettlebell, TRX és saját testsúlyos programok a dinamikus, atletikus mindennapokért.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
  {
    mediaClass: 'program-media-3',
    title: 'Testépítés & Forma',
    desc: 'Célzott izomtömeg-növelés, testkompozíció-optimalizálás és fenntartható makrótervezés.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <circle cx="12" cy="12" r="6" />
        <circle cx="12" cy="12" r="2" />
      </svg>
    ),
  },
  {
    mediaClass: 'program-media-4',
    title: 'Rehab & Gerinctréning',
    desc: 'Fájdalommentes mozgás, tartásjavítás és poszt-rehabilitációs visszaerősítés szakemberekkel.',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
  },
];

function HomePage() {
  const [trainers, setTrainers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showIntroModal, setShowIntroModal] = useState(false);

  useEffect(() => {
    let isCancelled = false;
    async function loadInitialTrainers() {
      setLoading(true);
      setError('');
      try {
        const data = await fetchTrainers();
        if (!isCancelled) setTrainers(Array.isArray(data) ? data : []);
      } catch (err) {
        if (!isCancelled) {
          setError(err.message || 'Nem sikerült csatlakozni a backend szerverhez (localhost:5000).');
        }
      } finally {
        if (!isCancelled) setLoading(false);
      }
    }
    loadInitialTrainers();
    return () => {
      isCancelled = true;
    };
  }, []);

  return (
    <div>
      {/* hero */}
      <section className="hero-gym">
        <div className="hero-bg-layer" aria-hidden="true" />
        <div className="hero-athlete-art d-none d-lg-flex" aria-hidden="true">
          <svg viewBox="0 0 420 460" fill="none" className="w-100 h-100" style={{ opacity: 0.22 }}>
            <circle cx="235" cy="180" r="155" stroke="#F5C518" strokeWidth="1.5" strokeDasharray="6 8" />
            <circle cx="235" cy="180" r="110" stroke="#FFFFFF" strokeWidth="1" strokeOpacity="0.35" />
            <path d="M120 260 L350 260" stroke="#F5C518" strokeWidth="6" strokeLinecap="round" />
            <rect x="132" y="218" width="22" height="84" rx="5" fill="#F5C518" />
            <rect x="106" y="232" width="18" height="56" rx="4" fill="#FFFFFF" />
            <rect x="316" y="218" width="22" height="84" rx="5" fill="#F5C518" />
            <rect x="346" y="232" width="18" height="56" rx="4" fill="#FFFFFF" />
          </svg>
        </div>

        <div className="container hero-content">
          <div className="row">
            <div className="col-12 col-lg-7">
              <p className="hero-kicker mb-3">
                Építs erősebb fizikumot.<br />
                Edzz a legjobbakkal országszerte.
              </p>

              <h1 className="hero-h1 mb-4">
                <span className="d-block text-white">TALÁLD MEG A</span>
                <span className="d-block text-gold">TÖKÉLETES EDZŐDET</span>
              </h1>

              <p className="text-muted-gym mb-4" style={{ maxWidth: '540px', lineHeight: 1.7 }}>
                Válogass ellenőrzött magyar személyi edzők közül szakterület, város, edzésmód és
                óradíj alapján. Foglalj élő szabad időpontot vagy küldj üzenetet pár kattintással.
              </p>

              <div className="d-flex flex-wrap gap-3">
                <a href="#edzok" className="btn-gold">
                  Edzők böngészése &rarr;
                </a>
                <button
                  type="button"
                  className="btn-ghost-gym"
                  onClick={() => setShowIntroModal(true)}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <polygon points="6 4 20 12 6 20 6 4" />
                  </svg>
                  Hogyan működik?
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* features */}
      <section className="container feature-strip-wrap mb-5" aria-label="Platform előnyei">
        <div className="feature-strip">
          <div className="row g-0">
            {FEATURES.map((item, idx) => (
              <div className="col-12 col-sm-6 col-lg-3 feature-strip-item" key={idx}>
                <div className="d-flex align-items-start gap-3">
                  <span className="feature-icon-circle" aria-hidden="true">
                    {item.icon}
                  </span>
                  <div>
                    <h2 className="font-heading h6 mb-1">{item.title}</h2>
                    <p className="small text-muted-gym mb-0 lh-sm">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* programs */}
      <section id="programok" className="container py-5">
        <div className="text-center mb-5">
          <span className="eyebrow-text mb-2">Kiemelt szakterületek</span>
          <h2 className="font-heading display-5 mb-2">
            PROGRAMOK <span className="text-gold">MINDEN CÉLRA</span>
          </h2>
          <p className="text-muted-gym mx-auto mb-0" style={{ maxWidth: '580px' }}>
            Az interaktív kategóriaszűrés a 2. részben kapcsolódik ezekhez a programkártyákhoz.
          </p>
        </div>

        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-4 g-4">
          {PROGRAMS.map((prog, idx) => (
            <div className="col" key={idx}>
              <article className="program-card">
                <div className={`program-card-media ${prog.mediaClass}`}>
                  <div className="position-relative z-1 d-flex flex-column align-items-center" style={{ color: 'rgba(245, 197, 24, 0.85)' }}>
                    <div
                      className="rounded-3 d-flex align-items-center justify-content-center mb-2"
                      style={{
                        width: 56,
                        height: 56,
                        backgroundColor: 'rgba(10, 10, 10, 0.72)',
                        border: '1px solid rgba(245, 197, 24, 0.45)',
                      }}
                    >
                      {prog.icon}
                    </div>
                    <span className="eyebrow-text" style={{ fontSize: '0.66rem' }}>
                      Szakmai program
                    </span>
                  </div>
                </div>

                <div className="p-4 d-flex flex-column flex-grow-1">
                  <div className="d-flex align-items-center gap-2 mb-2">
                    <span className="text-gold">{prog.icon}</span>
                    <h3 className="font-heading h5 mb-0">{prog.title}</h3>
                  </div>
                  <p className="small text-muted-gym flex-grow-1 mb-4 lh-base">
                    {prog.desc}
                  </p>
                  <a href="#edzok" className="program-link mt-auto">
                    Edzők megtekintése &rarr;
                  </a>
                </div>
              </article>
            </div>
          ))}
        </div>
      </section>

      {/* trainers */}
      <section id="edzok" className="container py-5">
        <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-end gap-2 mb-4">
          <div>
            <span className="eyebrow-text mb-2">1. rész – Élő adatbázis-kapcsolat</span>
            <h2 className="font-heading display-5 mb-0">
              INDULÓ <span className="text-gold">EDZŐI LISTA</span>
            </h2>
          </div>
          {!loading && !error && (
            <p className="small text-muted-gym mb-1">
              Betöltve a backendről: <strong className="text-gold">{trainers.length}</strong> edző
            </p>
          )}
        </div>

        {loading && (
          <div className="text-center py-5" role="status">
            <div className="spinner-border text-gold" aria-hidden="true" />
            <p className="mt-2 small text-muted-gym">Kapcsolódás a backend API-hoz...</p>
          </div>
        )}

        {!loading && error && (
          <div className="alert-gym-danger" role="alert">
            {error}
          </div>
        )}

        {!loading && !error && (
          <div className="row row-cols-1 row-cols-md-2 g-4">
            {trainers.map((trainer) => (
              <div className="col" key={trainer.id}>
                <article className="trainer-card-gym p-4 h-100 d-flex flex-column">
                  <div className="d-flex align-items-start gap-3 mb-3">
                    <img
                      src={trainer.image_url}
                      alt={`${trainer.name} portré`}
                      className="trainer-avatar-gym"
                    />
                    <div className="flex-grow-1">
                      <div className="d-flex justify-content-between align-items-start gap-2">
                        <h3 className="font-heading h5 mb-1">{trainer.name}</h3>
                        <span className="rating-pill-gym">★ {trainer.rating.toFixed(1)}</span>
                      </div>
                      <p className="small text-muted-gym mb-1">{trainer.headline}</p>
                      <span className="small text-white fw-semibold">{trainer.location}</span>
                    </div>
                  </div>
                  <div className="mt-auto pt-3 d-flex justify-content-between align-items-center" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                    <span className="font-heading fs-5 text-gold">
                      {new Intl.NumberFormat('hu-HU').format(trainer.hourly_rate)} Ft / óra
                    </span>
                    <Link to={`/trainers/${trainer.id}`} className="btn-gold py-2 px-3" style={{ fontSize: '0.72rem' }}>
                      Profil váz &rarr;
                    </Link>
                  </div>
                </article>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* intro modal */}
      {showIntroModal && (
        <>
          <div
            className="modal fade show d-block modal-gym"
            tabIndex="-1"
            role="dialog"
            aria-modal="true"
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowIntroModal(false);
            }}
          >
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content">
                <div className="modal-header p-4">
                  <div>
                    <span className="eyebrow-text d-block mb-1">3 egyszerű lépés</span>
                    <h2 className="font-heading h4 mb-0">Hogyan működik az EdzőKereső?</h2>
                  </div>
                  <button
                    type="button"
                    className="btn-close btn-close-white"
                    aria-label="Bezárás"
                    onClick={() => setShowIntroModal(false)}
                  />
                </div>
                <div className="modal-body p-4">
                  <div className="d-flex flex-column gap-3 mb-4">
                    <div className="d-flex gap-3">
                      <span className="font-heading fs-3 text-gold">01</span>
                      <div>
                        <strong className="d-block text-white text-uppercase small">Szűrj a céljaid szerint</strong>
                        <span className="small text-muted-gym">Állítsd be a települést, szakterületet, edzésmódot és óradíjat.</span>
                      </div>
                    </div>
                    <div className="d-flex gap-3">
                      <span className="font-heading fs-3 text-gold">02</span>
                      <div>
                        <strong className="d-block text-white text-uppercase small">Nézd meg a szakmai profilt</strong>
                        <span className="small text-muted-gym">Hasonlítsd össze a végzettségeket, az értékeléseket és a csomagárakat.</span>
                      </div>
                    </div>
                    <div className="d-flex gap-3">
                      <span className="font-heading fs-3 text-gold">03</span>
                      <div>
                        <strong className="d-block text-white text-uppercase small">Foglalj időpontot vagy írj üzenetet</strong>
                        <span className="small text-muted-gym">Válassz egy szabad sávot, és rögtön megkapod a foglalási kódodat.</span>
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="btn-gold w-100"
                    onClick={() => {
                      setShowIntroModal(false);
                      document.getElementById('edzok')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    Edzők böngészése &rarr;
                  </button>
                </div>
              </div>
            </div>
          </div>
          <div className="modal-backdrop fade show" />
        </>
      )}
    </div>
  );
}

export default HomePage;