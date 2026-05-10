import React, { useState } from 'react';
import { FileText, Plus, Search, MoreHorizontal, Calendar as CalendarIcon, Trash2 } from 'lucide-react';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import './TripNotes.css';

const TripNotes = () => {
  const [notes, setNotes] = useState([
    { id: 1, title: 'Flight Details & Confirmation', preview: 'Booking ref: AB12CD. Need to arrive at airport 3 hours early...', date: 'Aug 5', category: 'Logistics' },
    { id: 2, title: 'Restaurants to try in Kyoto', preview: '1. Kichi Kichi Omurice (need reservation)\n2. Gion Tsujiri (matcha)', date: 'Aug 2', category: 'Food' },
    { id: 3, title: 'Emergency Contacts', preview: 'Embassy: +81 3-3224-5000\nTravel Insurance: Policy #987654321', date: 'Jul 28', category: 'Important' }
  ]);

  return (
    <div className="container animate-fade-in page-wrapper">
      <div className="main-content max-w-5xl mx-auto w-full flex flex-col md:flex-row gap-6">
        
        <div className="notes-sidebar md:w-1/3 flex flex-col gap-4">
          <div className="flex justify-between items-center mb-2">
            <h2>Trip Notes</h2>
            <Button variant="outline" size="sm"><Plus size={16} className="mr-1 inline" /> New Note</Button>
          </div>
          
          <Input 
            id="search-notes" 
            placeholder="Search notes..." 
            icon={Search} 
          />

          <div className="notes-list flex flex-col gap-3">
            {notes.map(note => (
              <Card key={note.id} hover padding="sm" className="note-card cursor-pointer border-l-4 border-primary">
                <div className="flex justify-between items-start mb-1">
                  <h4 className="text-md mb-0 line-clamp-1">{note.title}</h4>
                  <span className="text-xs text-muted whitespace-nowrap ml-2">{note.date}</span>
                </div>
                <p className="text-sm text-muted line-clamp-2 mb-2">{note.preview}</p>
                <span className="text-xs font-medium bg-gray-100 text-gray-600 px-2 py-1 rounded">
                  {note.category}
                </span>
              </Card>
            ))}
          </div>
        </div>

        <div className="note-editor flex-1">
          <Card padding="lg" className="h-full min-h-[500px] flex flex-col">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-gray-100">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary-light bg-opacity-10 text-primary flex items-center justify-center">
                  <FileText size={20} />
                </div>
                <div>
                  <input 
                    type="text" 
                    defaultValue="Restaurants to try in Kyoto" 
                    className="text-2xl font-bold border-none outline-none bg-transparent w-full font-outfit"
                  />
                  <div className="flex items-center gap-2 text-sm text-muted mt-1">
                    <span className="flex items-center gap-1"><CalendarIcon size={14} /> Last edited Aug 2</span>
                    <span className="bg-gray-100 px-2 py-0.5 rounded text-xs">Food</span>
                  </div>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="text-gray-400 hover:text-red-500 transition p-2 rounded-full hover:bg-red-50" title="Delete Note">
                  <Trash2 size={20} />
                </button>
                <button className="text-muted hover:text-main transition p-2"><MoreHorizontal size={20} /></button>
              </div>
            </div>
            
            <textarea 
              className="note-textarea flex-1 w-full border-none outline-none resize-none text-main leading-relaxed"
              defaultValue={`1. Kichi Kichi Omurice (need reservation 1 month in advance)
2. Gion Tsujiri (famous for matcha desserts)
3. Nishiki Market (street food tour)
4. Katsukura (tonkatsu near Kyoto Station)
5. Omen (udon near Ginkaku-ji)

Note: Most places only accept cash (yen), need to withdraw from 7-Eleven ATM first.`}
            />
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TripNotes;
