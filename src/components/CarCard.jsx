import { Link } from 'react-router-dom';
import { Cog, Fuel, Heart, MapPin, Star, Users } from 'lucide-react';
import { formatPrice } from '../utils/helpers';

// Shows one car. The car data and favourite functions come from the parent as props.
function CarCard({ car, isFavorite, onToggleFavorite }) {
  return (
    <article className={car.available ? 'vehicle-card' : 'vehicle-card is-unavailable'}>
      <div className="vc-media">
        <Link to={'/cars/' + car.id}>
          <img
            className="car-photo"
            src={car.image}
            alt={car.brand + ' ' + car.model}
            loading="lazy"
            onError={(e) => (e.target.src = '/car-placeholder.svg')}
          />
        </Link>
        {!car.available && <span className="vc-status">Unavailable</span>}
        <button
          className={isFavorite ? 'fav-btn active' : 'fav-btn'}
          onClick={() => onToggleFavorite(car.id)}
          aria-label="Save to favourites"
        >
          <Heart size={16} />
        </button>
      </div>

      <div className="vc-body">
        <div className="vc-meta">
          <span>{car.category}</span>
          <span className="vc-rating"><Star size={13} /> {car.rating}</span>
        </div>
        <h3 className="vc-title">
          <Link to={'/cars/' + car.id}>{car.brand} {car.model}</Link>
        </h3>
        <p className="vc-sub"><MapPin size={13} /> {car.location} · {car.year}</p>
        <ul className="vc-specs">
          <li><Cog size={14} /> {car.transmission}</li>
          <li><Fuel size={14} /> {car.fuel}</li>
          <li><Users size={14} /> {car.seats}</li>
        </ul>
        <div className="vc-foot">
          <div className="price">
            <strong>{formatPrice(car.price)}</strong>
            <span>per day</span>
          </div>
          <Link to={'/cars/' + car.id} className="btn btn-primary btn-sm">View details</Link>
        </div>
      </div>
    </article>
  );
}

export default CarCard;
