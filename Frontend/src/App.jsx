import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Home from './Pages/Home';
import Profile from './Pages/Profile';
import Signin from './Pages/Signin';
import Signup from './Pages/Signup';
import ForgotPassword from './Pages/ForgotPassword';
import ProtectedRoute from './Components/ProtectedRoute';
function App() {
  const [user, setUser] = useState(localStorage.getItem('token') ? {} : null);

  return (
    <Router>
      <Navbar user={user} setUser={setUser} />
      <div className="min-h-screen bg-gray-50 text-gray-900">
        <Routes>
          <Route path="/signin" element={!user ? <Signin setUser={setUser} /> : <Navigate to="/" />} />
          <Route path="/signup" element={!user ? <Signup /> : <Navigate to="/" />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/" element={<ProtectedRoute user={user}><Home /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute user={user}><Profile setUser={setUser} /></ProtectedRoute>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;