import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';
import { DollarSign, Calendar, AlertCircle, TrendingDown, ShieldCheck, Sparkles } from 'lucide-react';
import { Subscription, FreeTrial, AIDetectedItem } from '../types';
import { Card, CardContent, CardHeader, CardTitle, Badge, Button } from './ui';

interface Props {
  subscriptions: Subscription[];
  trials: FreeTrial[];
  reviewItems: AIDetectedItem[];
  onNavigate: (view: string) => void;
  onScan: () => void;
  isScanning: boolean;
}

export const Dashboard: React.FC<Props> = ({ subscriptions, trials, reviewItems, onNavigate, onScan, isScanning }) => {
  const activeSubs = subscriptions.filter(s => s.status === 'active');
  const monthlySpend = activeSubs.reduce((acc, sub) => {
    return acc + (sub.billingCycle === 'monthly' ? sub.amount : sub.amount / 12);
  }, 0);
  const annualSpend = monthlySpend * 12;

  const activeTrials = trials.filter(t => t.status === 'trial_active');
  const pendingReviews = reviewItems.filter(i => i.status === 'needs_review');

  // Prepare chart data
  const categoryData = activeSubs.reduce((acc: any[], sub) => {
    const existing = acc.find(item => item.name === sub.category);
    const amount = sub.billingCycle === 'monthly' ? sub.amount : sub.amount / 12;
    if (existing) {
      existing.value += amount;
    } else {
      acc.push({ name: sub.category, value: amount });
    }
    return acc;
  }, []).sort((a, b) => b.value - a.value);

  const COLORS = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ec4899', '#64748b'];

  const upcomingRenewals = [...activeSubs]
    .sort((a, b) => new Date(a.nextBillingDate).getTime() - new Date(b.nextBillingDate).getTime())
    .slice(0, 4);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Overview</h1>
          <p className="text-slate-400 text-sm mt-1">Your financial defense system is active.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            onClick={onScan} 
            disabled={isScanning}
            className="gap-2 bg-brand-600 hover:bg-brand-500 shadow-lg shadow-brand-500/20 border-brand-400/20"
          >
            <Sparkles className={`w-4 h-4 ${isScanning ? 'animate-spin' : ''}`} />
            {isScanning ? 'AI Scanning...' : 'Scan for Subscriptions'}
          </Button>
          {pendingReviews.length > 0 && (
            <button 
              onClick={() => onNavigate('review')}
              className="flex items-center gap-2 bg-blue-500/10 text-blue-400 px-4 py-2 rounded-lg border border-blue-500/20 hover:bg-blue-500/20 transition-colors"
            >
              <ShieldCheck className="w-4 h-4" />
              <span>{pendingReviews.length} items need review</span>
            </button>
          )}
        </div>
      </div>

      {/* Top Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-brand-500/10 rounded-lg text-brand-500">
              <DollarSign className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-400">Monthly Spend</p>
              <h3 className="text-2xl font-bold text-white">${monthlySpend.toFixed(2)}</h3>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-slate-800 rounded-lg text-slate-300">
              <TrendingDown className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-400">Projected Annual</p>
              <h3 className="text-2xl font-bold text-white">${annualSpend.toFixed(2)}</h3>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:border-slate-600 transition-colors" onClick={() => onNavigate('trials')}>
          <CardContent className="p-5 flex items-center gap-4">
            <div className={`p-3 rounded-lg ${activeTrials.length > 0 ? 'bg-amber-500/10 text-amber-500' : 'bg-emerald-500/10 text-emerald-500'}`}>
              <AlertCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-400">Active Trials</p>
              <div className="flex items-baseline gap-2">
                <h3 className="text-2xl font-bold text-white">{activeTrials.length}</h3>
                {activeTrials.length > 0 && <span className="text-xs text-amber-400">Action needed</span>}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:border-slate-600 transition-colors" onClick={() => onNavigate('subscriptions')}>
          <CardContent className="p-5 flex items-center gap-4">
            <div className="p-3 bg-purple-500/10 rounded-lg text-purple-400">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-400">Active Subs</p>
              <h3 className="text-2xl font-bold text-white">{activeSubs.length}</h3>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Spend by Category (Monthly)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={110}
                    paddingAngle={5}
                    dataKey="value"
                    stroke="none"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    formatter={(value: number) => `$${value.toFixed(2)}`}
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc', borderRadius: '0.5rem' }}
                    itemStyle={{ color: '#f8fafc' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              {categoryData.map((entry, index) => (
                <div key={entry.name} className="flex items-center gap-2 text-sm text-slate-300">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                  {entry.name} ({Math.round((entry.value / monthlySpend) * 100)}%)
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Renewals */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Upcoming Renewals</CardTitle>
            <button onClick={() => onNavigate('subscriptions')} className="text-sm text-brand-400 hover:text-brand-300">View All</button>
          </CardHeader>
          <CardContent className="p-0">
            <div className="divide-y divide-slate-800">
              {upcomingRenewals.map(sub => {
                const daysUntil = Math.ceil((new Date(sub.nextBillingDate).getTime() - new Date().getTime()) / (1000 * 3600 * 24));
                return (
                  <div key={sub.id} className="p-4 flex items-center justify-between hover:bg-slate-800/50 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center text-slate-400 font-bold">
                        {sub.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-slate-200">{sub.name}</p>
                        <p className="text-xs text-slate-500">
                          {daysUntil === 0 ? 'Today' : `In ${daysUntil} days`} • {sub.paymentSource}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-white">${sub.amount.toFixed(2)}</p>
                      <p className="text-xs text-slate-500 capitalize">{sub.billingCycle}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
