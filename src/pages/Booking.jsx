import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import locations from '../data/locations';
import extras from '../data/extras';
import { calculateDays, calculateTotal, createBookingId, formatPrice, today } from '../utils/helpers';

function Booking({ cars, currentUser, onAddBooking, showMessage }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const car = cars.find((c) => c.id === id);
  const nameInput = useRef(null);

  // One state object holds every field of the form
  const [form, setForm] = useState({
    name: currentUser ? currentUser.name : '',
    phone: '',
    license: '',
    location: car ? car.location : locations[0],
    pickupDate: '',
    returnDate: '',
    payment: 'Cash on pickup',
  });
  const [selectedExtras, setSelectedExtras] = useState([]);
  const [error, setError] = useState('');

  // Focus the name field when the page opens
  useEffect(() => {
    if (nameInput.current) nameInput.current.focus();
  }, []);

  // ---------- Conditional rendering for special cases ----------
  if (!car) {
    return (
      <div className="container page-pad">
        <div className="empty-state">
          <h3>Car not found</h3>
          <Link to="/cars" className="btn btn-primary">Back to cars</Link>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return (
      <div className="container page-pad">
        <div className="empty-state">
          <h3>Please log in to book a car</h3>
          <p className="muted">You need an account so we can save your booking.</p>
          <Link to="/login" className="btn btn-primary">Log in</Link>
        </div>
      </div>
    );
  }

  // Live price summary
  const days = calculateDays(form.pickupDate, form.returnDate);
  const total = days > 0 ? calculateTotal(car.price, days, selectedExtras) : 0;

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError('');
  }

  function handleExtraChange(extraName) {
    if (selectedExtras.includes(extraName)) {
      setSelectedExtras(selectedExtras.filter((name) => name !== extraName));
    } else {
      setSelectedExtras([...selectedExtras, extraName]);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    // Simple validation
    if (form.name === '' || form.phone === '' || form.license === '' || form.pickupDate === '' || form.returnDate === '') {
      setError('Please fill in all the fields.');
      return;
    }
    if (form.pickupDate < today()) {
      setError('Pickup date cannot be in the past.');
      return;
    }
    if (days <= 0) {
      setError('Return date must be after the pickup date.');
      return;
    }

    const newBooking = {
      id: createBookingId(),
      carId: car.id,
      carName: car.brand + ' ' + car.model,
      userEmail: currentUser.email,
      ...form,
      days: days,
      extras: selectedExtras,
      total: total,
      status: 'Pending',
    };

    onAddBooking(newBooking);
    showMessage('Booking ' + newBooking.id + ' created.');
    navigate('/confirmation/' + newBooking.id);
  }

  return (
    <div className="page container booking-page">
      <Link to={'/cars/' + car.id} className="link-btn back-link">← Back to car</Link>
      <h1 className="page-title">Book {car.brand} {car.model}</h1>

      <div className="booking-grid">
        <form className="card booking-step" onSubmit={handleSubmit}>
          {error && <p className="alert alert-error">{error}</p>}

          <h2>Your details</h2>
          <div className="form-grid">
            <label className="field">Full name
              <input ref={nameInput} name="name" value={form.name} onChange={handleChange} />
            </label>
            <label className="field">Phone number
              <input name="phone" placeholder="0300 1234567" value={form.phone} onChange={handleChange} />
            </label>
            <label className="field">Driving licence number
              <input name="license" placeholder="LHR-2020-123456" value={form.license} onChange={handleChange} />
            </label>
            <label className="field">Pickup branch (Lahore)
              <select name="location" value={form.location} onChange={handleChange}>
                {locations.map((place) => <option key={place}>{place}</option>)}
              </select>
            </label>
          </div>

          <h2 className="sub-title">Rental dates</h2>
          <div className="form-grid">
            <label className="field">Pickup date
              <input type="date" name="pickupDate" min={today()} value={form.pickupDate} onChange={handleChange} />
            </label>
            <label className="field">Return date
              <input type="date" name="returnDate" min={form.pickupDate || today()} value={form.returnDate} onChange={handleChange} />
            </label>
          </div>

          <h2 className="sub-title">Extras</h2>
          <div className="extras-grid">
            {extras.map((extra) => (
              <label key={extra.name} className={selectedExtras.includes(extra.name) ? 'extra on' : 'extra'}>
                <input
                  type="checkbox"
                  checked={selectedExtras.includes(extra.name)}
                  onChange={() => handleExtraChange(extra.name)}
                />
                <strong>{extra.name}</strong>
                <span className="extra-price">{formatPrice(extra.price)}/day</span>
              </label>
            ))}
          </div>

          <h2 className="sub-title">Payment (demo only)</h2>
          <div className="pay-options">
            {['Cash on pickup', 'Card (demo)'].map((method) => (
              <label key={method} className={form.payment === method ? 'pay-option on' : 'pay-option'}>
                <input type="radio" name="payment" value={method} checked={form.payment === method} onChange={handleChange} />
                <strong>{method}</strong>
              </label>
            ))}
          </div>
          <p className="muted small">No card details are collected. This is a demonstration project.</p>

          <button type="submit" className="btn btn-accent btn-lg btn-block">Confirm booking</button>
        </form>

        {/* ---------- Price summary ---------- */}
        <aside className="card booking-aside">
          <img className="car-photo" src={car.image} alt={car.model} onError={(e) => (e.target.src = '/car-placeholder.svg')} />
          <h3>{car.brand} {car.model}</h3>
          <p className="muted small">{form.location}, Lahore</p>
          <div className="price-summary">
            <div className="ps-row"><span>Price per day</span><span>{formatPrice(car.price)}</span></div>
            <div className="ps-row"><span>Number of days</span><span>{days > 0 ? days : '-'}</span></div>
            <div className="ps-row"><span>Extras</span><span>{selectedExtras.length > 0 ? selectedExtras.length + ' selected' : 'None'}</span></div>
            <div className="ps-total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Booking;
