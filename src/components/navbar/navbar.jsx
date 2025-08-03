import React from 'react';
import './navbar.css';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <Link to="/" className="navbar-title">Blimit</Link>
      </div>
      <div className="navbar-buttons">
        <Link to="/signup">
          <button className="btn signup">Sign Up</button>
        </Link>
        <Link to="/login">
          <button className="btn login">Login</button>
        </Link>
      </div>
    </nav>
  );
}