import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div className="container page-pad">
      <div className="empty-state">
        <h3>404 — Page not found</h3>
        <p className="muted">The page you are looking for does not exist.</p>
        <Link to="/" className="btn btn-primary">Back home</Link>
      </div>
    </div>
  );
}

export default NotFound;
