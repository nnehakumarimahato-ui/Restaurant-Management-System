import { NavLink, Outlet, useNavigate } from 'react-router-dom';

const nav = [
  { path: '/dashboard', label: 'Dashboard', roles: [ 'Customer', 'Waiter', 'Chef', 'Admin' ] },
  { path: '/reservations', label: 'Reservations', roles: [ 'Customer', 'Waiter', 'Chef', 'Admin' ] },
  { path: '/orders', label: 'Orders', roles: [ 'Waiter', 'Admin' ] },
  { path: '/kitchen', label: 'Kitchen', roles: [ 'Chef', 'Admin' ] },
  { path: '/billing', label: 'Billing', roles: [ 'Waiter', 'Admin' ] },
];

function Layout({ user, onLogout }) {
  const navigate = useNavigate();
  const allowedNav = nav.filter((item) => item.roles.includes(user?.role));

  return (
    <>
      <header className="navbar">
        <div>
          <strong>Restaurant Management</strong>
          <div style={{ color: '#5a6173', fontSize: '0.95rem' }}>
            {user?.name} • {user?.role}
          </div>
        </div>
        <nav className="nav-list">
          {allowedNav.map((item) => (
            <NavLink key={item.path} to={item.path} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div>
          <button className="secondary" onClick={() => { onLogout(); navigate('/login'); }}>
            Logout
          </button>
        </div>
      </header>
      <main className="container">
        <Outlet />
      </main>
    </>
  );
}

export default Layout;
