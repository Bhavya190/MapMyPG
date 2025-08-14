import React, { useState } from 'react';
import API from '../api/api';
import { useNavigate } from 'react-router-dom';
import jwt_decode from 'jwt-decode';

function Login({ setAuth, setUsername }) {
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = e => {
    setFormData({...formData, [e.target.name]: e.target.value});
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const response = await API.post('token/', formData);
      localStorage.setItem('access_token', response.data.access);
      const decoded = jwt_decode(response.data.access);
      setAuth(true);
      setUsername(decoded.username);
      navigate('/pgs');
    } catch (err) {
      setError('Login failed. Check credentials.');
    }
  };

  return (
    <div className="col-md-6 offset-md-3">
      <h2>Login</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label>Username</label>
          <input name="username" className="form-control" value={formData.username} onChange={handleChange} required/>
        </div>
        <div className="mb-3">
          <label>Password</label>
          <input name="password" type="password" className="form-control" value={formData.password} onChange={handleChange} required/>
        </div>
        <button className="btn btn-primary" type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
