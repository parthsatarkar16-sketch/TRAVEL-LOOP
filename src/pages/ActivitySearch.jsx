import React, { useState } from 'react';
import { Search, MapPin, Clock, Star, Filter } from 'lucide-react';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import './ActivitySearch.css';

const ActivitySearch = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [maxPrice, setMaxPrice] = useState('Any Price');
  const [durationFilter, setDurationFilter] = useState('Any Duration');

  const activitiesList = [
    { id: 1, title: 'Mount Fuji Day Tour', category: 'Tours', location: 'Tokyo, Japan', duration: '10 hours', durationVal: 10, rating: 4.8, reviews: 1240, price: '₹10,000', priceVal: 10000, image: 'https://images.unsplash.com/photo-1490806843957-31f4c9a91c65?q=80&w=600&auto=format&fit=crop' },
    { id: 2, title: 'Louvre Museum Skip-the-Line', category: 'Museums', location: 'Paris, France', duration: '3 hours', durationVal: 3, rating: 4.7, reviews: 3420, price: '₹3,500', priceVal: 3500, image: 'https://images.unsplash.com/photo-1499856871958-5b9627545d1a?q=80&w=600&auto=format&fit=crop' },
    { id: 3, title: 'Ubud Monkey Forest Tour', category: 'Nature', location: 'Bali, Indonesia', duration: '4 hours', durationVal: 4, rating: 4.6, reviews: 890, price: '₹2,500', priceVal: 2500, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?q=80&w=600&auto=format&fit=crop' },
    { id: 4, title: 'Colosseum Underground Tour', category: 'Tours', location: 'Rome, Italy', duration: '3.5 hours', durationVal: 3.5, rating: 4.9, reviews: 2150, price: '₹7,000', priceVal: 7000, image: 'https://images.unsplash.com/photo-1552832230-c0197dd311b5?q=80&w=600&auto=format&fit=crop' },
    { id: 5, title: 'Sushi Making Class', category: 'Food & Drink', location: 'Tokyo, Japan', duration: '2.5 hours', durationVal: 2.5, rating: 4.8, reviews: 340, price: '₹5,500', priceVal: 5500, image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?q=80&w=600&auto=format&fit=crop' },
    { id: 6, title: 'Wine Tasting in Tuscany', category: 'Food & Drink', location: 'Florence, Italy', duration: '4 hours', durationVal: 4, rating: 4.9, reviews: 890, price: '₹8,500', priceVal: 8500, image: 'https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?q=80&w=600&auto=format&fit=crop' },
  ];

  const filteredActivities = activitiesList.filter(activity => {
    const matchesSearch = activity.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          activity.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = activeCategory === 'All' || activity.category === activeCategory;
    
    let matchesPrice = true;
    if (maxPrice === 'Under ₹4,000') matchesPrice = activity.priceVal < 4000;
    else if (maxPrice === '₹4,000 - ₹8,000') matchesPrice = activity.priceVal >= 4000 && activity.priceVal <= 8000;
    else if (maxPrice === 'Over ₹8,000') matchesPrice = activity.priceVal > 8000;

    let matchesDuration = true;
    if (durationFilter === '0-2 Hours') matchesDuration = activity.durationVal <= 2;
    else if (durationFilter === 'Half Day (2-4 hrs)') matchesDuration = activity.durationVal > 2 && activity.durationVal <= 4;
    else if (durationFilter === 'Full Day (4+ hrs)') matchesDuration = activity.durationVal > 4;

    return matchesSearch && matchesCategory && matchesPrice && matchesDuration;
  });

  // Dynamic mockup trick: if search yields no results, create a mock card for the searched activity
  let displayActivities = filteredActivities;
  if (filteredActivities.length === 0 && searchQuery.trim().length > 1) {
    displayActivities = [{
      id: 999,
      title: `${searchQuery.charAt(0).toUpperCase() + searchQuery.slice(1)} Experience`,
      category: activeCategory !== 'All' ? activeCategory : 'Tours',
      location: 'Global Destination',
      duration: 'Flexible',
      durationVal: 3,
      rating: 4.8,
      reviews: 42,
      price: '₹4,000',
      priceVal: 4000,
      image: `https://picsum.photos/seed/${encodeURIComponent(searchQuery)}/600/400`
    }];
  }

  return (
    <div className="container animate-fade-in page-wrapper">
      <div className="main-content">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1>Discover Experiences</h1>
            <p className="text-muted">Find the best activities for your trip.</p>
          </div>
          
          <div className="search-bar-container flex gap-2 w-full md:w-auto">
            <Input 
              id="activity-search" 
              placeholder="Search activities..." 
              icon={Search}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 m-0"
              fullWidth={false}
            />
            <Button variant="outline"><Filter size={18} /> Filters</Button>
          </div>
        </div>

        <div className="category-filters flex gap-4 overflow-x-auto pb-4 mb-2">
          {['All', 'Tours', 'Museums', 'Food & Drink', 'Nature', 'Adventure'].map(cat => (
            <Button 
              key={cat}
              variant={activeCategory === cat ? 'primary' : 'outline'} 
              size="sm"
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </Button>
          ))}
        </div>

        <div className="flex gap-4 mb-6">
          <select 
            className="border border-gray-200 rounded p-2 text-sm bg-white"
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          >
            <option>Any Price</option>
            <option>Under ₹4,000</option>
            <option>₹4,000 - ₹8,000</option>
            <option>Over ₹8,000</option>
          </select>
          <select 
            className="border border-gray-200 rounded p-2 text-sm bg-white"
            value={durationFilter}
            onChange={(e) => setDurationFilter(e.target.value)}
          >
            <option>Any Duration</option>
            <option>0-2 Hours</option>
            <option>Half Day (2-4 hrs)</option>
            <option>Full Day (4+ hrs)</option>
          </select>
        </div>

        <div className="activities-grid">
          {displayActivities.length === 0 ? (
            <div className="col-span-full text-center py-8 text-muted">No activities found matching your filters.</div>
          ) : (
            displayActivities.map((activity) => (
            <Card key={activity.id} hover padding="none" className="activity-card-large">
              <div className="activity-img-wrapper">
                <img src={activity.image} alt={activity.title} />
                <button className="save-btn">♡</button>
              </div>
              <div className="p-4 flex flex-col justify-between flex-1">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg mb-0 leading-tight">{activity.title}</h3>
                    <span className="font-bold text-primary">{activity.price}</span>
                  </div>
                  
                  <div className="text-muted text-sm flex flex-col gap-1 mb-4">
                    <span className="flex items-center gap-1"><MapPin size={14} /> {activity.location}</span>
                    <span className="flex items-center gap-1"><Clock size={14} /> {activity.duration}</span>
                  </div>
                </div>
                
                <div className="flex justify-between items-center mt-auto pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-1 text-sm">
                    <Star size={16} className="text-accent-primary fill-current" />
                    <span className="font-bold">{activity.rating}</span>
                    <span className="text-muted">({activity.reviews})</span>
                  </div>
                  <Button size="sm">Add to Plan</Button>
                </div>
              </div>
            </Card>
          )))}
        </div>
      </div>
    </div>
  );
};

export default ActivitySearch;
