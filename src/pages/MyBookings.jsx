import { Link } from 'react-router-dom';
import { formatPrice } from '../utils/helpers';

function MyBookings({ bookings, currentUser, onUpdateStatus }) {
  // Only show the bookings that belong to the logged-in user
  const myBookings = bookings.filter((b) => b.userEmail === currentUser.email);

  function handleCancel(booking) {
    if (window.confirm('Cancel booking ' + booking.id + '?')) {
      onUpdateStatus(booking.id, 'Cancelled');
    }
  }

  return (
    <div className="page container page-pad">
      <div className="page-header">
        <div>
          <h1>My bookings</h1>
          <p className="muted">All the cars you have booked with DriveEase.</p>
        </div>
        <Link to="/cars" className="btn btn-primary">New booking</Link>
      </div>

      {myBookings.length === 0 ? (
        <div className="empty-state">
          <h3>You have no bookings yet</h3>
          <Link to="/cars" className="btn btn-primary">Find a car</Link>
        </div>
      ) : (
        <div className="card table-card">
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr><th>Booking no.</th><th>Car</th><th>Branch</th><th>Dates</th><th>Total</th><th>Status</th><th></th></tr>
              </thead>
              <tbody>
                {myBookings.map((booking) => (
                  <tr key={booking.id}>
                    <td className="ref">{booking.id}</td>
                    <td>{booking.carName}</td>
                    <td>{booking.location}</td>
                    <td>{booking.pickupDate} → {booking.returnDate}</td>
                    <td>{formatPrice(booking.total)}</td>
                    <td><span className={'badge status-' + booking.status.toLowerCase()}>{booking.status}</span></td>
                    <td>
                      {(booking.status === 'Pending' || booking.status === 'Confirmed') && (
                        <button className="btn btn-danger-ghost btn-sm" onClick={() => handleCancel(booking)}>Cancel</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyBookings;
