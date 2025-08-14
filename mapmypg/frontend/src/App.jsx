import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import jwt_decode from 'jwt-decode';
import Navbar from './components/Navbar';
import Register from './components/Register';
import Login from './components/Login';
import PGList from './components/PGList';
import PGForm from './components/PGForm';
import Profile from './components/Profile';
import MyPGs from './components/MyPGs';

function App() {
  const [auth, setAuth] = useState(false);
  const [username, setUsername] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('access_token');
    if (token) {
      const decoded = jwt_decode(token);
      setAuth(true);
      setUsername(decoded.username);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    setAuth(false);
    setUsername('');
  };

  return (
    <Router>
      <Navbar auth={auth} username={username} handleLogout={handleLogout} />
      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Navigate to="/pgs" />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login setAuth={setAuth} setUsername={setUsername} />} />
          <Route path="/pgs" element={<PGList />} />
          <Route path="/add-pg" element={auth ? <PGForm /> : <Navigate to="/login" />} />
          <Route path="/profile" element={auth ? <Profile /> : <Navigate to="/login" />} />
          <Route path="/my-pgs" element={auth ? <MyPGs /> : <Navigate to="/login" />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
