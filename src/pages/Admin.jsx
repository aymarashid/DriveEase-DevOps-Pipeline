import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import CarForm from '../components/CarForm';
import { formatPrice } from '../utils/helpers';

function Admin({ cars, bookings, onAddCar, onUpdateCar, onDeleteCar, onUpdateStatus }) {
  const [showForm, setShowForm] = useState(false);
  const [editingCar, setEditingCar] = useState(null); // null = adding a new car
  const [search, setSearch] = useState('');

  // ---------- Simple statistics ----------
  const availableCars = cars.filter((car) => car.available).length;
  const pendingBookings = bookings.filter((b) => b.status === 'Pending').length;
  let revenue = 0;
  bookings.forEach((b) => {
    if (b.status === 'Confirmed' || b.status === 'Completed') revenue = revenue + b.total;
  });

  const shownCars = cars.filter((car) => (car.brand + ' ' + car.model).toLowerCase().includes(search.toLowerCase()));

  // ---------- Car CRUD handlers ----------
  function openAddForm() {
    setEditingCar(null);
    setShowForm(true);
  }

  function openEditForm(car) {
    setEditingCar(car);
    setShowForm(true);
  }

  function handleSave(car) {
    if (editingCar) {
      onUpdateCar(car);
    } else {
      onAddCar(car);
    }
    setShowForm(false);
  }

  function handleDelete(car) {
    if (window.confirm('Delete ' + car.brand + ' ' + car.model + '?')) {
      onDeleteCar(car.id);
    }
  }

  function toggleAvailable(car) {
    onUpdateCar({ ...car, available: !car.available });
  }

  return (
    <div className="page container page-pad admin-page">
      <div className="page-header">
        <div>
          <h1>Admin dashboard</h1>
          <p className="muted">Manage cars and bookings. Data is saved in this browser (LocalStorage).</p>
        </div>
      </div>

      {/* ---------- Statistics ---------- */}
      <div className="stat-grid">
        <div className="stat-card"><span className="stat-label">Total cars</span><strong className="stat-value">{cars.length}</strong></div>
        <div className="stat-card"><span className="stat-label">Available cars</span><strong className="stat-value">{availableCars}</strong></div>
        <div className="stat-card"><span className="stat-label">Bookings</span><strong className="stat-value">{bookings.length}</strong><span className="stat-hint">{pendingBookings} pending</span></div>
        <div className="stat-card"><span className="stat-label">Revenue (demo)</span><strong className="stat-value">{formatPrice(revenue)}</strong></div>
      </div>

      {/* ---------- Add / edit form (only shown when showForm is true) ---------- */}
      {showForm && (
        <CarForm
          key={editingCar ? editingCar.id : 'new'}
          car={editingCar}
          onSave={handleSave}
          onCancel={() => setShowForm(false)}
        />
      )}

      {/* ---------- Cars table ---------- */}
      <section className="card table-card">
        <div className="section-row">
          <h2>Cars</h2>
          <div className="admin-tools">
            <input className="admin-search" placeholder="Search cars..." value={search} onChange={(e) => setSearch(e.target.value)} />
            <button className="btn btn-primary btn-sm" onClick={openAddForm}><Plus size={16} /> Add car</button>
          </div>
        </div>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr><th>Car</th><th>Type</th><th>Branch</th><th>Price / day</th><th>Available</th><th></th></tr>
            </thead>
            <tbody>
              {shownCars.map((car) => (
                <tr key={car.id}>
                  <td>
                    <div className="cell-vehicle">
                      <img className="car-photo" src={car.image || '/car-placeholder.svg'} alt="" onError={(e) => (e.target.src = '/car-placeholder.svg')} />
                      <strong>{car.brand} {car.model}</strong>
                    </div>
                  </td>
                  <td>{car.category}</td>
                  <td>{car.location}</td>
                  <td>{formatPrice(car.price)}</td>
                  <td>
                    <button className={car.available ? 'switch on' : 'switch'} onClick={() => toggleAvailable(car)} aria-label="Toggle availability">
                      <span></span>
                    </button>
                  </td>
                  <td>
                    <div className="row-actions">
                      <button className="icon-btn sm" onClick={() => openEditForm(car)} aria-label="Edit"><Pencil size={15} /></button>
                      <button className="icon-btn sm danger" onClick={() => handleDelete(car)} aria-label="Delete"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* ---------- Bookings table ---------- */}
      <section className="card table-card">
        <div className="section-row"><h2>Bookings</h2></div>
        {bookings.length === 0 ? (
          <p className="muted">No bookings yet.</p>
        ) : (
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>Booking no.</th><th>Customer</th><th>Car</th><th>Dates</th><th>Total</th><th>Status</th></tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id}>
                    <td className="ref">{booking.id}</td>
                    <td>{booking.name}<br /><span className="muted small">{booking.phone}</span></td>
                    <td>{booking.carName}</td>
                    <td>{booking.pickupDate} → {booking.returnDate}</td>
                    <td>{formatPrice(booking.total)}</td>
                    <td>
                      <select className="status-select" value={booking.status} onChange={(e) => onUpdateStatus(booking.id, e.target.value)}>
                        <option>Pending</option>
                        <option>Confirmed</option>
                        <option>Completed</option>
                        <option>Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}

export default Admin;
