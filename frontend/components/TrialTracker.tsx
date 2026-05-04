import React from 'react';
import { Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { FreeTrial } from '../types';
import { Card, Badge, Button, ProgressBar } from './ui';

interface Props {
  trials: FreeTrial[];
  onCancelClick: (trial: FreeTrial) => void;
}

export const TrialTracker: React.FC<Props> = ({ trials, onCancelClick }) => {
  const activeTrials = trials.filter(t => t.status === 'trial_active');
  const pastTrials = trials.filter(t => t.status !== 'trial_active');

  const getRiskColor = (days: number) => {
    if (days <= 2) return 'text-rose-400';
    if (days <= 7) return 'text-amber-400';
    return 'text-emerald-400';
  };

  const getRiskBg = (days: number) => {
    if (days <= 2) return 'bg-rose-500';
    if (days <= 7) return 'bg-amber-500';
    return 'bg-emerald-500';
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div>
        <h1 className="text-2xl font-bold text-white">Free Trial Watchdog</h1>
        <p className="text-slate-400 text-sm mt-1">Never get charged for a forgotten trial again.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {activeTrials.map(trial => {
          const totalDays = Math.ceil((new Date(trial.trialEndDate).getTime() - new Date(trial.trialStartDate).getTime()) / (1000 * 3600 * 24));
          const progress = ((totalDays - trial.daysRemaining) / totalDays) * 100;
          
          return (
            <Card key={trial.id} className={`border-l-4 ${trial.daysRemaining <= 2 ? 'border-l-rose-500' : trial.daysRemaining <= 7 ? 'border-l-amber-500' : 'border-l-emerald-500'}`}>
              <div className="p-6">
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center text-xl font-bold text-slate-300 shadow-inner">
                      {trial.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-xl">{trial.name}</h3>
                      <p className="text-sm text-slate-400">Converts to ${trial.convertsToAmount.toFixed(2)}/{trial.billingCycle === 'monthly' ? 'mo' : 'yr'}</p>
                    </div>
                  </div>
                  <div className={`flex flex-col items-end ${getRiskColor(trial.daysRemaining)}`}>
                    <span className="text-3xl font-black leading-none">{trial.daysRemaining}</span>
                    <span className="text-xs font-medium uppercase tracking-wider mt-1">Days Left</span>
                  </div>
                </div>

                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Started: {new Date(trial.trialStartDate).toLocaleDateString()}</span>
                    <span>Ends: {new Date(trial.trialEndDate).toLocaleDateString()}</span>
                  </div>
                  <ProgressBar progress={progress} colorClass={getRiskBg(trial.daysRemaining)} />
                </div>

                <div className="flex items-center justify-between p-4 bg-slate-950 rounded-lg border border-slate-800 mb-6">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-slate-400" />
                    <div>
                      <p className="text-sm font-medium text-slate-200">Reminder Set</p>
                      <p className="text-xs text-slate-500">1 day before end date</p>
                    </div>
                  </div>
                  <Button variant="ghost" className="text-xs h-8 px-2">Edit</Button>
                </div>

                <div className="flex gap-3">
                  <Button variant="secondary" className="flex-1 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 hover:border-rose-500/20" onClick={() => onCancelClick(trial)}>
                    Cancel Trial Now
                  </Button>
                  <Button variant="secondary" className="flex-1">
                    Keep & Pay
                  </Button>
                </div>
              </div>
            </Card>
          );
        })}

        {activeTrials.length === 0 && (
          <Card className="col-span-full p-12 flex flex-col items-center justify-center text-center border-dashed">
            <CheckCircle2 className="w-16 h-16 text-emerald-500/50 mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No Active Trials</h3>
            <p className="text-slate-400 max-w-md">You don't have any free trials running right now. We'll keep watching your accounts for new ones.</p>
          </Card>
        )}
      </div>
    </div>
  );
};
