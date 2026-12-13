import { Link, useParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { formatPrice } from '../utils/helpers';

function Confirmation({ bookings }) {
  const { id } = useParams();
  const booking = bookings.find((b) => b.id === id);

  if (!booking) {
    return (
      <div className="container page-pad">
        <div className="empty-state">
          <h3>Booking not found</h3>
          <p className="muted">Please check the booking number.</p>
          <Link to="/my-bookings" className="btn btn-primary">My bookings</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="page container success-page">
      <div className="card success-card">
        <div className="success-icon"><CheckCircle2 size={40} /></div>
        <h1>Thank you, your booking is received!</h1>
        <p className="muted">Show this booking number at the branch when you collect the car.</p>
        <div className="ref-box">
          <span className="muted small">Booking number</span>
          <strong>{booking.id}</strong>
        </div>

        <table className="table summary-table">
          <tbody>
            <tr><td>Car</td><td>{booking.carName}</td></tr>
            <tr><td>Name</td><td>{booking.name}</td></tr>
            <tr><td>Pickup branch</td><td>{booking.location}, Lahore</td></tr>
            <tr><td>Dates</td><td>{booking.pickupDate} to {booking.returnDate} ({booking.days} days)</td></tr>
            <tr><td>Extras</td><td>{booking.extras.length > 0 ? booking.extras.join(', ') : 'None'}</td></tr>
            <tr><td>Payment</td><td>{booking.payment}</td></tr>
            <tr><td>Status</td><td>{booking.status}</td></tr>
            <tr><td><strong>Total</strong></td><td><strong>{formatPrice(booking.total)}</strong></td></tr>
          </tbody>
        </table>

        <div className="success-actions">
          <Link to="/my-bookings" className="btn btn-primary">View my bookings</Link>
          <Link to="/cars" className="btn btn-ghost">Browse more cars</Link>
        </div>
      </div>
    </div>
  );
}

export default Confirmation;
