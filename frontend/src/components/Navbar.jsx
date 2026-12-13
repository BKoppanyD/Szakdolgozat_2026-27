import { Link, useLocation, useNavigate } from 'react-router-dom';

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (sectionId) => {
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark navbar-gym sticky-top py-3">
      <div className="container">
        <Link className="brand-logo-wrap" to="/">
          <span className="brand-icon-box" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6.5 6.5h11M6.5 17.5h11" />
              <path d="M4 9v6M20 9v6M7 5v14M17 5v14M2 10.5v3M22 10.5v3" />
            </svg>
          </span>
          <span>
            <span className="brand-title">
              EDZŐ<span className="text-gold">KERESŐ</span>
            </span>
            <span className="brand-slogan">Prémium Személyi Edző Platform</span>
          </span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNavbar"
          aria-controls="mainNavbar"
          aria-expanded="false"
          aria-label="Navigáció megnyitása"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse" id="mainNavbar">
          <ul className="navbar-nav mx-auto align-items-lg-center my-3 my-lg-0">
            <li className="nav-item">
              <Link
                className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
                to="/"
              >
                Főoldal
              </Link>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className="nav-link bg-transparent border-0"
                onClick={() => handleSectionLink('programok')}
              >
                Programok
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className={`nav-link bg-transparent border-0 ${
                  location.pathname.startsWith('/trainers') ? 'active' : ''
                }`}
                onClick={() => handleSectionLink('edzok')}
              >
                Edzők
              </button>
            </li>
            <li className="nav-item">
              <button
                type="button"
                className="nav-link bg-transparent border-0"
                onClick={() => handleSectionLink('kapcsolat')}
              >
                Kapcsolat
              </button>
            </li>
          </ul>

          <button
            type="button"
            className="btn-gold py-2 px-4"
            onClick={() => handleSectionLink('edzok')}
          >
            Edzőt keresek &rarr;
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;