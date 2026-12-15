import { Link, useLocation } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import AtmosphericBackground from '../components/AtmosphericBackground/AtmosphericBackground';
import './NotFound.css';

const NotFound = () => {
  const { pathname } = useLocation();

  return (
    <section className="not-found-container">
      <AtmosphericBackground />

      <div className="not-found-content">
        <span className="not-found-eyebrow">Error 404</span>

        <h1 className="error-code" aria-label="404">
          <span aria-hidden="true">4</span>
          <span className="error-zero" aria-hidden="true" />
          <span aria-hidden="true">4</span>
        </h1>

        <h2 className="error-title">Page not found</h2>

        <p className="error-message">
          The page you are looking for doesn&apos;t exist or may have been moved.
          Let&apos;s get you back to the work.
        </p>

        <code className="error-path">
          <span className="error-path-route">{pathname}</span>
          <span className="error-path-arrow" aria-hidden="true">→</span>
          <span className="error-path-status">404</span>
        </code>

        <div className="not-found-actions">
          <Link to="/" className="home-button">
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
