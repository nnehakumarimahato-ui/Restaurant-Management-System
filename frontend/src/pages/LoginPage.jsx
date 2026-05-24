import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { login } from '../services/auth';

const roles = ['Customer', 'Waiter', 'Chef', 'Admin'];
const demoAccounts = [
  { email: 'alice@example.com', role: 'Customer' },
  { email: 'waiter@example.com', role: 'Waiter' },
  { email: 'chef@example.com', role: 'Chef' },
  { email: 'admin@example.com', role: 'Admin' },
];

function LoginPage({ user, onLogin }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Customer');
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      navigate('/dashboard');
    }
  }, [user, navigate]);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    try {
      const loggedInUser = await login({ email, role });
      onLogin(loggedInUser);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed.');
    }
  };

  return (
    <div className="container" style={{ paddingTop: 48 }}>
      <div className="card" style={{ maxWidth: 520, margin: '0 auto' }}>
        <h1 className="page-title">Restaurant Staff Login</h1>
        <p style={{ color: '#5a6173' }}>Use one of the demo accounts below or enter your email and role.</p>

        <div className="card section" style={{ background: '#f6f7fb' }}>
          <strong>Demo credentials</strong>
          <ul>
            {demoAccounts.map((account) => (
              <li key={`${account.email}-${account.role}`}>{account.email} • {account.role}</li>
            ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="form-row">
          <div className="input-group">
            <label>Email</label>
            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your email" required />
          </div>
          <div className="input-group">
            <label>Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value)}>
              {roles.map((roleOption) => (
                <option key={roleOption} value={roleOption}>{roleOption}</option>
              ))}
            </select>
          </div>
          <button type="submit">Login</button>
          {error && <p className="message-box">{error}</p>}
        </form>
      </div>
    </div>
  );
}

export default LoginPage;
