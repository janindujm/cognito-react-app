import { useEffect, useState } from 'react';
import { getCurrentUser } from 'aws-amplify/auth';
import Landing from './pages/Landing';
import Callback from './pages/Callback';
import AdminPage from './pages/AdminPage';
import UserPage from './pages/UserPage';
import AccessDenied from './pages/AccessDenied';

export default function App() {
  const path = window.location.pathname;

  if (path === '/callback') return <Callback />;

  return <Landing />;
}