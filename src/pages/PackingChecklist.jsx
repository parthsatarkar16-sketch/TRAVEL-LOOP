import React, { useState } from 'react';
import { CheckSquare, Square, Plus, Trash2, RefreshCw } from 'lucide-react';
import Card from '../components/Card';
import Input from '../components/Input';
import Button from '../components/Button';
import './PackingChecklist.css';

const PackingChecklist = () => {
  const [categories, setCategories] = useState([
    {
      id: 1,
      name: 'Clothing',
      items: [
        { id: 101, text: 'T-shirts (7)', checked: true },
        { id: 102, text: 'Jeans / Pants (3)', checked: false },
        { id: 103, text: 'Light Jacket', checked: false },
        { id: 104, text: 'Walking Shoes', checked: true }
      ]
    },
    {
      id: 2,
      name: 'Electronics',
      items: [
        { id: 201, text: 'Universal Adapter', checked: true },
        { id: 202, text: 'Power Bank', checked: false },
        { id: 203, text: 'Camera & Charger', checked: false }
      ]
    },
    {
      id: 3,
      name: 'Documents',
      items: [
        { id: 301, text: 'Passport', checked: false },
        { id: 302, text: 'Visa / JR Pass', checked: false },
        { id: 303, text: 'Travel Insurance', checked: true }
      ]
    }
  ]);

  const [newItemText, setNewItemText] = useState('');

  const toggleItem = (catId, itemId) => {
    setCategories(categories.map(cat => {
      if (cat.id === catId) {
        return {
          ...cat,
          items: cat.items.map(item => 
            item.id === itemId ? { ...item, checked: !item.checked } : item
          )
        };
      }
      return cat;
    }));
  };

  const totalItems = categories.reduce((sum, cat) => sum + cat.items.length, 0);
  const packedItems = categories.reduce((sum, cat) => sum + cat.items.filter(i => i.checked).length, 0);
  const progress = totalItems === 0 ? 0 : Math.round((packedItems / totalItems) * 100);

  return (
    <div className="container animate-fade-in page-wrapper">
      <div className="main-content max-w-4xl mx-auto w-full">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1>Packing Checklist</h1>
            <p className="text-muted">Summer in Japan • Aug 10 - Aug 24</p>
          </div>
          <Button variant="outline"><RefreshCw size={18} className="mr-2 inline" /> Reset Checklist</Button>
        </div>

        <Card padding="md" className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <h3 className="mb-0">Packing Progress</h3>
            <span className="font-bold text-primary">{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div className="bg-secondary h-3 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
          </div>
          <p className="text-sm text-muted mt-2">{packedItems} of {totalItems} items packed</p>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {categories.map((cat) => (
            <Card key={cat.id} padding="md" className="checklist-category-card">
              <div className="flex justify-between items-center mb-4 border-b border-gray-100 pb-2">
                <h3 className="text-lg text-primary">{cat.name}</h3>
                <span className="text-sm text-muted">
                  {cat.items.filter(i => i.checked).length}/{cat.items.length}
                </span>
              </div>
              
              <ul className="space-y-3 mb-4">
                {cat.items.map(item => (
                  <li key={item.id} className="flex items-center gap-3">
                    <button 
                      className="text-primary-light hover:text-primary transition"
                      onClick={() => toggleItem(cat.id, item.id)}
                    >
                      {item.checked ? <CheckSquare size={20} /> : <Square size={20} />}
                    </button>
                    <span className={`flex-1 ${item.checked ? 'line-through text-muted' : ''}`}>
                      {item.text}
                    </span>
                    <button className="text-gray-300 hover:text-red-500 transition">
                      <Trash2 size={16} />
                    </button>
                  </li>
                ))}
              </ul>
              
              <div className="flex gap-2 mt-auto pt-2">
                <Input 
                  id={`add-item-${cat.id}`}
                  placeholder="Add item..." 
                  className="flex-1 m-0"
                  fullWidth={false}
                />
                <Button variant="outline" size="sm"><Plus size={18} /></Button>
              </div>
            </Card>
          ))}
          
          <button className="add-category-btn border-2 border-dashed border-gray-300 rounded-xl flex flex-col items-center justify-center p-8 text-muted hover:border-primary hover:text-primary transition min-h-[250px]">
            <Plus size={32} className="mb-2" />
            <span className="font-medium">Add New Category</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PackingChecklist;
