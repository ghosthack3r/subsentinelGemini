import React, { useState, useEffect } from 'react';
import { LayoutDashboard, List, Clock, ShieldAlert, Settings as SettingsIcon, Bell, Menu, X, Shield } from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { SubscriptionManager } from './components/SubscriptionManager';
import { TrialTracker } from './components/TrialTracker';
import { ReviewQueue } from './components/ReviewQueue';
import { Settings } from './components/Settings';
import { CancellationAssistant } from './components/CancellationAssistant';
import { mockSubscriptions, mockTrials, mockDetectedItems, mockAlerts } from './mockData';
import { Subscription, FreeTrial, AIDetectedItem } from './types';

type View = 'dashboard' | 'subscriptions' | 'trials' | 'review' | 'settings';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  // State for mock data to allow interactions
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(mockSubscriptions);
  const [trials, setTrials] = useState<FreeTrial[]>(mockTrials);
  const [reviewItems, setReviewItems] = useState<AIDetectedItem[]>(mockDetectedItems);
  const [isScanning, setIsScanning] = useState(false);
  
  // Modal state
  const [cancelingSub, setCancelingSub] = useState<Subscription | FreeTrial | null>(null);

  const handleScan = async () => {
    setIsScanning(true);
    try {
      // Mock raw data to scan
      const rawData = [
        "Your Netflix subscription for $15.49 was renewed on 2026-04-10.",
        "Welcome to Disney+! Your 7-day free trial starts today, April 25, 2026. You will be charged $13.99/mo starting May 2nd.",
        "Adobe Creative Cloud: Payment of $54.99 received.",
        "Amazon: Your order #123-456789-0 for 1x Toaster ($24.99) has shipped.",
        "Thanks for subscribing to ChatGPT Plus ($20.00/mo). Your next billing date is May 25th."
      ].join("\n");

      const prompt = `
        Analyze the following transaction snippets and extract potential subscriptions and free trials.
        For each one, provide:
        1. Service Name
        2. Amount (number)
        3. Billing Cycle (monthly/annual)
        4. Is it a Free Trial? (boolean)
        5. Confidence Score (0.0 to 1.0)
        6. A brief snippet of the source text.
        7. If it's a trial, the trial end date.

        Raw Data:
        ${rawData}

        Return ONLY a JSON array of objects with keys: detectedName, detectedAmount, detectedBillingCycle, isTrial, confidenceScore, sourceSnippet, trialEndDate.
      `;

      const response = await fetch('https://aiplatform.googleapis.com/v1/publishers/google/models/gemini-1.5-flash:generateContent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [{ parts: [{ text: prompt }] }],
          generationConfig: {
            responseMimeType: "application/json",
          }
        }),
      });

      const result = await response.json();
      
      if (!result.candidates || result.candidates.length === 0) {
        throw new Error(result.error?.message || result.message || "AI returned an empty response. Check if your API key/gcloud auth is active.");
      }

      const text = result.candidates[0].content.parts[0].text;
      const detected = JSON.parse(text);

      const newItems: AIDetectedItem[] = detected.map((item: any, index: number) => ({
        id: `detect_new_${Date.now()}_${index}`,
        ...item,
        status: 'needs_review',
        sourceType: 'email',
        sourceAccount: 'user@email.com',
        detectedDate: new Date().toISOString()
      }));

      setReviewItems([...newItems, ...reviewItems]);
      setCurrentView('review');
    } catch (error) {
      console.error("AI Scan failed:", error);
      alert("AI Scan failed. Please ensure you are logged in via gcloud.");
    } finally {
      setIsScanning(false);
    }
  };

  // Handlers for AI Review Queue
  const handleApproveItem = (item: AIDetectedItem) => {
    if (item.isTrial) {
      const newTrial: FreeTrial = {
        id: `trial_new_${Date.now()}`,
        name: item.detectedName,
        category: 'Uncategorized',
        amount: 0,
        currency: 'USD',
        billingCycle: item.detectedBillingCycle,
        nextBillingDate: item.trialEndDate || new Date().toISOString(),
        paymentSource: item.sourceAccount,
        connectedAccount: 'user@email.com',
        status: 'trial_active',
        isTrial: true,
        trialStartDate: item.detectedDate,
        trialEndDate: item.trialEndDate || new Date().toISOString(),
        daysRemaining: 14, // Mock calculation
        convertsToAmount: item.detectedAmount,
        riskLevel: 'medium',
        tags: ['ai-detected'],
      };
      setTrials([...trials, newTrial]);
    } else {
      const newSub: Subscription = {
        id: `sub_new_${Date.now()}`,
        name: item.detectedName,
        category: 'Uncategorized',
        amount: item.detectedAmount,
        currency: 'USD',
        billingCycle: item.detectedBillingCycle,
        nextBillingDate: new Date().toISOString(), // Mock
        paymentSource: item.sourceAccount,
        connectedAccount: 'user@email.com',
        status: 'active',
        isTrial: false,
        tags: ['ai-detected'],
      };
      setSubscriptions([...subscriptions, newSub]);
    }
    
    // Remove from queue
    setReviewItems(reviewItems.filter(i => i.id !== item.id));
  };

  const handleRejectItem = (id: string) => {
    setReviewItems(reviewItems.filter(i => i.id !== id));
  };

  // Handler for Cancellation
  const handleConfirmCancel = (id: string) => {
    // Check if it's a sub or trial and update status
    if (subscriptions.find(s => s.id === id)) {
      setSubscriptions(subscriptions.map(s => s.id === id ? { ...s, status: 'canceled' } : s));
    } else if (trials.find(t => t.id === id)) {
      setTrials(trials.map(t => t.id === id ? { ...t, status: 'canceled' } : t));
    }
  };

  const pendingReviewsCount = reviewItems.filter(i => i.status === 'needs_review').length;

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'subscriptions', label: 'Subscriptions', icon: List },
    { id: 'trials', label: 'Free Trials', icon: Clock },
    { id: 'review', label: 'AI Review', icon: ShieldAlert, badge: pendingReviewsCount },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard 
          subscriptions={subscriptions} 
          trials={trials} 
          reviewItems={reviewItems} 
          onNavigate={setCurrentView} 
          onScan={handleScan}
          isScanning={isScanning}
        />;
      case 'subscriptions':
        return <SubscriptionManager subscriptions={subscriptions} onCancelClick={setCancelingSub} />;
      case 'trials':
        return <TrialTracker trials={trials} onCancelClick={setCancelingSub} />;
      case 'review':
        return <ReviewQueue items={reviewItems} onApprove={handleApproveItem} onReject={handleRejectItem} />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard subscriptions={subscriptions} trials={trials} reviewItems={reviewItems} onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex flex-col md:flex-row font-sans selection:bg-brand-500/30">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-slate-800 bg-slate-900 sticky top-0 z-30">
        <div className="flex items-center gap-2 text-brand-400 font-bold text-xl">
          <Shield className="w-6 h-6" />
          SubSentinel
        </div>
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-300 p-2">
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`
        fixed md:sticky top-0 left-0 h-screen w-64 bg-slate-900 border-r border-slate-800 flex flex-col transition-transform duration-300 z-40
        ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        <div className="p-6 hidden md:flex items-center gap-2 text-brand-400 font-bold text-2xl tracking-tight">
          <Shield className="w-8 h-8" />
          SubSentinel
        </div>

        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentView(item.id as View);
                  setIsMobileMenuOpen(false);
                }}
                className={`
                  w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 group
                  ${isActive 
                    ? 'bg-brand-600/10 text-brand-400 font-medium' 
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'}
                `}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-brand-400' : 'text-slate-500 group-hover:text-slate-300'}`} />
                  {item.label}
                </div>
                {item.badge !== undefined && item.badge > 0 && (
                  <span className="bg-blue-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 px-4 py-3 rounded-xl bg-slate-950 border border-slate-800">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-brand-600 to-purple-600 flex items-center justify-center text-sm font-bold text-white">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">John Doe</p>
              <p className="text-xs text-slate-500 truncate">Pro Plan</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar (Desktop) */}
        <header className="hidden md:flex items-center justify-end px-8 py-4 border-b border-slate-800/50 bg-slate-950/50 backdrop-blur-md sticky top-0 z-20">
          <button className="relative p-2 text-slate-400 hover:text-white transition-colors rounded-full hover:bg-slate-800">
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-slate-950"></span>
          </button>
        </header>

        {/* View Container */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8">
          <div className="max-w-6xl mx-auto">
            {renderView()}
          </div>
        </div>
      </main>

      {/* Modals */}
      {cancelingSub && (
        <CancellationAssistant 
          subscription={cancelingSub} 
          onClose={() => setCancelingSub(null)} 
          onConfirmCancel={handleConfirmCancel}
        />
      )}
      
      {/* Mobile Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}
