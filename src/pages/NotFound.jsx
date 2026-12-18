import { Link } from 'react-router-dom';
import { ArrowLeft, Pin } from 'lucide-react';
import AtmosphericBackground from '../components/AtmosphericBackground/AtmosphericBackground';
import './NotFound.css';

const NotFound = () => {
  return (
    <section className="not-found-container">
      <AtmosphericBackground />

      <div className="not-found-content">
        <span className="not-found-pin" aria-hidden="true">
          <Pin size={24} strokeWidth={1.6} />
        </span>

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
