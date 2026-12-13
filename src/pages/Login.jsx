import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { heroImage } from '../data/locations';

function Login({ users, onLogin }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const emailInput = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    emailInput.current.focus();
  }, []);

  function handleSubmit(e) {
    e.preventDefault();
    // Find a user with the same email and password
    const user = users.find((u) => u.email === email.trim().toLowerCase() && u.password === password);

    if (!user) {
      setError('Wrong email or password. Try the demo accounts below.');
      return;
    }

    onLogin(user);
    // Admins go to the dashboard, customers go to the cars page
    navigate(user.role === 'admin' ? '/admin' : '/cars');
  }

  return (
    <div className="auth-page">
      <div className="auth-visual">
        <img className="auth-img" src={heroImage} alt="" />
        <div className="auth-shade"></div>
        <div className="auth-visual-copy">
          <h2>Lahore's car rental, booked online.</h2>
          <p>Seven branches, from Allama Iqbal Airport to DHA Phase 5.</p>
        </div>
      </div>

      <div className="auth-form-wrap">
        <form className="auth-form stack" onSubmit={handleSubmit}>
          <h1>Log in</h1>
          {error && <p className="alert alert-error">{error}</p>}

          <label className="field">Email
            <input ref={emailInput} type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label className="field">Password
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
          <button type="submit" className="btn btn-primary btn-lg btn-block">Log in</button>

          <div className="demo-creds">
            <div>
              <strong>Demo accounts</strong>
              <span>Customer: <code>customer@driveease.demo</code> / <code>demo123</code></span>
              <span>Admin: <code>admin@driveease.demo</code> / <code>admin123</code></span>
            </div>
          </div>

          <p className="auth-switch">New to DriveEase? <Link to="/register" className="link">Create an account</Link></p>
        </form>
      </div>
    </div>
  );
}

export default Login;
