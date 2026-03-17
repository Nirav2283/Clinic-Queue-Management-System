import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/authProvider';

function ProtectedRoute({ children, allowedRoles }) {
  const navigate = useNavigate();
  const { isAuthenticated, loading, user } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (!isAuthenticated) {
        navigate("/login");
      } else if (allowedRoles && !allowedRoles.includes(user?.role)) {
        navigate("/");
      }
    }
  }, [loading]);

  if (loading) return <div>Loading...</div>;

  return children;
}

export default ProtectedRoute
