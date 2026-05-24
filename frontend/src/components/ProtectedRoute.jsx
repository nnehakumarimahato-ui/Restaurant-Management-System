import { Navigate } from 'react-router-dom';

function ProtectedRoute({ user, allowedRoles, redirectPath = '/login', children }) {
  if (!user) {
    return <Navigate to={redirectPath} replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div className="container">
        <div className="card section">
          <h2>Access denied</h2>
          <p style={{ color: '#5a6173' }}>
            Your role <strong>{user.role}</strong> cannot access this page.
          </p>
        </div>
      </div>
    );
  }

  return children;
}

export default ProtectedRoute;
