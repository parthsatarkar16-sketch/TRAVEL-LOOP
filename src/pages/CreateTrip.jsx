import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Calendar, Users, Plus, X, UploadCloud } from 'lucide-react';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import './CreateTrip.css';

const CreateTrip = () => {
  const navigate = useNavigate();
  const [destinations, setDestinations] = useState(['']);

  const addDestination = () => setDestinations([...destinations, '']);
  const removeDestination = (idx) => setDestinations(destinations.filter((_, i) => i !== idx));

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/itinerary'); // Go to itinerary builder
  };

  return (
    <div className="container animate-fade-in page-wrapper">
      <div className="main-content flex justify-center">
        <div className="create-trip-container">
          <div className="text-center mb-8">
            <h1>Plan a New Journey</h1>
            <p className="text-muted">Fill in the details to start building your itinerary.</p>
          </div>

          <Card padding="lg">
            <form onSubmit={handleSubmit}>
              <div className="form-section">
                <h3>Trip Details</h3>
                <Input 
                  id="trip-name" 
                  label="Trip Name" 
                  placeholder="e.g., Summer Eurotrip 2024" 
                />
                <div className="mt-4">
                  <label htmlFor="description" className="block text-sm font-medium text-main mb-1">Trip Description</label>
                  <textarea 
                    id="description" 
                    className="w-full p-3 border border-gray-200 rounded-md focus:border-primary focus:ring-1 focus:ring-primary outline-none transition" 
                    rows="3" 
                    placeholder="What's this trip about?"
                  ></textarea>
                </div>
              </div>

              <div className="form-section">
                <h3>Destinations</h3>
                {destinations.map((dest, idx) => (
                  <div key={idx} className="destination-row flex items-center gap-2 mb-2">
                    <Input 
                      id={`dest-${idx}`}
                      placeholder="e.g., Tokyo, Japan"
                      icon={MapPin}
                      className="flex-1"
                      fullWidth={false}
                    />
                    {destinations.length > 1 && (
                      <button 
                        type="button" 
                        className="remove-btn"
                        onClick={() => removeDestination(idx)}
                      >
                        <X size={20} />
                      </button>
                    )}
                  </div>
                ))}
                <Button 
                  type="button" 
                  variant="ghost" 
                  onClick={addDestination}
                  className="mt-2"
                >
                  <Plus size={16} /> Add another city
                </Button>
              </div>

              <div className="form-row grid grid-cols-2 gap-4">
                <Input 
                  id="start-date" 
                  label="Start Date" 
                  type="date" 
                  icon={Calendar} 
                />
                <Input 
                  id="end-date" 
                  label="End Date" 
                  type="date" 
                  icon={Calendar} 
                />
              </div>

              <div className="form-section mt-4">
                <Input 
                  id="travelers" 
                  label="Number of Travelers" 
                  type="number" 
                  min="1"
                  placeholder="2" 
                  icon={Users} 
                />
              </div>

              <div className="form-section mt-6">
                <h3>Cover Photo (Optional)</h3>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 flex flex-col items-center justify-center text-center cursor-pointer hover:border-primary transition">
                  <UploadCloud size={32} className="text-muted mb-2" />
                  <p className="font-medium mb-1">Click to upload or drag and drop</p>
                  <p className="text-sm text-muted">SVG, PNG, JPG or GIF (max. 5MB)</p>
                </div>
              </div>

              <Button type="submit" fullWidth className="mt-8">
                Start Planning
              </Button>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CreateTrip;
