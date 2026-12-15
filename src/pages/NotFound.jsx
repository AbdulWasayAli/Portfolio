import { Link } from 'react-router-dom';
import { ArrowLeft, FolderGit2 } from 'lucide-react';
import './NotFound.css';

const NotFound = () => {
  return (
    <section className="not-found-container">
      <div className="not-found-content">
        <span className="not-found-eyebrow">Error 404</span>

        <h1 className="error-code">404</h1>

        <h2 className="error-title">Page Not Found</h2>

        <p className="error-message">
          The page you are looking for doesn&apos;t exist or may have been moved.
          Let&apos;s get you back to the work.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="home-button">
            <ArrowLeft size={16} />
            <span>Back to Home</span>
          </Link>

          <Link to="/#projects" className="secondary-button">
            <FolderGit2 size={16} />
            <span>View Projects</span>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default NotFound;
