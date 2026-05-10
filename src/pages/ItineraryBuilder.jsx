import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Map, Clock, Plus, GripVertical, Settings } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import './ItineraryBuilder.css';

// Mock data (in a real app, we'd use react-beautiful-dnd but for prototype simplicity we'll just show the UI layout or use basic state mapping)
// Since react-beautiful-dnd is not installed and might cause issues in simple mockups, we'll build a static draggable-looking UI first.
// Wait, I should stick to basic React state to simulate reordering without adding more dependencies unless needed.

const ItineraryBuilder = () => {
  const navigate = useNavigate();
  const [showMap, setShowMap] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  
  const [stops, setStops] = useState([
    {
      id: 1,
      city: 'Tokyo',
      dates: 'Aug 10 - Aug 14',
      activities: [
        { id: 101, time: '14:00', title: 'Check-in at Hotel', duration: '1h' },
        { id: 102, time: '16:00', title: 'Shibuya Crossing & Exploring', duration: '3h' },
        { id: 103, time: '19:30', title: 'Dinner at Sushi Dai', duration: '1.5h' }
      ]
    },
    {
      id: 2,
      city: 'Kyoto',
      dates: 'Aug 14 - Aug 18',
      activities: [
        { id: 201, time: '09:00', title: 'Kiyomizu-dera Temple', duration: '2h' },
        { id: 202, time: '12:00', title: 'Lunch near Gion', duration: '1h' }
      ]
    }
  ]);

  return (
    <div className="container animate-fade-in page-wrapper">
      <div className="main-content">
        <div className="builder-header flex justify-between items-end mb-6">
          <div>
            <h1 className="text-3xl">Summer in Japan</h1>
            <p className="text-muted">Aug 10 - Aug 24 • 3 Cities</p>
          </div>
          <div className="flex gap-2">
            <Button variant={showSettings ? "primary" : "outline"} onClick={() => setShowSettings(!showSettings)}>
              <Settings size={18} /> Settings
            </Button>
            <Button variant={showMap ? "primary" : "outline"} onClick={() => setShowMap(!showMap)}>
              <Map size={18} /> {showMap ? 'List View' : 'Map View'}
            </Button>
          </div>
        </div>

        {showSettings && (
          <Card padding="md" className="mb-6 bg-gray-50 border border-gray-200">
            <h3 className="mb-4 text-lg">Itinerary Settings</h3>
            <div className="flex flex-col sm:flex-row gap-4 items-end">
              <div className="flex-1 w-full">
                <label className="block text-sm font-medium mb-1">Trip Name</label>
                <input type="text" className="w-full p-2 border border-gray-200 rounded" defaultValue="Summer in Japan" />
              </div>
              <div className="flex-1 w-full">
                <label className="block text-sm font-medium mb-1">Visibility</label>
                <select className="w-full p-2 border border-gray-200 rounded">
                  <option>Private</option>
                  <option>Shared (Link only)</option>
                  <option>Public</option>
                </select>
              </div>
              <Button onClick={() => setShowSettings(false)}>Save Settings</Button>
            </div>
          </Card>
        )}

        <div className="flex justify-between items-center mb-6">
          <h2>Itinerary Stops</h2>
          <Button variant="outline" onClick={() => {
            const newId = stops.length > 0 ? Math.max(...stops.map(s => s.id)) + 1 : 1;
            setStops([...stops, { id: newId, city: 'New Destination', dates: 'TBD', activities: [] }]);
          }}>
            <Plus size={16} /> Add Stop
          </Button>
        </div>

        <div className="builder-layout">
          {showMap ? (
            <div className="timeline-container bg-gray-200 rounded-lg h-96 flex items-center justify-center relative border border-gray-300 overflow-hidden">
              <iframe
                title="Interactive Map View"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(stops[0]?.city || 'Japan')}&t=&z=12&ie=UTF8&iwloc=&output=embed`}
                width="100%"
                height="100%"
                style={{ border: 0, position: 'absolute', inset: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          ) : (
            <div className="timeline-container">
              {stops.map((stop) => (
              <div key={stop.id} className="day-section mb-8 border-l-4 border-primary pl-4 relative">
                <div className="absolute -left-3 top-0 bg-white border-2 border-primary rounded-full p-1 cursor-move" title="Reorder City">
                  <GripVertical size={16} className="text-primary" />
                </div>
                <div className="day-header flex justify-between items-center mb-4">
                  <div className="flex items-center gap-3">
                    <h2 className="text-2xl mb-0">{stop.city}</h2>
                    <div className="day-badge bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">{stop.dates}</div>
                  </div>
                  <Button variant="ghost" size="sm"><Plus size={16} /> Add Activity</Button>
                </div>

                <div className="activities-list">
                  {stop.activities.map((act) => (
                    <Card key={act.id} hover padding="sm" className="activity-card mb-3 flex items-center gap-4">
                      <div className="drag-handle text-muted cursor-move" title="Reorder Activity">
                        <GripVertical size={20} />
                      </div>
                      <div className="time-col text-sm font-medium text-primary w-16">
                        {act.time}
                      </div>
                      <div className="flex-1">
                        <h4 className="mb-1">{act.title}</h4>
                        <span className="text-xs text-muted flex items-center gap-1">
                          <Clock size={12} /> {act.duration}
                        </span>
                      </div>
                    </Card>
                  ))}
                  <button className="add-activity-btn w-full text-center py-3 border-dashed border-2 border-gray-200 rounded-md text-muted hover:border-primary hover:text-primary transition">
                    + Drag or add new activity to {stop.city}
                  </button>
                </div>
              </div>
              ))}
            </div>
          )}

          <div className="suggestions-sidebar">
            <Card className="sticky-sidebar">
              <h3 className="mb-4">Saved Places</h3>
              <div className="saved-places flex flex-col gap-3">
                <div className="saved-place-item p-3 bg-gray-50 rounded-md border border-gray-100 flex items-center justify-between cursor-grab">
                  <div>
                    <h4 className="text-sm mb-0">Tokyo Skytree</h4>
                    <span className="text-xs text-muted">Sightseeing • 2h</span>
                  </div>
                  <GripVertical size={16} className="text-muted" />
                </div>
                <div className="saved-place-item p-3 bg-gray-50 rounded-md border border-gray-100 flex items-center justify-between cursor-grab">
                  <div>
                    <h4 className="text-sm mb-0">Meiji Shrine</h4>
                    <span className="text-xs text-muted">Cultural • 1.5h</span>
                  </div>
                  <GripVertical size={16} className="text-muted" />
                </div>
              </div>
              <Button fullWidth variant="outline" className="mt-4" onClick={() => navigate('/activity-search')}>
                Search More Places
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItineraryBuilder;
