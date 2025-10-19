import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const Navbar = () => {
  const linkStyle = "hover:text-purple-300 transition-colors";
  const activeLinkStyle = {
    color: '#c4b5fd', // A light purple color from Tailwind's palette
    textDecoration: 'underline',
  };

  return (
    <nav className="bg-purple-800 bg-opacity-80 text-white p-4 shadow-lg backdrop-blur-md">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold hover:text-purple-200 transition-colors">
          Acupuncture Clinic
        </Link>
        <div className="space-x-6 text-lg">
          <NavLink to="/" className={linkStyle} style={({ isActive }) => isActive ? activeLinkStyle : undefined}>Home</NavLink>
          <NavLink to="/booking" className={linkStyle} style={({ isActive }) => isActive ? activeLinkStyle : undefined}>Book Appointment</NavLink>
          <NavLink to="/dashboard" className={linkStyle} style={({ isActive }) => isActive ? activeLinkStyle : undefined}>Dashboard</NavLink>
          <NavLink to="/auth" className={linkStyle} style={({ isActive }) => isActive ? activeLinkStyle : undefined}>Login</NavLink>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
