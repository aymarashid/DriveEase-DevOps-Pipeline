import extras from '../data/extras';

// 12500 -> "Rs 12,500"
export function formatPrice(amount) {
  return 'Rs ' + Number(amount).toLocaleString();
}

// Number of rental days between two dates (e.g. 10 Jan -> 13 Jan = 3 days).
export function calculateDays(pickupDate, returnDate) {
  if (!pickupDate || !returnDate) return 0;
  const oneDay = 1000 * 60 * 60 * 24;
  const difference = new Date(returnDate) - new Date(pickupDate);
  return Math.round(difference / oneDay);
}

// Total = (car price x days) + (each selected extra x days)
export function calculateTotal(carPrice, days, selectedExtras) {
  let extrasPerDay = 0;
  extras.forEach((extra) => {
    if (selectedExtras.includes(extra.name)) {
      extrasPerDay = extrasPerDay + extra.price;
    }
  });
  return (carPrice + extrasPerDay) * days;
}

// Simple unique booking number, e.g. "DE483920"
export function createBookingId() {
  return 'DE' + Date.now().toString().slice(-6);
}

// Today's date in the format used by <input type="date"> (YYYY-MM-DD).
export function today() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return d.getFullYear() + '-' + month + '-' + day;
}
