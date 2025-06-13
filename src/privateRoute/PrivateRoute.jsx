import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router';
import useAuth from '../hooks/useAuth';
import LoadingSpinner from '../components/LoadingSpiner';

export default function PrivateRoute({ children }) {
  const { currentUser, loading } = useAuth();
  const location = useLocation();

//  from = location.state?.from || '/'

  if (loading) {
    return (
      <LoadingSpinner></LoadingSpinner>
    );
  }


  if (!currentUser) {
    return <Navigate to="/auth" state={{ from: location }} replace />;
  }


  return <>{children}</>;
}