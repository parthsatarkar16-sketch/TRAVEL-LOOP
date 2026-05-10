import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Calendar, Clock, Share2, Edit2, Download, List, Calendar as CalendarIcon, DollarSign } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import './ItineraryView.css';

const ItineraryView = () => {
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'calendar'

  const days = [
    {
      id: 1,
      date: 'Aug 10',
      title: 'Arrival in Tokyo',
      activities: [
        { id: 101, time: '14:00', title: 'Check-in at Hotel', location: 'Shinjuku Prince Hotel', type: 'Lodging', cost: '$0' },
        { id: 102, time: '16:00', title: 'Shibuya Crossing & Exploring', location: 'Shibuya City', type: 'Sightseeing', cost: '$0' },
        { id: 103, time: '19:30', title: 'Dinner at Sushi Dai', location: 'Tsukiji Outer Market', type: 'Food', cost: '$45' }
      ]
    },
    {
      id: 2,
      date: 'Aug 11',
      title: 'Historical Asakusa',
      activities: [
        { id: 201, time: '09:00', title: 'Senso-ji Temple', location: 'Asakusa', type: 'Culture', cost: '$0' },
        { id: 202, time: '12:00', title: 'Lunch at Nakamise Street', location: 'Asakusa', type: 'Food', cost: '$15' },
        { id: 203, time: '14:30', title: 'Tokyo Skytree', location: 'Sumida City', type: 'Sightseeing', cost: '$25' }
      ]
    }
  ];

  return (
    <div className="container animate-fade-in page-wrapper">
      <div className="main-content max-w-4xl mx-auto w-full">
        <div className="itinerary-view-hero rounded-xl overflow-hidden mb-8 relative">
          <img src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop" alt="Tokyo" className="w-full h-64 object-cover" />
          <div className="hero-overlay absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-end p-6">
            <h1 className="text-white mb-2">Summer in Japan</h1>
            <div className="text-white flex gap-4 text-sm font-medium">
              <span className="flex items-center gap-1"><Calendar size={16} /> Aug 10 - Aug 24</span>
              <span className="flex items-center gap-1"><MapPin size={16} /> Tokyo, Kyoto, Osaka</span>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center mb-8 border-b border-gray-200 pb-4">
          <div className="flex gap-2">
            <Link to="/itinerary">
              <Button variant="outline" size="sm"><Edit2 size={16} /> Edit</Button>
            </Link>
            <Link to="/budget">
              <Button variant="outline" size="sm">Budget</Button>
            </Link>
            <Link to="/packing">
              <Button variant="outline" size="sm">Packing</Button>
            </Link>
            <Link to="/notes">
              <Button variant="outline" size="sm">Notes</Button>
            </Link>
          </div>
          <div className="flex gap-2">
            <Link to="/shared/123">
              <Button variant="ghost" size="sm"><Share2 size={16} /> Share</Button>
            </Link>
            <Button variant="ghost" size="sm"><Download size={16} /> Export</Button>
          </div>
        </div>

        <div className="flex justify-between items-center mb-6">
          <h2 className="mb-0">Itinerary Schedule</h2>
          <div className="flex bg-gray-100 p-1 rounded-lg">
            <button 
              className={`px-4 py-2 rounded-md flex items-center gap-2 text-sm font-medium transition ${viewMode === 'list' ? 'bg-white shadow-sm text-primary' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => setViewMode('list')}
            >
              <List size={16} /> List View
            </button>
            <button 
              className={`px-4 py-2 rounded-md flex items-center gap-2 text-sm font-medium transition ${viewMode === 'calendar' ? 'bg-white shadow-sm text-primary' : 'text-gray-500 hover:text-gray-700'}`}
              onClick={() => setViewMode('calendar')}
            >
              <CalendarIcon size={16} /> Calendar
            </button>
          </div>
        </div>

        {viewMode === 'calendar' ? (
          <div className="text-center py-12 bg-gray-50 rounded-xl border-2 border-dashed border-gray-200">
            <CalendarIcon size={48} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-gray-500">Calendar View</h3>
            <p className="text-muted">A standard month grid view goes here.</p>
          </div>
        ) : (
          <div className="view-timeline">
          {days.map((day) => (
            <div key={day.id} className="view-day mb-10">
              <div className="flex items-center gap-4 mb-6">
                <div className="view-date-badge flex flex-col items-center justify-center bg-primary-light text-white rounded-lg w-16 h-16 shadow-md">
                  <span className="text-xs uppercase font-bold tracking-wider">{day.date.split(' ')[0]}</span>
                  <span className="text-2xl font-bold leading-none">{day.date.split(' ')[1]}</span>
                </div>
                <h2 className="text-2xl mb-0">{day.title}</h2>
              </div>

              <div className="view-activities pl-8 border-l-2 border-primary-light ml-8 space-y-6">
                {day.activities.map((act) => (
                  <Card key={act.id} padding="md" className="view-activity-card relative">
                    <div className="activity-dot absolute -left-10 w-4 h-4 rounded-full bg-primary border-4 border-white shadow-sm"></div>
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-lg mb-1">{act.title}</h3>
                        <div className="flex flex-col gap-1 text-sm text-muted">
                          <span className="flex items-center gap-1"><Clock size={14} /> {act.time}</span>
                          <span className="flex items-center gap-1"><MapPin size={14} /> {act.location}</span>
                          <span className="flex items-center gap-1 text-green-600 font-medium"><DollarSign size={14} /> {act.cost}</span>
                        </div>
                      </div>
                      <span className="type-tag bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-xs font-medium">
                        {act.type}
                      </span>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
        )}
      </div>
    </div>
  );
};

export default ItineraryView;
