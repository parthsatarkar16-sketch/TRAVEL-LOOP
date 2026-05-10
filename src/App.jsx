import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import CreateTrip from './pages/CreateTrip';
import MyTrips from './pages/MyTrips';
import ItineraryBuilder from './pages/ItineraryBuilder';
import CitySearch from './pages/CitySearch';
import ActivitySearch from './pages/ActivitySearch';
import ItineraryView from './pages/ItineraryView';
import BudgetBreakdown from './pages/BudgetBreakdown';
import PackingChecklist from './pages/PackingChecklist';
import SharedItinerary from './pages/SharedItinerary';
import ProfileSettings from './pages/ProfileSettings';
import TripNotes from './pages/TripNotes';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Router>
      <div className="page-wrapper">
        <Navbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/login" />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/create-trip" element={<CreateTrip />} />
            <Route path="/my-trips" element={<MyTrips />} />
            <Route path="/itinerary" element={<ItineraryBuilder />} />
            <Route path="/city-search" element={<CitySearch />} />
            <Route path="/activity-search" element={<ActivitySearch />} />
            <Route path="/itinerary-view" element={<ItineraryView />} />
            <Route path="/budget" element={<BudgetBreakdown />} />
            <Route path="/packing" element={<PackingChecklist />} />
            <Route path="/shared/:id" element={<SharedItinerary />} />
            <Route path="/profile" element={<ProfileSettings />} />
            <Route path="/notes" element={<TripNotes />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
