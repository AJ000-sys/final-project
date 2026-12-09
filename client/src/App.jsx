import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import { getMe, logout } from './api.js';
import Header from './components/Header.jsx';
import LoginPage from './pages/LoginPage.jsx';
import Dashboard from './pages/Dashboard.jsx';
import WorkoutForm from './pages/WorkoutForm.jsx';

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getMe()
      .then((data) => setUser(data))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  async function handleLogout() {
    await logout();
    setUser(null);
  }

  if (loading) return <p className="page-status">Loading…</p>;
  if (!user) return <LoginPage />;

  return (
    <>
      <Header user={user} onLogout={handleLogout} />
      <main id="main">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/workouts/new" element={<WorkoutForm />} />
          <Route path="/workouts/:id/edit" element={<WorkoutForm />} />
          <Route path="*" element={<Dashboard />} />
        </Routes>
      </main>
    </>
  );
}