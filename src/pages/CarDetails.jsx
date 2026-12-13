import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, Cog, Fuel, Heart, MapPin, Star, Users } from 'lucide-react';
import { formatPrice } from '../utils/helpers';

function CarDetails({ cars, favorites, onToggleFavorite }) {
  const { id } = useParams(); // the car id from the URL, e.g. /cars/v05
  const car = cars.find((c) => c.id === id);
  const [selectedPhoto, setSelectedPhoto] = useState(0);

  if (!car) {
    return (
      <div className="container page-pad">
        <div className="empty-state">
          <h3>Car not found</h3>
          <p className="muted">This car may have been removed.</p>
          <Link to="/cars" className="btn btn-primary">Back to cars</Link>
        </div>
      </div>
    );
  }

  const photos = car.gallery && car.gallery.length > 0 ? car.gallery : [car.image];
  const isFavorite = favorites.includes(car.id);

  return (
    <div className="page container details-page">
      <Link to="/cars" className="link-btn back-link"><ArrowLeft size={16} /> Back to cars</Link>

      <div className="details-grid">
        <div className="details-main">
          {/* Photo gallery: clicking a small photo changes the big photo */}
          <div className="gallery-main">
            <img
              className="car-photo"
              src={photos[selectedPhoto] || photos[0]}
              alt={car.brand + ' ' + car.model}
              onError={(e) => (e.target.src = '/car-placeholder.svg')}
            />
          </div>
          {photos.length > 1 && (
            <div className="gallery-thumbs">
              {photos.map((photo, index) => (
                <button
                  key={photo}
                  className={index === selectedPhoto ? 'thumb active' : 'thumb'}
                  onClick={() => setSelectedPhoto(index)}
                >
                  <img className="car-photo" src={photo} alt={'Photo ' + (index + 1)} />
                </button>
              ))}
            </div>
          )}
          <p className="photo-credit">Photo: Wikimedia Commons (CC BY-SA). Actual colour may vary.</p>

          <div className="details-head">
            <div>
              <h1>{car.brand} {car.model}</h1>
              <div className="details-meta">
                <span>{car.category} · {car.year}</span>
                <span><MapPin size={14} /> {car.location}, Lahore</span>
                <span><Star size={14} /> {car.rating}</span>
              </div>
            </div>
            <button className={isFavorite ? 'btn btn-fav-on' : 'btn btn-ghost'} onClick={() => onToggleFavorite(car.id)}>
              <Heart size={17} /> {isFavorite ? 'Saved' : 'Save'}
            </button>
          </div>

          <p className="details-desc">{car.description}</p>

          {car.features.length > 0 && (
            <div className="feature-tags">
              {car.features.map((feature) => (
                <span key={feature} className="tag"><Check size={14} /> {feature}</span>
              ))}
            </div>
          )}

          <section className="card details-section">
            <h2>Specifications</h2>
            <div className="spec-grid">
              <div className="spec"><Cog size={18} /><div><span className="muted small">Transmission</span><strong>{car.transmission}</strong></div></div>
              <div className="spec"><Fuel size={18} /><div><span className="muted small">Fuel</span><strong>{car.fuel}</strong></div></div>
              <div className="spec"><Users size={18} /><div><span className="muted small">Seats</span><strong>{car.seats} passengers</strong></div></div>
            </div>
          </section>

          <section className="card details-section">
            <h2>Rental conditions</h2>
            <ul className="conditions">
              <li>Minimum driver age 21 with a valid driving licence.</li>
              <li>Original CNIC and licence must be shown at pickup.</li>
              <li>Return the car with the same fuel level.</li>
              <li>Free cancellation before the pickup date.</li>
            </ul>
          </section>
        </div>

        <aside className="booking-panel card">
          <div className="bp-price">
            <strong>{formatPrice(car.price)}</strong>
            <span>/ day</span>
          </div>
          {car.available ? (
            <>
              <p className="muted small">Pick your dates and branch on the next page.</p>
              <Link to={'/book/' + car.id} className="btn btn-accent btn-block btn-lg">Book this car</Link>
            </>
          ) : (
            <p className="alert alert-error">This car is not available at the moment.</p>
          )}
        </aside>
      </div>
    </div>
  );
}

export default CarDetails;
