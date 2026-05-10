import React from 'react';
import { Link } from 'react-router-dom';
import { Compass, Map, Calendar, ArrowRight, MapPin } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import './Dashboard.css';

const Dashboard = () => {
  const currentUser = JSON.parse(localStorage.getItem('traveloop_current_user')) || { name: 'PARTH' };
  const firstName = currentUser.name ? currentUser.name.split(' ')[0] : 'Traveler';
  const upcomingTrips = [
    { id: 1, title: 'Summer in Japan', dates: 'Aug 10 - Aug 24', image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600&auto=format&fit=crop' },
    { id: 2, title: 'Weekend in Paris', dates: 'Oct 5 - Oct 8', image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=600&auto=format&fit=crop' }
  ];

  const popularDestinations = [
    { name: 'Bali, Indonesia', type: 'Tropical' },
    { name: 'Rome, Italy', type: 'Historical' },
    { name: 'Kyoto, Japan', type: 'Cultural' }
  ];

  return (
    <div className="container animate-fade-in">
      <div className="dashboard-header mt-8 mb-8">
        <div>
          <h1 className="text-3xl">Welcome back, {firstName}!</h1>
          <p className="text-muted">Ready for your next adventure?</p>
        </div>
        <Link to="/create-trip">
          <Button>
            <Map size={18} />
            Plan New Trip
          </Button>
        </Link>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-main">
          <div className="section-header flex justify-between items-center mb-4">
            <h2>Upcoming Trips</h2>
            <Link to="/my-trips" className="text-primary font-medium flex items-center gap-1">
              View all <ArrowRight size={16} />
            </Link>
          </div>
          
          <div className="trips-grid">
            {upcomingTrips.map(trip => (
              <Card key={trip.id} hover padding="none" className="trip-card">
                <div className="trip-img-container">
                  <img src={trip.image} alt={trip.title} className="trip-img" />
                </div>
                <div className="trip-info p-4">
                  <h3 className="text-xl mb-1">{trip.title}</h3>
                  <p className="text-muted flex items-center gap-2">
                    <Calendar size={16} />
                    {trip.dates}
                  </p>
                  <Link to={`/itinerary`} className="mt-4 inline-block">
                    <Button variant="outline" size="sm">View Itinerary</Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>

          <h2 className="mt-8 mb-4">Quick Actions</h2>
          <div className="quick-actions grid grid-cols-2 gap-4 md:grid-cols-4">
            <Link to="/city-search">
              <Card hover className="action-card text-center">
                <div className="action-icon bg-blue"><MapPin size={24} /></div>
                <span className="font-medium mt-2 block">Find Cities</span>
              </Card>
            </Link>
            <Link to="/activity-search">
              <Card hover className="action-card text-center">
                <div className="action-icon bg-orange"><Compass size={24} /></div>
                <span className="font-medium mt-2 block">Activities</span>
              </Card>
            </Link>
          </div>
        </div>

        <div className="dashboard-sidebar">
          <Card className="mb-6 border-l-4 border-primary">
            <h3 className="mb-2">Budget Highlights</h3>
            <div className="flex justify-between items-center mb-1">
              <span className="text-sm font-medium">Summer in Japan</span>
              <span className="text-sm text-primary font-bold">₹96,000 Left</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2 mb-4">
              <div className="bg-primary h-2 rounded-full" style={{ width: '60%' }}></div>
            </div>
            <Link to="/budget" className="text-sm text-primary hover:underline font-medium">
              View details →
            </Link>
          </Card>

          <Card className="inspiration-card">
            <h3 className="mb-4">Travel Inspiration</h3>
            <div className="flex flex-col gap-4">
              {popularDestinations.map((dest, idx) => (
                <div key={idx} className="dest-item flex items-center gap-3">
                  <div className="dest-icon">
                    <MapPin size={18} className="text-primary" />
                  </div>
                  <div>
                    <h4 className="mb-0 text-md">{dest.name}</h4>
                    <span className="text-sm text-muted">{dest.type}</span>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="ghost" fullWidth className="mt-4">Explore More</Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
