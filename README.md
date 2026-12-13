# DriveEase – Car Rental in Lahore

A car rental website built with **React + Vite** for the Advanced Frontend Development course.
DriveEase operates only in **Lahore** (7 branches). Everything runs in the browser. There is no backend, and data is saved in **LocalStorage**.

> Demo project: no real bookings or payments are made. Login is a simple demo, not real security.

## How to run

```bash
npm install
npm run dev      # opens http://localhost:5173
```

**Demo accounts**
- Customer: `customer@driveease.demo` / `demo123`
- Admin: `admin@driveease.demo` / `admin123`

To reset everything, clear the site's LocalStorage in the browser (DevTools → Application → Local Storage).

## Features

- **Home page:** banner with search, car types, popular cars, how it works, Lahore branches
- **Cars page:** search, filters (type, transmission, fuel, max price, available only) and sort by price
- **Car details:** photo gallery, specifications and a "Book this car" button
- **Booking form:** one simple form with details, Lahore branch, dates, extras, payment (demo) and a live total
- **Booking confirmation:** booking number and summary
- **My bookings:** list of your bookings, with cancel
- **Favourites:** heart button on every car, saved in LocalStorage
- **Login and registration**
- **Admin dashboard:** statistics; add, edit and delete cars; availability switch; change booking status
- **Light and dark theme**, plus a responsive layout for desktop and mobile

## Project structure

```
src/
  main.jsx            Starts React and wraps <App /> in <BrowserRouter>
  App.jsx             Holds all the main state, saves it to LocalStorage, defines the routes
  components/
    Navbar.jsx        Top menu (links, login/logout, theme button, mobile menu)
    Footer.jsx        Bottom of every page
    CarCard.jsx       One car box, used on Home, Cars and Favourites pages
    CarForm.jsx       Add / edit car form for the admin
    Message.jsx       Small notification at the bottom of the screen
  pages/
    Home.jsx          Landing page
    Cars.jsx          Car list with search, filters and sorting
    CarDetails.jsx    One car (uses the id from the URL)
    Booking.jsx       Booking form + price summary
    Confirmation.jsx  Shown after booking
    MyBookings.jsx    Bookings of the logged-in user
    Favorites.jsx     Saved cars
    Login.jsx         Login form
    Register.jsx      Sign-up form
    Admin.jsx         Admin dashboard (stats, car CRUD, bookings)
    NotFound.jsx      404 page
  data/
    cars.js           23 sample cars (Lahore branches, real photos)
    locations.js      Lahore branch names, car categories, banner photo
    extras.js         Optional extras and their daily price
    users.js          Demo admin and customer accounts
    bookings.js       3 sample bookings
  utils/
    storage.js        loadData() and saveData() for LocalStorage
    helpers.js        formatPrice, calculateDays, calculateTotal, createBookingId, today
  styles/             base.css, components.css, pages.css
```

## How the data flows (good to explain in the viva)

1. `App.jsx` keeps `cars`, `bookings`, `users`, `favorites`, `currentUser` and `theme` in **useState**.
2. When the app starts, each state is read from LocalStorage with `loadData()`. The first time, the sample data from `data/` is used instead.
3. A **useEffect** for each piece of state calls `saveData()` whenever that state changes, so data survives a page refresh.
4. `App.jsx` passes the data and functions (such as `addBooking` and `toggleFavorite`) to the pages as **props**.
5. Pages call these functions when the user clicks or submits a form. App updates its state, and React re-renders the page.

## React concepts used, and where

| Concept | Where |
|---|---|
| Functional components | Every file in `components/` and `pages/` |
| Props | `App.jsx` passes data and functions to pages; pages pass `car`, `isFavorite` and `onToggleFavorite` to `CarCard` |
| useState | App data in `App.jsx`; filter values in `Cars.jsx`; form fields in `Booking.jsx`, `Login.jsx`, `Register.jsx`, `CarForm.jsx`; selected photo in `CarDetails.jsx`; mobile menu in `Navbar.jsx` |
| useEffect | `App.jsx`: saving to LocalStorage, applying the theme, hiding the message after 3 seconds. Also used to focus inputs when a page opens |
| useRef | Focus the first input in `Booking.jsx`, `Login.jsx`, `Register.jsx` and `CarForm.jsx` |
| React Router | Routes in `App.jsx`; `Link`/`NavLink` for navigation; `useParams` (car id, booking id); `useNavigate` (go to a page after submitting); `useSearchParams` (home search → cars page); `Navigate` (protect admin and my-bookings pages) |
| map() | Lists of cars, categories, branches, extras, table rows |
| Conditional rendering | Empty states, "car not found", error messages, admin-only links, login vs logout buttons, add/edit form |
| Event handling | `onClick`, `onChange`, `onSubmit` throughout |
| Forms | Booking, login, register, home search, filters, admin car form |
| LocalStorage | `utils/storage.js`, used by `App.jsx` |
| CRUD | Cars: create, read, update, delete in `Admin.jsx` + `CarForm.jsx`. Bookings: create in `Booking.jsx`, update status in `MyBookings.jsx` and `Admin.jsx` |

**Other libraries:** `react-router-dom` for pages and `lucide-react` for icons only. The icons are ordinary components, such as `<Heart size={16} />`.

## Pricing rule

`total = (car price per day + price of each selected extra) × number of days`

For example, a Honda Civic at Rs 12,500 for 3 days with GPS (Rs 800/day) costs (12,500 + 800) × 3 = **Rs 39,900**.

## Photos

The car photos are real photographs from **Wikimedia Commons** (CC BY / CC BY-SA licences). They load from the internet. If a photo can't load, a simple placeholder image (`public/car-placeholder.svg`) is shown instead.
