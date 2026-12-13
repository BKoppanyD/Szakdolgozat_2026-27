function Footer() {
  return (
    <footer id="kapcsolat" className="footer-gym pt-5 pb-4 mt-5">
      <div className="container">
        <div className="row g-4 pb-4" style={{ borderBottom: '1px solid var(--border-subtle)' }}>
          <div className="col-12 col-sm-6 col-lg-3">
            <div className="footer-info-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </div>
            <h3 className="font-heading h6 mb-2">Központi cím</h3>
            <p className="small text-muted-gym mb-0">
              1134 Budapest, Váci út 45.<br />
              Országos hálózat – 14 városban
            </p>
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <div className="footer-info-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.58 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>
            <h3 className="font-heading h6 mb-2">Telefon</h3>
            <p className="small text-muted-gym mb-0">
              +36 1 555 0194<br />
              +36 30 842 1190
            </p>
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <div className="footer-info-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="4" width="20" height="16" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </div>
            <h3 className="font-heading h6 mb-2">E-mail</h3>
            <p className="small text-muted-gym mb-0">
              info@edzokereso.hu<br />
              tamogatas@edzokereso.hu
            </p>
          </div>

          <div className="col-12 col-sm-6 col-lg-3">
            <div className="footer-info-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
            </div>
            <h3 className="font-heading h6 mb-2">Ügyfélszolgálat &amp; Foglalás</h3>
            <p className="small text-muted-gym mb-0">
              H–P: 06:00 – 21:00<br />
              Szo–V: 08:00 – 19:00 &middot; Online 0–24
            </p>
          </div>
        </div>

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center gap-2 pt-4">
          <span className="font-heading small">
            EDZŐ<span className="text-gold">KERESŐ</span>
          </span>
          <small className="text-muted-gym">
            &copy; {new Date().getFullYear()} EdzőKereső – Személyi edző kereső és időpontfoglaló platform.
          </small>
        </div>
      </div>
    </footer>
  );
}

export default Footer;