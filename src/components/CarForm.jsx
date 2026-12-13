import { useState, useEffect, useRef } from 'react';
import locations, { categories } from '../data/locations';

// Empty form used when adding a new car.
const emptyCar = {
  brand: '', model: '', year: 2024, category: 'Sedan', price: '', transmission: 'Automatic',
  fuel: 'Petrol', seats: 5, location: locations[0], available: true, image: '', description: '',
};

// Form for adding OR editing a car (admin only).
// If the `car` prop is given we are editing, otherwise we are adding.
function CarForm({ car, onSave, onCancel }) {
  const [form, setForm] = useState(car ? car : emptyCar);
  const [error, setError] = useState('');
  const brandInput = useRef(null);

  // Put the cursor in the first field when the form opens.
  useEffect(() => {
    brandInput.current.focus();
  }, []);

  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    setForm({ ...form, [name]: type === 'checkbox' ? checked : value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (form.brand === '' || form.model === '' || form.price === '') {
      setError('Brand, model and price are required.');
      return;
    }
    if (Number(form.price) < 1000) {
      setError('Price per day must be at least Rs 1,000.');
      return;
    }

    const savedCar = {
      ...form,
      id: car ? car.id : 'car' + Date.now(),
      year: Number(form.year),
      price: Number(form.price),
      seats: Number(form.seats),
      rating: car ? car.rating : 4.5,
      features: car ? car.features : [],
      gallery: form.image ? [form.image] : [],
    };
    onSave(savedCar);
  }

  return (
    <form className="card car-form" onSubmit={handleSubmit}>
      <h2>{car ? 'Edit car' : 'Add a new car'}</h2>
      {error && <p className="alert alert-error">{error}</p>}

      <div className="form-grid three">
        <label className="field">Brand *
          <input ref={brandInput} name="brand" value={form.brand} onChange={handleChange} />
        </label>
        <label className="field">Model *
          <input name="model" value={form.model} onChange={handleChange} />
        </label>
        <label className="field">Year
          <input type="number" name="year" value={form.year} onChange={handleChange} />
        </label>
        <label className="field">Category
          <select name="category" value={form.category} onChange={handleChange}>
            {categories.map((c) => <option key={c}>{c}</option>)}
          </select>
        </label>
        <label className="field">Price per day (Rs) *
          <input type="number" name="price" value={form.price} onChange={handleChange} />
        </label>
        <label className="field">Branch (Lahore)
          <select name="location" value={form.location} onChange={handleChange}>
            {locations.map((l) => <option key={l}>{l}</option>)}
          </select>
        </label>
        <label className="field">Transmission
          <select name="transmission" value={form.transmission} onChange={handleChange}>
            <option>Automatic</option>
            <option>Manual</option>
          </select>
        </label>
        <label className="field">Fuel
          <select name="fuel" value={form.fuel} onChange={handleChange}>
            <option>Petrol</option>
            <option>Diesel</option>
            <option>Hybrid</option>
            <option>Electric</option>
          </select>
        </label>
        <label className="field">Seats
          <input type="number" name="seats" value={form.seats} onChange={handleChange} />
        </label>
      </div>

      <label className="field">Photo URL
        <input name="image" value={form.image} onChange={handleChange} placeholder="https://..." />
      </label>
      <label className="field">Description
        <textarea name="description" rows="3" value={form.description} onChange={handleChange} />
      </label>
      <label className="check">
        <input type="checkbox" name="available" checked={form.available} onChange={handleChange} />
        <span>Available for booking</span>
      </label>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">{car ? 'Save changes' : 'Add car'}</button>
        <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

export default CarForm;
