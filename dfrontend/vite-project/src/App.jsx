import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './Context/AuthContext';
import Navbar from './Components/Navbar/Navbar';
import Footer from './Components/Footer/Footer';
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';
import AuthPage from './Pages/AuthPage';
import EventsPage from './Pages/EventsPage';
import Profile from './Pages/Profile';
import AdminDashboard from './Pages/AdminDashboard';
import UsersList from './Pages/UsersList';
import CategoryList from './Pages/CategoryList';
import ConsultationList from './Pages/ConsultationList';
import './App.css';

export default function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<UsersList />} />
          <Route path="/admin/categories" element={<CategoryList />} />
          <Route path="/admin/consultations" element={<ConsultationList />} />
          <Route
            path="*"
            element={
              <div className="app-container">
                <Navbar />
                <main className="main-content">
                  <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/auth" element={<AuthPage />} />
                    <Route path="/events" element={<EventsPage />} />
                    <Route path="/profile" element={<Profile />} />
                  </Routes>
                </main>
                <Footer />
              </div>
            }
          />
        </Routes>
      </Router>
    </AuthProvider>
  );
}
