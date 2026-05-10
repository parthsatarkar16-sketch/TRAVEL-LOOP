import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Trash2, Plus } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import './MyTrips.css';

const MyTrips = () => {
  const [activeTab, setActiveTab] = useState('upcoming');

  const trips = {
    upcoming: [
      { id: 1, title: 'Summer in Japan', dest: 'Tokyo, Kyoto, Osaka', dates: 'Aug 10 - Aug 24, 2024', status: 'Planned', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600&auto=format&fit=crop' },
      { id: 2, title: 'Weekend in Paris', dest: 'Paris, France', dates: 'Oct 5 - Oct 8, 2024', status: 'In Progress', image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=600&auto=format&fit=crop' }
    ],
    past: [
      { id: 3, title: 'Bali Retreat', dest: 'Bali, Indonesia', dates: 'Jan 10 - Jan 20, 2023', status: 'Completed', image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=600&auto=format&fit=crop' }
    ]
  };

  const displayTrips = trips[activeTab];

  return (
    <div className="container animate-fade-in page-wrapper">
      <div className="main-content">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1>My Trips</h1>
            <p className="text-muted">Manage your upcoming and past adventures.</p>
          </div>
          <Link to="/create-trip">
            <Button><Plus size={18} /> New Trip</Button>
          </Link>
        </div>

        <div className="trip-tabs mb-6">
          <button 
            className={`tab-btn ${activeTab === 'upcoming' ? 'active' : ''}`}
            onClick={() => setActiveTab('upcoming')}
          >
            Upcoming
          </button>
          <button 
            className={`tab-btn ${activeTab === 'past' ? 'active' : ''}`}
            onClick={() => setActiveTab('past')}
          >
            Past Trips
          </button>
        </div>

        {displayTrips.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-muted mb-4">No trips found in this category.</p>
            {activeTab === 'upcoming' && (
              <Link to="/create-trip">
                <Button variant="outline">Plan a New Trip</Button>
              </Link>
            )}
          </div>
        ) : (
          <div className="my-trips-grid">
            {displayTrips.map(trip => (
              <Card key={trip.id} hover padding="none" className="my-trip-card">
                <div className="my-trip-img-container">
                  <img src={trip.image} alt={trip.title} />
                  <span className={`status-badge status-${trip.status.toLowerCase().replace(' ', '-')}`}>
                    {trip.status}
                  </span>
                </div>
                <div className="p-4 relative">
                  <button className="more-btn text-gray-400 hover:text-red-500 transition" title="Delete Trip">
                    <Trash2 size={18} />
                  </button>
                  <h3 className="text-xl mb-2 pr-6">{trip.title}</h3>
                  <div className="trip-details text-muted text-sm flex flex-col gap-1 mb-4">
                    <span className="flex items-center gap-2"><MapPin size={14} /> {trip.dest}</span>
                    <span className="flex items-center gap-2"><Calendar size={14} /> {trip.dates}</span>
                  </div>
                  <div className="flex gap-2">
                    <Link to="/itinerary-view" className="flex-1">
                      <Button variant="primary" fullWidth size="sm">View</Button>
                    </Link>
                    <Link to="/itinerary" className="flex-1">
                      <Button variant="outline" fullWidth size="sm">Edit</Button>
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyTrips;
