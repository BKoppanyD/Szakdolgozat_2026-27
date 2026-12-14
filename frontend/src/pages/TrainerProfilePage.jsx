import { Link, useParams } from 'react-router-dom';

function TrainerProfilePage() {
  const { id } = useParams();

  return (
    <div className="container py-5">
      <div className="mb-4">
        <Link to="/" className="btn-ghost-gym py-2 px-3" style={{ fontSize: '0.75rem' }}>
          &larr; Vissza a főoldalra
        </Link>
      </div>

      <div className="gym-surface p-5 text-center">
        <span className="eyebrow-text mb-2">1. rész – SPA Útválasztás teszt</span>
        <h1 className="font-heading display-6 mb-3">
          EDZŐI PROFILOLDAL <span className="text-gold">#{id}</span>
        </h1>
        <p className="text-muted-gym mx-auto mb-0" style={{ maxWidth: '520px' }}>
          Az útvonalparaméter (<code>id = {id}</code>) sikeresen kiolvasásra került oldalújratöltés nélkül.
          A részletes profil, szolgáltatások, időpontfoglalás és üzenetküldés a 2. és 3. részben kerül ide.
        </p>
      </div>
    </div>
  );
}

export default TrainerProfilePage;