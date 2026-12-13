import { Link } from 'react-router-dom';
import locations from '../data/locations';

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <p className="footer-logo">Drive<span>Ease</span></p>
          <p>Car rental in Lahore. Seven branches, one phone number, simple prices.</p>
        </div>

        <div>
          <h4>Explore</h4>
          <Link to="/cars">All cars</Link>
          <Link to="/cars?category=SUV">SUVs</Link>
          <Link to="/cars?category=Luxury">Luxury cars</Link>
          <Link to="/favorites">Favourites</Link>
        </div>

        <div>
          <h4>Lahore branches</h4>
          {locations.slice(0, 4).map((place) => (
            <span key={place}>{place}</span>
          ))}
        </div>

        <div>
          <h4>Contact</h4>
          <span>+92 42 111 22 333</span>
          <span>hello@driveease.demo</span>
          <span>Main Boulevard, Gulberg III, Lahore</span>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© 2026 DriveEase · University frontend project</span>
        <span>
          Demo only — no real bookings or payments. Car photos from{' '}
          <a href="https://commons.wikimedia.org" target="_blank" rel="noreferrer">Wikimedia Commons</a>.
        </span>
      </div>
    </footer>
  );
}

export default Footer;
