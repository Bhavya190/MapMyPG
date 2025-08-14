import React from 'react';
import { Link } from 'react-router-dom';

function Navbar({ auth, username, handleLogout }) {
  return (
    <nav className="navbar navbar-expand-md navbar-dark bg-primary">
      <div className="container">
        <Link to="/" className="navbar-brand">MapMyPG</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav ms-auto">
            {auth
              ? (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/profile">Hi, {username}</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/pgs">PG Listings</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/my-pgs">My PGs</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/add-pg">Add PG</Link>
                  </li>
                  <li className="nav-item">
                    <button className="btn btn-danger nav-link" onClick={handleLogout}>Logout</button>
                  </li>
                </>
              )
              : (
                <>
                  <li className="nav-item">
                    <Link className="nav-link" to="/login">Login</Link>
                  </li>
                  <li className="nav-item">
                    <Link className="nav-link" to="/register">Register</Link>
                  </li>
                </>
              )}
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
