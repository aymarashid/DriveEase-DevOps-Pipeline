import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import CarCard from '../components/CarCard';
import { categories } from '../data/locations';

function Cars({ cars, favorites, onToggleFavorite }) {
  // Read starting values from the URL, e.g. /cars?category=SUV (sent from the home page)
  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [transmission, setTransmission] = useState('All');
  const [fuel, setFuel] = useState('All');
  const [maxPrice, setMaxPrice] = useState('');
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [sortBy, setSortBy] = useState('none');

  // Filter the cars every time the component renders
  let filteredCars = cars.filter((car) => {
    const name = (car.brand + ' ' + car.model).toLowerCase();
    if (!name.includes(search.toLowerCase())) return false;
    if (category !== 'All' && car.category !== category) return false;
    if (transmission !== 'All' && car.transmission !== transmission) return false;
    if (fuel !== 'All' && car.fuel !== fuel) return false;
    if (maxPrice !== '' && car.price > Number(maxPrice)) return false;
    if (onlyAvailable && !car.available) return false;
    return true;
  });

  // Sort by price (we copy the array first with [...] so the original is not changed)
  if (sortBy === 'low') filteredCars = [...filteredCars].sort((a, b) => a.price - b.price);
  if (sortBy === 'high') filteredCars = [...filteredCars].sort((a, b) => b.price - a.price);

  function resetFilters() {
    setSearch('');
    setCategory('All');
    setTransmission('All');
    setFuel('All');
    setMaxPrice('');
    setOnlyAvailable(false);
    setSortBy('none');
  }

  return (
    <div className="page">
      <div className="page-hero">
        <div className="container">
          <h1>Rent a car in Lahore</h1>
          <p className="muted">{cars.length} cars available across our Lahore branches.</p>
        </div>
      </div>

      <div className="container listing-layout">
        {/* ---------- Filters ---------- */}
        <aside className="filter-panel">
          <div className="filter-head">
            <h3>Filters</h3>
            <button className="link-btn" onClick={resetFilters}>Reset</button>
          </div>

          <label className="field">Search
            <input placeholder="Brand or model" value={search} onChange={(e) => setSearch(e.target.value)} />
          </label>

          <label className="field">Car type
            <select value={category} onChange={(e) => setCategory(e.target.value)}>
              <option>All</option>
              {categories.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>

          <label className="field">Transmission
            <select value={transmission} onChange={(e) => setTransmission(e.target.value)}>
              <option>All</option>
              <option>Automatic</option>
              <option>Manual</option>
            </select>
          </label>

          <label className="field">Fuel
            <select value={fuel} onChange={(e) => setFuel(e.target.value)}>
              <option>All</option>
              <option>Petrol</option>
              <option>Diesel</option>
              <option>Hybrid</option>
              <option>Electric</option>
            </select>
          </label>

          <label className="field">Max price per day (Rs)
            <input type="number" placeholder="Any" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
          </label>

          <label className="check">
            <input type="checkbox" checked={onlyAvailable} onChange={(e) => setOnlyAvailable(e.target.checked)} />
            <span>Show available cars only</span>
          </label>
        </aside>

        {/* ---------- Results ---------- */}
        <section>
          <div className="listing-toolbar">
            <p className="results-count"><strong>{filteredCars.length}</strong> cars found</p>
            <label className="sort-select">
              <span>Sort by</span>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="none">Recommended</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
              </select>
            </label>
          </div>

          {filteredCars.length === 0 ? (
            <div className="empty-state">
              <h3>No cars match your filters</h3>
              <p className="muted">Try another car type or a higher price.</p>
              <button className="btn btn-primary" onClick={resetFilters}>Reset filters</button>
            </div>
          ) : (
            <div className="vehicle-grid">
              {filteredCars.map((car) => (
                <CarCard key={car.id} car={car} isFavorite={favorites.includes(car.id)} onToggleFavorite={onToggleFavorite} />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default Cars;
