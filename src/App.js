import React from 'react';
import './App.css';
import Navbar from './components/navbar/navbar.jsx';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/login/login';
import SignUp from './pages/signup/signup';

function App() {
  return (
     <Router>
      <Navbar />
      <div style={{ padding: '24px' }}>
        <Routes>
          <Route path="/login" element={<Login />} /> 
          <Route path="/signup" element={<SignUp />} />
          <Route path="/" element={<div>Bem-vindo à Home!</div>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
