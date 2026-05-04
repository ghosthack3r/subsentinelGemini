import React, { useState } from 'react';
import { Search, Filter, MoreVertical, ShieldAlert } from 'lucide-react';
import { Subscription } from '../types';
import { Card, Badge, Button } from './ui';

interface Props {
  subscriptions: Subscription[];
  onCancelClick: (sub: Subscription) => void;
}

export const SubscriptionManager: React.FC<Props> = ({ subscriptions, onCancelClick }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'canceled'>('all');

  const filteredSubs = subscriptions.filter(sub => {
    const matchesSearch = sub.name.toLowerCase().includes(searchTerm.toLowerCase()) || sub.category.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || sub.status === filterStatus;
    return matchesSearch && matchesStatus && !sub.isTrial; // Hide trials from main list, they have their own tab
  });

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Subscriptions</h1>
          <p className="text-slate-400 text-sm mt-1">Manage your recurring payments.</p>
        </div>
        <Button variant="primary">Add Manual Entry</Button>
      </div>

      <Card className="p-4 flex flex-col sm:flex-row gap-4 items-center justify-between bg-slate-900/50">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input 
            type="text" 
            placeholder="Search subscriptions..." 
            className="w-full bg-slate-950 border border-slate-800 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-slate-400" />
          <select 
            className="bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-brand-500"
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
          >
            <option value="all">All Statuses</option>
            <option value="active">Active</option>
            <option value="canceled">Canceled</option>
          </select>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredSubs.map(sub => (
          <Card key={sub.id} className={`flex flex-col transition-all hover:border-slate-700 ${sub.status === 'canceled' ? 'opacity-60 grayscale-[0.5]' : ''}`}>
            <div className="p-5 flex-1">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center text-lg font-bold text-slate-300 border border-slate-700">
                    {sub.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white text-lg leading-tight">{sub.name}</h3>
                    <p className="text-sm text-slate-400">{sub.category}</p>
                  </div>
                </div>
                <Badge variant={sub.status === 'active' ? 'success' : 'default'}>
                  {sub.status}
                </Badge>
              </div>
              
              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-end">
                  <span className="text-slate-400 text-sm">Cost</span>
                  <div className="text-right">
                    <span className="text-xl font-bold text-white">${sub.amount.toFixed(2)}</span>
                    <span className="text-xs text-slate-500 ml-1 capitalize">/{sub.billingCycle === 'monthly' ? 'mo' : 'yr'}</span>
                  </div>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">Next Bill</span>
                  <span className="text-sm text-slate-200">{new Date(sub.nextBillingDate).toLocaleDateString()}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-sm">Payment</span>
                  <span className="text-sm text-slate-200 flex items-center gap-1">
                    {sub.paymentSource}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="p-4 border-t border-slate-800 bg-slate-900/50 flex justify-between items-center mt-auto">
              {sub.status === 'active' ? (
                <Button variant="secondary" className="w-full text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 hover:border-rose-500/20" onClick={() => onCancelClick(sub)}>
                  Cancel Subscription
                </Button>
              ) : (
                <p className="text-sm text-slate-500 text-center w-full">Canceled</p>
              )}
            </div>
          </Card>
        ))}
        
        {filteredSubs.length === 0 && (
          <div className="col-span-full py-12 text-center text-slate-500">
            <ShieldAlert className="w-12 h-12 mx-auto mb-3 opacity-20" />
            <p>No subscriptions found matching your criteria.</p>
          </div>
        )}
      </div>
    </div>
  );
};
