import React from 'react';
import { Users, Activity, Map, BarChart3, TrendingUp, AlertCircle } from 'lucide-react';
import Card from '../components/Card';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const stats = [
    { title: 'Total Users', value: '12,450', change: '+12%', icon: Users, color: '#005f73' },
    { title: 'Active Trips', value: '3,210', change: '+5%', icon: Map, color: '#0a9396' },
    { title: 'Public Itineraries', value: '845', change: '+18%', icon: Activity, color: '#ee9b00' },
    { title: 'Revenue', value: '$45,200', change: '+22%', icon: BarChart3, color: '#ca6702' }
  ];

  return (
    <div className="container animate-fade-in page-wrapper bg-gray-50">
      <div className="main-content">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1>Admin Dashboard</h1>
            <p className="text-muted">Platform overview and analytics.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <Card key={idx} padding="md" className="flex flex-col">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center text-white" style={{ backgroundColor: stat.color }}>
                    <Icon size={24} />
                  </div>
                  <span className="flex items-center gap-1 text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded">
                    <TrendingUp size={14} /> {stat.change}
                  </span>
                </div>
                <h3 className="text-3xl mb-1">{stat.value}</h3>
                <p className="text-muted text-sm">{stat.title}</p>
              </Card>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card padding="lg" className="lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h3 className="mb-0">Platform Growth</h3>
              <select className="border border-gray-200 rounded p-1 text-sm">
                <option>Last 30 Days</option>
                <option>This Year</option>
              </select>
            </div>
            
            {/* Mock Chart Area */}
            <div className="h-64 border-b border-l border-gray-200 relative flex items-end justify-between px-4 pb-2 pt-8">
              {[40, 65, 45, 80, 55, 90, 75].map((h, i) => (
                <div key={i} className="w-12 bg-primary-light rounded-t-sm" style={{ height: `${h}%` }}></div>
              ))}
            </div>
            <div className="flex justify-between px-4 mt-2 text-xs text-muted">
              <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
            </div>
          </Card>

          <Card padding="lg" className="flex flex-col">
            <h3 className="mb-6">System Alerts</h3>
            <div className="flex flex-col gap-4 flex-1">
              <div className="flex gap-3 p-3 bg-red-50 text-red-700 rounded-md border border-red-100">
                <AlertCircle size={20} className="flex-shrink-0" />
                <div className="text-sm">
                  <span className="font-bold block mb-1">API Rate Limit Warning</span>
                  Google Places API usage is at 92% of daily quota.
                </div>
              </div>
              <div className="flex gap-3 p-3 bg-yellow-50 text-yellow-700 rounded-md border border-yellow-100">
                <AlertCircle size={20} className="flex-shrink-0" />
                <div className="text-sm">
                  <span className="font-bold block mb-1">High Server Load</span>
                  Database latency increased by 150ms in the last hour.
                </div>
              </div>
            </div>
            <button className="text-primary text-sm font-medium mt-4 text-center w-full hover:underline">
              View All Alerts
            </button>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8">
          <Card padding="lg">
            <div className="flex justify-between items-center mb-6">
              <h3 className="mb-0">Recent Users</h3>
              <button className="text-primary text-sm hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 text-sm text-muted">
                    <th className="pb-3 font-medium">Name</th>
                    <th className="pb-3 font-medium">Email</th>
                    <th className="pb-3 font-medium">Status</th>
                    <th className="pb-3 font-medium">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="py-3">Alex Johnson</td>
                    <td className="py-3 text-muted">alex@example.com</td>
                    <td className="py-3"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">Active</span></td>
                    <td className="py-3"><button className="text-blue-500 hover:underline text-sm">Edit</button></td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3">Sarah Smith</td>
                    <td className="py-3 text-muted">sarah@example.com</td>
                    <td className="py-3"><span className="bg-green-100 text-green-700 px-2 py-1 rounded text-xs">Active</span></td>
                    <td className="py-3"><button className="text-blue-500 hover:underline text-sm">Edit</button></td>
                  </tr>
                  <tr>
                    <td className="py-3">Mike Brown</td>
                    <td className="py-3 text-muted">mike@example.com</td>
                    <td className="py-3"><span className="bg-red-100 text-red-700 px-2 py-1 rounded text-xs">Suspended</span></td>
                    <td className="py-3"><button className="text-blue-500 hover:underline text-sm">Edit</button></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>

          <Card padding="lg">
            <div className="flex justify-between items-center mb-6">
              <h3 className="mb-0">Recent Trips Created</h3>
              <button className="text-primary text-sm hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-200 text-sm text-muted">
                    <th className="pb-3 font-medium">Trip Name</th>
                    <th className="pb-3 font-medium">Creator</th>
                    <th className="pb-3 font-medium">Visibility</th>
                    <th className="pb-3 font-medium">Date</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-gray-100">
                    <td className="py-3">Summer in Japan</td>
                    <td className="py-3 text-muted">Alex Johnson</td>
                    <td className="py-3"><span className="bg-blue-100 text-blue-700 px-2 py-1 rounded text-xs">Public</span></td>
                    <td className="py-3 text-sm">Aug 10</td>
                  </tr>
                  <tr className="border-b border-gray-100">
                    <td className="py-3">Weekend in Paris</td>
                    <td className="py-3 text-muted">Sarah Smith</td>
                    <td className="py-3"><span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">Private</span></td>
                    <td className="py-3 text-sm">Oct 5</td>
                  </tr>
                  <tr>
                    <td className="py-3">Bali Retreat</td>
                    <td className="py-3 text-muted">Mike Brown</td>
                    <td className="py-3"><span className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs">Private</span></td>
                    <td className="py-3 text-sm">Jan 10</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
