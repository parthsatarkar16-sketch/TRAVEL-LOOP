import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, MapPin, Star, Filter } from 'lucide-react';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import './CitySearch.css';

const CitySearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All Regions');

  const citiesList = [
    { id: 1, name: 'Kyoto', country: 'Japan', region: 'Asia', costIndex: '₹₹₹', popularity: 'High', rating: 4.9, tags: ['Culture', 'Temples'], image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=600&auto=format&fit=crop' },
    { id: 2, name: 'Paris', country: 'France', region: 'Europe', costIndex: '₹₹₹₹', popularity: 'Very High', rating: 4.8, tags: ['Romance', 'Museums'], image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=600&auto=format&fit=crop' },
    { id: 3, name: 'Bali', country: 'Indonesia', region: 'Asia', costIndex: '₹₹', popularity: 'High', rating: 4.7, tags: ['Beaches', 'Relaxation'], image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=600&auto=format&fit=crop' },
    { id: 4, name: 'Rome', country: 'Italy', region: 'Europe', costIndex: '₹₹₹', popularity: 'Very High', rating: 4.9, tags: ['History', 'Food'], image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=600&auto=format&fit=crop' },
  ];

  const filteredCities = citiesList.filter(city => {
    const matchesSearch = city.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          city.country.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRegion = selectedRegion === 'All Regions' || city.region === selectedRegion;
    return matchesSearch && matchesRegion;
  });

  // Dynamic mockup trick: if search yields no results, create a mock card for the searched city
  let displayCities = filteredCities;
  if (filteredCities.length === 0 && searchQuery.trim().length > 1) {
    displayCities = [{
      id: 999,
      name: searchQuery.charAt(0).toUpperCase() + searchQuery.slice(1),
      country: 'Global Destination',
      region: selectedRegion === 'All Regions' ? 'Worldwide' : selectedRegion,
      costIndex: '₹₹',
      popularity: 'Trending',
      rating: 4.5,
      tags: ['Exploration', 'New'],
      image: `https://picsum.photos/seed/${encodeURIComponent(searchQuery)}/600/400`
    }];
  }

  return (
    <div className="container animate-fade-in page-wrapper">
      <div className="main-content">
        <div className="search-header text-center mb-10 mt-4">
          <h1 className="text-4xl mb-4">Find Your Next Destination</h1>
          <p className="text-muted text-lg max-w-2xl mx-auto mb-8">
            Discover beautiful cities around the world to add to your next itinerary.
          </p>
          
          <div className="search-bar-container flex gap-2 max-w-2xl mx-auto">
            <Input 
              id="city-search" 
              placeholder="Search cities, countries, or regions..." 
              icon={Search}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 m-0"
            />
            <Button variant="primary" className="search-btn">Search</Button>
            <Button variant="outline" className="filter-btn"><Filter size={20} /></Button>
          </div>
        </div>

        <div className="section-header flex justify-between items-center mb-6">
          <h2 className="text-2xl">Popular Destinations</h2>
          <div className="flex gap-2">
            <select 
              className="border border-gray-200 rounded p-2 text-sm bg-white"
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
            >
              <option>All Regions</option>
              <option>Asia</option>
              <option>Europe</option>
              <option>North America</option>
            </select>
          </div>
        </div>

        <div className="cities-grid">
          {displayCities.length === 0 ? (
            <div className="col-span-full text-center py-8 text-muted">No cities found matching your search.</div>
          ) : (
            displayCities.map((city) => (
            <Card key={city.id} hover padding="none" className="city-card">
              <div className="city-img-wrapper">
                <img src={city.image} alt={city.name} />
                <div className="city-rating">
                  <Star size={14} className="text-accent-primary fill-current" />
                  <span>{city.rating}</span>
                </div>
              </div>
              <div className="p-4">
                <h3 className="text-xl mb-1 flex items-center gap-1">
                  <MapPin size={18} className="text-primary" />
                  {city.name}, {city.country}
                </h3>
                <div className="flex justify-between items-center mt-2 text-sm text-muted">
                  <span className="font-medium text-green-600">{city.costIndex} Cost</span>
                  <span>{city.popularity} Demand</span>
                </div>
                <div className="city-tags flex gap-2 mt-3">
                  {city.tags.map((tag, idx) => (
                    <span key={idx} className="city-tag">{tag}</span>
                  ))}
                </div>
                <Button fullWidth variant="outline" className="mt-4">
                  Add to Trip
                </Button>
              </div>
            </Card>
          )))}
        </div>
      </div>
    </div>
  );
};

export default CitySearch;
