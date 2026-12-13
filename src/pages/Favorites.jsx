import { Link } from 'react-router-dom';
import CarCard from '../components/CarCard';

function Favorites({ cars, favorites, onToggleFavorite }) {
  const favoriteCars = cars.filter((car) => favorites.includes(car.id));

  return (
    <div className="page container page-pad">
      <div className="page-header">
        <div>
          <h1>Favourite cars</h1>
          <p className="muted">Cars you saved by clicking the heart icon.</p>
        </div>
      </div>

      {favoriteCars.length === 0 ? (
        <div className="empty-state">
          <h3>No favourites yet</h3>
          <p className="muted">Click the heart on any car to save it here.</p>
          <Link to="/cars" className="btn btn-primary">Browse cars</Link>
        </div>
      ) : (
        <div className="vehicle-grid">
          {favoriteCars.map((car) => (
            <CarCard key={car.id} car={car} isFavorite={true} onToggleFavorite={onToggleFavorite} />
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;
