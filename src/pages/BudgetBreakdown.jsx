import React, { useState } from 'react';
import { DollarSign, PieChart, Plus, Train, Home, Coffee, Camera } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import './BudgetBreakdown.css';

const BudgetBreakdown = () => {
  const [categories, setCategories] = useState([
    { name: 'Flights & Transport', amount: 96000, icon: Train, color: '#005f73' },
    { name: 'Accommodation', amount: 64000, icon: Home, color: '#0a9396' },
    { name: 'Food & Dining', amount: 68000, icon: Coffee, color: '#ee9b00' },
    { name: 'Activities', amount: 24000, icon: Camera, color: '#ca6702' }
  ]);

  const [showAddForm, setShowAddForm] = useState(false);
  const [expenseAmount, setExpenseAmount] = useState('');
  const [expenseCategory, setExpenseCategory] = useState('Flights & Transport');

  const handleAddExpense = () => {
    if (!expenseAmount || isNaN(expenseAmount)) return;
    setCategories(prev => prev.map(cat => 
      cat.name === expenseCategory 
        ? { ...cat, amount: cat.amount + parseInt(expenseAmount) }
        : cat
    ));
    setExpenseAmount('');
    setShowAddForm(false);
  };

  const totalSpent = categories.reduce((sum, cat) => sum + cat.amount, 0);
  const totalBudget = 240000;
  const percentageUsed = Math.round((totalSpent / totalBudget) * 100);

  return (
    <div className="container animate-fade-in page-wrapper">
      <div className="main-content max-w-4xl mx-auto w-full">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1>Budget & Expenses</h1>
            <p className="text-muted">Summer in Japan • Aug 10 - Aug 24</p>
          </div>
          <Button onClick={() => setShowAddForm(!showAddForm)}><Plus size={18} /> Add Expense</Button>
        </div>

        {showAddForm && (
          <Card padding="md" className="mb-6 bg-gray-50 border border-gray-200">
            <h3 className="text-lg mb-4">Add New Expense</h3>
            <div className="flex flex-col sm:flex-row gap-4 items-end">
              <div className="flex-1 w-full">
                <label className="block text-sm font-medium mb-1">Category</label>
                <select className="w-full p-2 border border-gray-200 rounded" value={expenseCategory} onChange={e => setExpenseCategory(e.target.value)}>
                  {categories.map(cat => <option key={cat.name} value={cat.name}>{cat.name}</option>)}
                </select>
              </div>
              <div className="flex-1 w-full">
                <label className="block text-sm font-medium mb-1">Amount (₹)</label>
                <input type="number" className="w-full p-2 border border-gray-200 rounded" placeholder="e.g. 4000" value={expenseAmount} onChange={e => setExpenseAmount(e.target.value)} />
              </div>
              <Button onClick={handleAddExpense}>Save Expense</Button>
            </div>
          </Card>
        )}

        {totalSpent > totalBudget && (
          <div className="bg-red-50 border-l-4 border-red-500 text-red-700 p-4 mb-8 rounded-r-md flex items-start gap-3">
            <div className="mt-0.5 font-bold">⚠️</div>
            <div>
              <p className="font-bold mb-1">Over Budget Alert</p>
              <p className="text-sm">You have exceeded your total budget by ₹{(totalSpent - totalBudget).toLocaleString('en-IN')}. Consider adjusting your planned activities or food budget.</p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card padding="md" className="col-span-1 md:col-span-2 flex items-center gap-8">
            <div className="w-32 h-32 rounded-full border-8 border-gray-100 flex items-center justify-center relative">
              {/* Simplified static pie chart representation using CSS conic-gradient */}
              <div 
                className="absolute inset-0 rounded-full" 
                style={{
                  background: `conic-gradient(
                    #005f73 0% ${(categories[0].amount/totalSpent)*100}%, 
                    #0a9396 ${(categories[0].amount/totalSpent)*100}% ${((categories[0].amount+categories[1].amount)/totalSpent)*100}%, 
                    #ee9b00 ${((categories[0].amount+categories[1].amount)/totalSpent)*100}% ${((categories[0].amount+categories[1].amount+categories[2].amount)/totalSpent)*100}%, 
                    #ca6702 ${((categories[0].amount+categories[1].amount+categories[2].amount)/totalSpent)*100}% 100%
                  )`,
                  borderRadius: '50%',
                  clipPath: 'circle(40% at 50% 50%)' // Creates a donut chart look
                }}
              ></div>
              <div className="absolute inset-0 m-auto w-24 h-24 bg-white rounded-full flex flex-col items-center justify-center z-10">
                <span className="text-2xl font-bold text-primary">₹{totalSpent >= 1000 ? (totalSpent/1000).toFixed(1) + 'K' : totalSpent}</span>
                <span className="text-xs text-muted">Spent</span>
              </div>
            </div>
            <div className="flex-1">
              <h3 className="mb-2">Total Budget: ₹{totalBudget.toLocaleString('en-IN')}</h3>
              <div className="w-full bg-gray-200 rounded-full h-2.5 mb-2">
                <div className="bg-primary h-2.5 rounded-full" style={{ width: `${percentageUsed}%` }}></div>
              </div>
              <p className="text-sm text-muted mb-4">{percentageUsed}% used • ₹{Math.max(0, totalBudget - totalSpent).toLocaleString('en-IN')} remaining</p>
            </div>
          </Card>

          <Card padding="md" className="col-span-1 flex flex-col justify-center items-center text-center">
            <div className="w-12 h-12 rounded-full bg-accent-primary bg-opacity-10 text-accent-primary flex items-center justify-center mb-3">
              <DollarSign size={24} />
            </div>
            <h4 className="text-muted font-normal mb-1">Daily Average</h4>
            <span className="text-3xl font-bold text-primary">₹{Math.round(totalSpent / 14).toLocaleString('en-IN')}</span>
            <span className="text-sm text-muted mt-1">over 14 days</span>
          </Card>
        </div>

        <h3 className="mb-4 text-xl">Expenses by Category</h3>
        <div className="space-y-4">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <Card key={idx} padding="md" hover className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-white" style={{ backgroundColor: cat.color }}>
                    <Icon size={20} />
                  </div>
                  <div>
                    <h4 className="mb-0 text-lg">{cat.name}</h4>
                    <span className="text-sm text-muted">{Math.round((cat.amount / totalSpent) * 100)}% of total</span>
                  </div>
                </div>
                <div className="text-xl font-bold text-primary">
                  ₹{cat.amount.toLocaleString('en-IN')}
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default BudgetBreakdown;
