// A few sample bookings so the admin dashboard is not empty on first load.
const bookings = [
  {
    id: 'DE1001', carId: 'v05', carName: 'Toyota Corolla Altis Grande', userEmail: 'customer@driveease.demo',
    name: 'Zara Ahmed', phone: '0321 4567890', location: 'Allama Iqbal Intl. Airport',
    pickupDate: '2026-11-02', returnDate: '2026-11-05', days: 3, extras: ['GPS Navigation'],
    payment: 'Cash on pickup', total: 30900, status: 'Completed',
  },
  {
    id: 'DE1002', carId: 'v09', carName: 'Toyota Fortuner Legender', userEmail: 'customer@driveease.demo',
    name: 'Zara Ahmed', phone: '0321 4567890', location: 'Model Town',
    pickupDate: '2027-01-10', returnDate: '2027-01-14', days: 4, extras: [],
    payment: 'Card (demo)', total: 96000, status: 'Confirmed',
  },
  {
    id: 'DE1003', carId: 'v13', carName: 'Mercedes-Benz E 200 AMG Line', userEmail: 'omar@example.com',
    name: 'Omar Farooq', phone: '0333 1122334', location: 'DHA Phase 5',
    pickupDate: '2027-01-20', returnDate: '2027-01-22', days: 2, extras: ['Professional Chauffeur'],
    payment: 'Cash on pickup', total: 99000, status: 'Pending',
  },
];

export default bookings;
