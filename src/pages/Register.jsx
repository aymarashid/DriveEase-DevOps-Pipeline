import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { heroImage } from '../data/locations';

function Register({ users, onRegister }) {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [error, setError] = useState('');
  const nameInput = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    nameInput.current.focus();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    const email = form.email.trim().toLowerCase();

    if (form.name === '' || email === '' || form.password === '') {
      setError('Please fill in all the fields.');
      return;
    }
    if (!email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (form.password !== form.confirm) {
      setError('Passwords do not match.');
      return;
    }
    if (users.find((u) => u.email === email)) {
      setError('An account with this email already exists.');
      return;
    }

    const newUser = { id: Date.now(), name: form.name, email: email, password: form.password, role: 'customer' };
    onRegister(newUser);
    navigate('/cars');
  }

  return (
    <div className="auth-page">
      <div className="auth-visual">
        <img className="auth-img" src={heroImage} alt="" />
        <div className="auth-shade"></div>
        <div className="auth-visual-copy">
          <h2>Create your DriveEase account.</h2>
          <p>Your account is saved in this browser only (demo).</p>
        </div>
      </div>

      <div className="auth-form-wrap">
        <form className="auth-form stack" onSubmit={handleSubmit}>
          <h1>Sign up</h1>
          {error && <p className="alert alert-error">{error}</p>}

          <label className="field">Full name
            <input ref={nameInput} name="name" value={form.name} onChange={handleChange} />
          </label>
          <label className="field">Email
            <input type="email" name="email" value={form.email} onChange={handleChange} />
          </label>
          <label className="field">Password
            <input type="password" name="password" value={form.password} onChange={handleChange} />
          </label>
          <label className="field">Confirm password
            <input type="password" name="confirm" value={form.confirm} onChange={handleChange} />
          </label>
          <button type="submit" className="btn btn-primary btn-lg btn-block">Create account</button>

          <p className="auth-switch">Already have an account? <Link to="/login" className="link">Log in</Link></p>
        </form>
      </div>
    </div>
  );
}

export default Register;
