'use client';

import { useAuth } from './context/AuthContext';
import LoginPage from './components/LoginPage';
import Dashboard from './components/Dashboard';

export default function Home() {
  const { isLoggedIn } = useAuth();

  return isLoggedIn ? <Dashboard /> : <LoginPage />;
}
