import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Check, MapPin, Search } from 'lucide-react';
import CarCard from '../components/CarCard';
import locations, { categories, heroImage } from '../data/locations';
import { formatPrice } from '../utils/helpers';

const steps = [
  { title: 'Choose a car', text: 'Browse our Lahore fleet and filter by type, fuel or price.' },
  { title: 'Fill in the booking form', text: 'Pick your branch and dates. The total updates as you type.' },
  { title: 'Get your booking number', text: 'You receive a booking number straight away.' },
  { title: 'Pick up and drive', text: 'Show your CNIC, licence and booking number at the branch.' },
];

function Home({ cars, favorites, onToggleFavorite }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const navigate = useNavigate();

  // Most popular cars = the 8 highest-rated cars that are available
  const popularCars = cars
    .filter((car) => car.available)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 8);

  function handleSearch(e) {
    e.preventDefault();
    navigate('/cars?search=' + search + '&category=' + category);
  }

  return (
    <>
      {/* ---------- Banner ---------- */}
      <section className="hero">
        <img className="hero-img" src={heroImage} alt="" />
        <div className="hero-shade"></div>
        <div className="container hero-inner">
          <p className="hero-kicker"><MapPin size={15} /> Lahore · 7 branches including Allama Iqbal Airport</p>
          <h1>Car rental in Lahore,<br />without the paperwork.</h1>
          <p className="lead">
            Choose from {cars.length} cars — city hatchbacks to luxury SUVs. Book online in a few minutes and
            collect your car at the branch nearest you.
          </p>

          <form className="search-widget" onSubmit={handleSearch}>
            <label className="field">Search
              <input placeholder="e.g. Civic, Corolla, Tesla" value={search} onChange={(e) => setSearch(e.target.value)} />
            </label>
            <label className="field">Car type
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option>All</option>
                {categories.map((c) => <option key={c}>{c}</option>)}
              </select>
            </label>
            <button type="submit" className="btn btn-accent btn-lg search-btn">
              <Search size={18} /> Search cars
            </button>
          </form>

          <ul className="hero-points">
            <li><Check size={15} /> Free cancellation</li>
            <li><Check size={15} /> Simple, clear prices</li>
            <li><Check size={15} /> 24/7 roadside help</li>
          </ul>
        </div>
      </section>

      {/* ---------- Car types ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>Browse by car type</h2>
            <Link to="/cars" className="link-arrow">See all cars <ArrowRight size={16} /></Link>
          </div>
          <div className="category-grid">
            {categories.map((type) => {
              const carsOfType = cars.filter((car) => car.category === type);
              const coverCar = carsOfType[0];
              return (
                <Link key={type} to={'/cars?category=' + type} className="category-tile">
                  {coverCar && <img className="car-photo" src={coverCar.image} alt={type} loading="lazy" />}
                  <div className="ct-text">
                    <strong>{type}</strong>
                    <span>{carsOfType.length} cars</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ---------- Popular cars ---------- */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <h2>Popular this month</h2>
            <Link to="/cars" className="link-arrow">Browse the fleet <ArrowRight size={16} /></Link>
          </div>
          <div className="vehicle-grid">
            {popularCars.map((car) => (
              <CarCard key={car.id} car={car} isFavorite={favorites.includes(car.id)} onToggleFavorite={onToggleFavorite} />
            ))}
          </div>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <h2>How renting with DriveEase works</h2>
          </div>
          <ol className="steps-row">
            {steps.map((step, index) => (
              <li key={step.title}>
                <span className="step-num">{index + 1}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ---------- Branches ---------- */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-head">
            <h2>Our Lahore branches</h2>
          </div>
          <div className="branch-table">
            {locations.map((place) => (
              <div className="branch-row" key={place}>
                <MapPin size={18} />
                <strong>{place}, Lahore</strong>
                <span className="branch-hours">{place.includes('Airport') ? 'Open 24 hours' : '9:00 – 22:00'}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Call to action ---------- */}
      <section className="cta-band">
        <div className="container cta-inner">
          <div>
            <h2>Need a car this week?</h2>
            <p>Cars from {formatPrice(Math.min(...cars.map((c) => c.price)))} a day. Create a free account to book.</p>
          </div>
          <div className="cta-actions">
            <Link to="/cars" className="btn btn-accent btn-lg">Book a car</Link>
            <Link to="/register" className="btn btn-outline-light btn-lg">Create account</Link>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
