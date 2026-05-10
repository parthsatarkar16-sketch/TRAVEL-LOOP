import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { MapPin, Calendar, User, Heart, Share2, Copy, Link, Mail, MessageCircle } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import './SharedItinerary.css';

const SharedItinerary = () => {
  return (
    <div className="shared-itinerary-page bg-gray-50 min-h-screen pb-12">
      {/* Public Header */}
      <div className="bg-white shadow-sm border-b border-gray-200 py-4 px-6 flex justify-between items-center sticky top-0 z-50">
        <RouterLink to="/" className="text-xl font-bold text-primary font-outfit flex items-center gap-2">
          Traveloop
        </RouterLink>
        <div className="flex gap-2">
          <Button variant="outline" size="sm">Create Your Own</Button>
          <Button size="sm">Sign In</Button>
        </div>
      </div>

      <div className="container max-w-4xl mx-auto mt-8 animate-fade-in">
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm mb-8">
          <div className="h-72 relative">
            <img src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?q=80&w=1200&auto=format&fit=crop" alt="Japan" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8">
              <span className="bg-accent-primary text-white text-xs font-bold px-3 py-1 rounded-full w-max mb-3">Featured Trip</span>
              <h1 className="text-white text-4xl mb-2">14 Days in Magical Japan</h1>
              <div className="text-white flex items-center gap-6 opacity-90">
                <span className="flex items-center gap-2"><MapPin size={18} /> Tokyo, Kyoto, Osaka</span>
                <span className="flex items-center gap-2"><Calendar size={18} /> Summer Itinerary</span>
              </div>
            </div>
          </div>
          
          <div className="p-6 flex justify-between items-center border-b border-gray-100">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-primary-light text-white flex items-center justify-center">
                <User size={24} />
              </div>
              <div>
                <p className="font-medium mb-0">Curated by Alex Johnson</p>
                <p className="text-sm text-muted">Travel Enthusiast • 12 Public Trips</p>
              </div>
            </div>
            
            <div className="flex gap-3">
              <Button variant="ghost" className="text-muted hover:text-red-500 hover:bg-red-50"><Heart size={18} /> 245</Button>
              <div className="flex gap-1 border-l border-gray-200 pl-3">
                <Button variant="ghost" className="text-blue-600 px-2 hover:bg-blue-50"><Link size={18} /></Button>
                <Button variant="ghost" className="text-blue-400 px-2 hover:bg-blue-50"><MessageCircle size={18} /></Button>
                <Button variant="ghost" className="text-pink-600 px-2 hover:bg-pink-50"><Mail size={18} /></Button>
              </div>
              <Button variant="primary" className="ml-2"><Copy size={18} /> Copy to My Trips</Button>
            </div>
          </div>
          
          <div className="p-8">
            <h3 className="mb-4">About this trip</h3>
            <p className="text-muted leading-relaxed mb-8">
              A comprehensive 2-week journey through Japan's golden route. This itinerary balances 
              the ultra-modern bustling streets of Tokyo with the serene, historical temples of Kyoto 
              and the incredible food culture of Osaka. Perfect for first-time visitors who want to 
              experience the best of what Japan has to offer without feeling rushed.
            </p>
            
            <h3 className="mb-6">Itinerary Preview</h3>
            
            <div className="space-y-6">
              <div className="border-l-2 border-gray-200 pl-6 relative">
                <div className="absolute w-4 h-4 rounded-full bg-gray-300 -left-[9px] top-1"></div>
                <h4 className="text-lg text-primary mb-2">Day 1: Arrival & Neon Lights</h4>
                <p className="text-sm text-muted mb-3">Land at Narita Airport, check-in to your Shinjuku hotel, and explore the neon-lit streets of Kabukicho.</p>
                <div className="flex gap-2">
                  <span className="bg-gray-100 text-xs px-2 py-1 rounded">Narita Airport</span>
                  <span className="bg-gray-100 text-xs px-2 py-1 rounded">Shinjuku</span>
                </div>
              </div>
              
              <div className="border-l-2 border-gray-200 pl-6 relative">
                <div className="absolute w-4 h-4 rounded-full bg-gray-300 -left-[9px] top-1"></div>
                <h4 className="text-lg text-primary mb-2">Day 2: Tradition meets Modernity</h4>
                <p className="text-sm text-muted mb-3">Visit the serene Meiji Shrine in the morning, followed by the bustling Harajuku streets and Shibuya Crossing.</p>
                <div className="flex gap-2">
                  <span className="bg-gray-100 text-xs px-2 py-1 rounded">Meiji Shrine</span>
                  <span className="bg-gray-100 text-xs px-2 py-1 rounded">Harajuku</span>
                  <span className="bg-gray-100 text-xs px-2 py-1 rounded">Shibuya</span>
                </div>
              </div>
              
              <div className="pl-6 relative">
                <div className="absolute w-4 h-4 rounded-full bg-gray-300 -left-[9px] top-1"></div>
                <h4 className="text-lg text-primary mb-2">Day 3-14</h4>
                <p className="text-sm text-muted italic">Copy this trip to view the full 14-day detailed itinerary, including transit routes, exact timings, and budget breakdown.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SharedItinerary;
