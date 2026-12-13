import { useState, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Message from './components/Message';

import Home from './pages/Home';
import Cars from './pages/Cars';
import CarDetails from './pages/CarDetails';
import Booking from './pages/Booking';
import Confirmation from './pages/Confirmation';
import MyBookings from './pages/MyBookings';
import Favorites from './pages/Favorites';
import Login from './pages/Login';
import Register from './pages/Register';
import Admin from './pages/Admin';
import NotFound from './pages/NotFound';

import defaultCars from './data/cars';
import defaultUsers from './data/users';
import defaultBookings from './data/bookings';
import { loadData, saveData } from './utils/storage';

// App is the "parent" of every page. It keeps all the important data in
// useState and passes it down to the pages as props.
function App() {
  // ---------- State (loaded from LocalStorage, or the sample data the first time) ----------
  const [cars, setCars] = useState(() => loadData('driveease-cars', defaultCars));
  const [bookings, setBookings] = useState(() => loadData('driveease-bookings', defaultBookings));
  const [users, setUsers] = useState(() => loadData('driveease-users', defaultUsers));
  const [favorites, setFavorites] = useState(() => loadData('driveease-favorites', []));
  const [currentUser, setCurrentUser] = useState(() => loadData('driveease-current-user', null));
  const [theme, setTheme] = useState(() => loadData('driveease-theme', 'light'));
  const [message, setMessage] = useState('');

  // ---------- Save to LocalStorage whenever the data changes ----------
  useEffect(() => {
    saveData('driveease-cars', cars);
  }, [cars]);
  useEffect(() => {
    saveData('driveease-bookings', bookings);
  }, [bookings]);
  useEffect(() => {
    saveData('driveease-users', users);
  }, [users]);
  useEffect(() => {
    saveData('driveease-favorites', favorites);
  }, [favorites]);
  useEffect(() => {
    saveData('driveease-current-user', currentUser);
  }, [currentUser]);

  // Apply light / dark theme to the <html> element.
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    saveData('driveease-theme', theme);
  }, [theme]);

  // Hide the notification message automatically after 3 seconds.
  useEffect(() => {
    if (message === '') return;
    const timer = setTimeout(() => setMessage(''), 3000);
    return () => clearTimeout(timer);
  }, [message]);

  // ---------- Functions passed to pages as props ----------
  function showMessage(text) {
    setMessage(text);
  }

  function toggleTheme() {
    setTheme(theme === 'light' ? 'dark' : 'light');
  }

  function login(user) {
    setCurrentUser(user);
    showMessage('Welcome, ' + user.name + '!');
  }

  function logout() {
    setCurrentUser(null);
    showMessage('You have logged out.');
  }

  function registerUser(newUser) {
    setUsers([...users, newUser]);
    setCurrentUser(newUser);
    showMessage('Account created. Welcome to DriveEase!');
  }

  function toggleFavorite(carId) {
    if (favorites.includes(carId)) {
      setFavorites(favorites.filter((id) => id !== carId));
      showMessage('Removed from favourites.');
    } else {
      setFavorites([...favorites, carId]);
      showMessage('Saved to favourites.');
    }
  }

  // Bookings: Create + Update status
  function addBooking(newBooking) {
    setBookings([newBooking, ...bookings]);
  }

  function updateBookingStatus(bookingId, newStatus) {
    setBookings(bookings.map((b) => (b.id === bookingId ? { ...b, status: newStatus } : b)));
    showMessage('Booking ' + bookingId + ' is now ' + newStatus + '.');
  }

  // Cars: Create, Update, Delete (used by the admin dashboard)
  function addCar(newCar) {
    setCars([newCar, ...cars]);
    showMessage(newCar.brand + ' ' + newCar.model + ' added.');
  }

  function updateCar(updatedCar) {
    setCars(cars.map((car) => (car.id === updatedCar.id ? updatedCar : car)));
    showMessage(updatedCar.brand + ' ' + updatedCar.model + ' updated.');
  }

  function deleteCar(carId) {
    setCars(cars.filter((car) => car.id !== carId));
    setFavorites(favorites.filter((id) => id !== carId));
    showMessage('Car deleted.');
  }

  const isAdmin = currentUser !== null && currentUser.role === 'admin';

  return (
    <div className="app-shell">
      <Navbar currentUser={currentUser} onLogout={logout} theme={theme} onToggleTheme={toggleTheme} favoriteCount={favorites.length} />

      <main className="main">
        <Routes>
          <Route path="/" element={<Home cars={cars} favorites={favorites} onToggleFavorite={toggleFavorite} />} />
          <Route path="/cars" element={<Cars cars={cars} favorites={favorites} onToggleFavorite={toggleFavorite} />} />
          <Route path="/cars/:id" element={<CarDetails cars={cars} favorites={favorites} onToggleFavorite={toggleFavorite} />} />
          <Route
            path="/book/:id"
            element={<Booking cars={cars} currentUser={currentUser} onAddBooking={addBooking} showMessage={showMessage} />}
          />
          <Route path="/confirmation/:id" element={<Confirmation bookings={bookings} />} />
          <Route
            path="/my-bookings"
            element={
              currentUser ? (
                <MyBookings bookings={bookings} currentUser={currentUser} onUpdateStatus={updateBookingStatus} />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route path="/favorites" element={<Favorites cars={cars} favorites={favorites} onToggleFavorite={toggleFavorite} />} />
          <Route path="/login" element={<Login users={users} onLogin={login} />} />
          <Route path="/register" element={<Register users={users} onRegister={registerUser} />} />
          <Route
            path="/admin"
            element={
              isAdmin ? (
                <Admin
                  cars={cars}
                  bookings={bookings}
                  onAddCar={addCar}
                  onUpdateCar={updateCar}
                  onDeleteCar={deleteCar}
                  onUpdateStatus={updateBookingStatus}
                />
              ) : (
                <Navigate to="/login" />
              )
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
      <Message text={message} />
    </div>
  );
}

export default App;
