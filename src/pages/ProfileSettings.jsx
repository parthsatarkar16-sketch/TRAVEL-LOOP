import React, { useState } from 'react';
import { User, Settings, Bell, Lock, Globe, Camera, Heart, Trash2, MapPin } from 'lucide-react';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import './ProfileSettings.css';

const ProfileSettings = () => {
  const [activeTab, setActiveTab] = useState('profile');
  const [saveMessage, setSaveMessage] = useState('');
  
  const [profileData, setProfileData] = useState({
    fname: 'PARTH',
    lname: 'SATARKAR',
    email: 'parth@example.com',
    phone: '+91 9876543210',
    bio: 'Avid traveler. Always looking for the next great food spot.',
    currency: 'INR (₹)',
    language: 'English (US)'
  });

  const handleSave = () => {
    setSaveMessage('Saved successfully!');
    setTimeout(() => setSaveMessage(''), 3000);
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setProfileData(prev => ({ ...prev, [id]: value }));
  };

  return (
    <div className="container animate-fade-in page-wrapper">
      <div className="main-content flex flex-col md:flex-row gap-8">
        <div className="settings-sidebar md:w-64 flex-shrink-0">
          <h2 className="mb-6">Settings</h2>
          <div className="flex flex-col gap-2">
            <button 
              className={`settings-tab ${activeTab === 'profile' ? 'active' : ''}`}
              onClick={() => setActiveTab('profile')}
            >
              <User size={18} /> Profile Information
            </button>
            <button 
              className={`settings-tab ${activeTab === 'preferences' ? 'active' : ''}`}
              onClick={() => setActiveTab('preferences')}
            >
              <Settings size={18} /> Travel Preferences
            </button>
            <button 
              className={`settings-tab ${activeTab === 'saved' ? 'active' : ''}`}
              onClick={() => setActiveTab('saved')}
            >
              <Heart size={18} /> Saved Destinations
            </button>
            <button 
              className={`settings-tab ${activeTab === 'notifications' ? 'active' : ''}`}
              onClick={() => setActiveTab('notifications')}
            >
              <Bell size={18} /> Notifications
            </button>
            <button 
              className={`settings-tab ${activeTab === 'security' ? 'active' : ''}`}
              onClick={() => setActiveTab('security')}
            >
              <Lock size={18} /> Security
            </button>
          </div>
        </div>

        <div className="settings-content flex-1">
          {activeTab === 'profile' && (
            <Card padding="lg">
              <div className="flex justify-between items-center mb-6">
                <h3 className="mb-0">Profile Information</h3>
                <div className="flex items-center gap-3">
                  {saveMessage && <span className="text-green-600 font-medium text-sm">{saveMessage}</span>}
                  <Button variant="outline" size="sm" onClick={handleSave}>Save Changes</Button>
                </div>
              </div>
              
              <div className="flex items-center gap-6 mb-8 border-b border-gray-100 pb-8">
                <div className="relative">
                  <div className="w-24 h-24 rounded-full bg-gray-200 flex items-center justify-center text-4xl text-gray-500 overflow-hidden">
                    {profileData.fname[0]}{profileData.lname[0]}
                  </div>
                  <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center border-2 border-white shadow-sm hover:bg-primary-light transition">
                    <Camera size={14} />
                  </button>
                </div>
                <div>
                  <h4 className="text-xl mb-1">{profileData.fname} {profileData.lname}</h4>
                  <p className="text-muted text-sm">Update your photo and personal details here.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input id="fname" label="First Name" value={profileData.fname} onChange={handleChange} />
                <Input id="lname" label="Last Name" value={profileData.lname} onChange={handleChange} />
                <Input id="email" label="Email Address" value={profileData.email} onChange={handleChange} type="email" />
                <Input id="phone" label="Phone Number" value={profileData.phone} onChange={handleChange} type="tel" />
                <div className="col-span-1 md:col-span-2">
                  <Input id="bio" label="Bio" placeholder="A little about yourself..." value={profileData.bio} onChange={handleChange} />
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'preferences' && (
            <Card padding="lg">
              <div className="flex justify-between items-center mb-6">
                <h3 className="mb-0">Travel Preferences</h3>
                <div className="flex items-center gap-3">
                  {saveMessage && <span className="text-green-600 font-medium text-sm">{saveMessage}</span>}
                  <Button variant="outline" size="sm" onClick={handleSave}>Save Changes</Button>
                </div>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Preferred Currency</label>
                  <select id="currency" className="w-full md:w-1/2 p-3 border border-gray-200 rounded-md bg-white" value={profileData.currency} onChange={handleChange}>
                    <option value="USD ($)">USD ($)</option>
                    <option value="EUR (€)">EUR (€)</option>
                    <option value="GBP (£)">GBP (£)</option>
                    <option value="JPY (¥)">JPY (¥)</option>
                    <option value="INR (₹)">INR (₹)</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-sm font-medium mb-2">Language Preference</label>
                  <div className="flex items-center gap-2">
                    <Globe size={18} className="text-muted" />
                    <select id="language" className="w-full md:w-1/2 p-3 border border-gray-200 rounded-md bg-white" value={profileData.language} onChange={handleChange}>
                      <option value="English (US)">English (US)</option>
                      <option value="English (UK)">English (UK)</option>
                      <option value="Spanish">Spanish</option>
                      <option value="French">French</option>
                      <option value="Japanese">Japanese</option>
                    </select>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'saved' && (
            <Card padding="lg">
              <h3 className="mb-4">Saved Destinations</h3>
              <div className="flex flex-col gap-4">
                <div className="flex items-center justify-between p-4 border border-gray-100 rounded-lg">
                  <div className="flex items-center gap-3">
                    <MapPin className="text-primary" size={20} />
                    <div>
                      <h4 className="mb-0">Santorini, Greece</h4>
                      <p className="text-sm text-muted">Added 2 weeks ago</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">Remove</Button>
                </div>
                <div className="flex items-center justify-between p-4 border border-gray-100 rounded-lg">
                  <div className="flex items-center gap-3">
                    <MapPin className="text-primary" size={20} />
                    <div>
                      <h4 className="mb-0">Banff National Park, Canada</h4>
                      <p className="text-sm text-muted">Added 1 month ago</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">Remove</Button>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'security' && (
            <Card padding="lg">
              <h3 className="mb-4">Security Settings</h3>
              <p className="text-muted mb-6">Manage your password and account security.</p>
              
              <div className="border-t border-gray-100 pt-8 mt-8">
                <h4 className="text-red-600 mb-2">Danger Zone</h4>
                <p className="text-sm text-muted mb-4">Once you delete your account, there is no going back. Please be certain.</p>
                <Button variant="outline" className="border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300">
                  <Trash2 size={16} className="mr-2 inline" /> Delete Account
                </Button>
              </div>
            </Card>
          )}

          {activeTab === 'notifications' && (
            <Card padding="lg">
              <h3 className="mb-4 text-capitalize">{activeTab}</h3>
              <p className="text-muted">Settings for {activeTab} will appear here.</p>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileSettings;
