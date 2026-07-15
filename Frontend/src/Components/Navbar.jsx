import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = ({ user, setUser }) => {
  const navigate = useNavigate();
  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    navigate('/signin');
  };

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200 px-6 py-4">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 text-xl font-black tracking-tight text-slate-900">
          <span className="p-2 bg-indigo-600 text-white rounded-xl shadow-md shadow-indigo-200">💰</span>
          <span>Finance<span className="text-indigo-600">Tracker</span></span>
        </Link>
        
        <div className="flex gap-6 items-center">
          {user ? (
            <>
              <Link to="/" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">Dashboard</Link>
              <Link to="/profile" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">Profile</Link>
              <button 
                onClick={logout} 
                className="bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-sm hover:bg-slate-800 hover:shadow transition-all"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/signin" className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">Sign In</Link>
              <Link 
                to="/signup" 
                className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-md shadow-indigo-100 hover:bg-indigo-700 hover:shadow-lg transition-all"
              >
                Get Started
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;