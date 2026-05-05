import { useState, useEffect } from 'react';

import CustomerOrderPage from './pages/CustomerOrderPage';
import AdminDashboard from './pages/AdminDashboard';
import LoginPage from './pages/LoginPage';

import useStore from './store/useStore';
import { getOrderWindow } from './services/api';

function App() {
  const [user, setUser] = useState(null);

  const setOrderWindow = useStore((state) => state.setOrderWindow);

  // 🔐 Load user from localStorage
  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  // 🔄 Save user to localStorage
  const handleLogin = (userData) => {
    localStorage.setItem("user", JSON.stringify(userData));
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  // 🔥 Fetch order window
  useEffect(() => {
    getOrderWindow().then(res => {
      setOrderWindow(res.data.isOpen);
    });
  }, []);

  if (!user) {
    return <LoginPage onLogin={handleLogin} />;
  }

  if (user.role === "admin") {
    return <AdminDashboard onLogout={handleLogout} />;
  }

  return <CustomerOrderPage user={user} onLogout={handleLogout} />;
}

export default App;