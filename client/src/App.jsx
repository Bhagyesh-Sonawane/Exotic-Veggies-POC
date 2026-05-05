import { useState, useEffect } from 'react';

import CustomerOrderPage from './pages/CustomerOrderPage';
import AdminDashboard from './pages/AdminDashboard';
import LoginPage from './pages/LoginPage';

import useStore from './store/useStore';
import { getOrderWindow } from './services/api';

function App() {

  // ✅ Load user from localStorage (only once)
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });

  const setOrderWindow = useStore((state) => state.setOrderWindow);

  // 🔥 LOGIN HANDLER (store user + token)
  const handleLogin = (data) => {
    // data = { user, token }
    setUser(data.user);

    localStorage.setItem("user", JSON.stringify(data.user));
    localStorage.setItem("token", data.token); // 🔥 IMPORTANT
  };

  // 🔥 LOGOUT HANDLER (clear everything)
  const handleLogout = () => {
    setUser(null);

    localStorage.removeItem("user");
    localStorage.removeItem("token"); // 🔥 IMPORTANT
  };

  // 🔥 Fetch order window
  useEffect(() => {
    getOrderWindow().then(res => {
      setOrderWindow(res.data.isOpen);
    });
  }, []);

  // 🔐 ROUTING LOGIC
  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (user.role === "admin") {
    return <AdminDashboard onLogout={handleLogout} />;
  }

  return <CustomerOrderPage user={user} onLogout={handleLogout} />;
}

export default App;