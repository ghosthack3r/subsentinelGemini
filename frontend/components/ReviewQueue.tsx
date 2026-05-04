import React from 'react';
import { Sparkles, Check, X, Mail, CreditCard, ArrowRight } from 'lucide-react';
import { AIDetectedItem } from '../types';
import { Card, Badge, Button, ProgressBar } from './ui';

interface Props {
  items: AIDetectedItem[];
  onApprove: (item: AIDetectedItem) => void;
  onReject: (id: string) => void;
}

export const ReviewQueue: React.FC<Props> = ({ items, onApprove, onReject }) => {
  const pendingItems = items.filter(i => i.status === 'needs_review');

  const getSourceIcon = (type: string) => {
    switch (type) {
      case 'email': return <Mail className="w-4 h-4" />;
      case 'bank':
      case 'paypal':
      case 'apple_pay': return <CreditCard className="w-4 h-4" />;
      default: return <Sparkles className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-white flex items-center gap-2">
          AI Review Queue
          <Badge variant="info" className="ml-2"><Sparkles className="w-3 h-3 mr-1"/> Sentinel AI</Badge>
        </h1>
        <p className="text-slate-400 text-sm mt-1">We found these potential subscriptions in your connected accounts. Please verify.</p>
      </div>

      {pendingItems.length === 0 ? (
        <Card className="p-12 flex flex-col items-center justify-center text-center border-dashed">
          <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mb-4">
            <Sparkles className="w-8 h-8 text-slate-500" />
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Inbox Zero</h3>
          <p className="text-slate-400 max-w-md">Your AI watchdog hasn't detected any new subscriptions or trials recently.</p>
        </Card>
      ) : (
        <div className="space-y-4">
          {pendingItems.map(item => (
            <Card key={item.id} className="overflow-hidden border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.05)]">
              <div className="p-0 flex flex-col md:flex-row">
                {/* Left side: Details */}
                <div className="p-6 flex-1 border-b md:border-b-0 md:border-r border-slate-800">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <Badge variant={item.isTrial ? 'warning' : 'info'}>
                          {item.isTrial ? 'Possible Free Trial' : 'Possible Subscription'}
                        </Badge>
                        <span className="text-xs text-slate-500 flex items-center gap-1">
                          {getSourceIcon(item.sourceType)} Found via {item.sourceType}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-white">{item.detectedName}</h3>
                    </div>
                    <div className="text-right">
                      <span className="text-xl font-bold text-white">${item.detectedAmount.toFixed(2)}</span>
                      <span className="text-xs text-slate-500 ml-1 capitalize">/{item.detectedBillingCycle === 'monthly' ? 'mo' : 'yr'}</span>
                    </div>
                  </div>

                  <div className="bg-slate-950 rounded-lg p-4 border border-slate-800 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-1 h-full bg-blue-500/50"></div>
                    <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider font-semibold">Source Snippet</p>
                    <p className="text-sm text-slate-300 italic font-serif">"{item.sourceSnippet}"</p>
                    <p className="text-xs text-slate-500 mt-2 text-right">Account: {item.sourceAccount}</p>
                  </div>
                </div>

                {/* Right side: Action & Confidence */}
                <div className="p-6 w-full md:w-72 bg-slate-900/50 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-end mb-2">
                      <span className="text-sm font-medium text-slate-300">AI Confidence</span>
                      <span className="text-sm font-bold text-blue-400">{Math.round(item.confidenceScore * 100)}%</span>
                    </div>
                    <ProgressBar progress={item.confidenceScore * 100} colorClass={item.confidenceScore > 0.8 ? 'bg-blue-500' : 'bg-amber-500'} />
                    <p className="text-xs text-slate-500 mt-3">
                      {item.confidenceScore > 0.8 
                        ? "High confidence this is a recurring charge." 
                        : "Unsure. Please review carefully."}
                    </p>
                  </div>

                  <div className="space-y-3 mt-6">
                    <Button 
                      variant="primary" 
                      className="w-full gap-2"
                      onClick={() => onApprove(item)}
                    >
                      <Check className="w-4 h-4" /> Add to Dashboard
                    </Button>
                    <div className="flex gap-2">
                      <Button 
                        variant="secondary" 
                        className="flex-1 text-xs"
                        onClick={() => {}} // Placeholder for edit
                      >
                        Edit Details
                      </Button>
                      <Button 
                        variant="ghost" 
                        className="flex-1 text-xs text-slate-400 hover:text-rose-400 hover:bg-rose-500/10"
                        onClick={() => onReject(item.id)}
                      >
                        <X className="w-4 h-4 mr-1" /> Reject
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};
