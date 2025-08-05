import React, { useState, useEffect } from "react";
import jwt_decode from "jwt-decode";
import Login from "./components/LoginForm";
import AdminDashboard from "./components/AdminDashboard";
import ParentDashboard from "./components/ParentDashboard";
import './styles.css';

function App() {
  const [userType, setUserType] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));

  useEffect(() => {
    if (token) {
      const decodedToken = jwt_decode(token);
      setUserType(decodedToken.role);
    }
  }, [token]);

  const handleLogin = async (username, password) => {
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
      });

      if (res.ok) {
        const { token } = await res.json();
        localStorage.setItem("token", token);
        setToken(token);
      } else {
        // Handle login error
        console.error('Login failed');
      }
    } catch (error) {
      console.error('Error during login:', error);
    }
  };

  return (
    <div className="App">
      {!userType ? (
        <Login onLogin={handleLogin} />
      ) : userType === 'admin' ? (
        <AdminDashboard />
      ) : (
        <ParentDashboard />
      )}
    </div>
  );
}

export default App;
