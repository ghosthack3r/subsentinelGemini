import React, { useState } from 'react';
import { X, ExternalLink, Copy, CheckCircle2, AlertTriangle, Mail } from 'lucide-react';
import { Subscription } from '../types';
import { Card, Button, Badge } from './ui';

interface Props {
  subscription: Subscription;
  onClose: () => void;
  onConfirmCancel: (id: string) => void;
}

export const CancellationAssistant: React.FC<Props> = ({ subscription, onClose, onConfirmCancel }) => {
  const [copied, setCopied] = useState(false);
  const [step, setStep] = useState<1 | 2>(1);

  const emailTemplate = `Subject: Cancellation Request - ${subscription.name} Account

To Customer Support,

I am writing to formally request the immediate cancellation of my ${subscription.name} subscription associated with this email address (${subscription.connectedAccount}).

Please ensure that no further charges are made to my payment method (${subscription.paymentSource}) and confirm via email once the cancellation has been processed.

Thank you,
[Your Name]`;

  const handleCopy = () => {
    navigator.clipboard.writeText(emailTemplate);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto flex flex-col shadow-2xl border-slate-700">
        <div className="flex items-center justify-between p-6 border-b border-slate-800 sticky top-0 bg-slate-900 z-10">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              Cancel {subscription.name}
              <Badge variant="info">AI Assistant</Badge>
            </h2>
            <p className="text-sm text-slate-400 mt-1">Follow these steps to ensure you aren't charged again.</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          {/* Step 1: Direct Link */}
          <div className={`transition-opacity ${step === 2 ? 'opacity-50' : 'opacity-100'}`}>
            <h3 className="text-lg font-semibold text-slate-200 mb-4 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-brand-600 text-white text-sm">1</span>
              Try the direct cancellation link
            </h3>
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
              <p className="text-sm text-slate-300 mb-4">
                Based on our database, you can usually cancel {subscription.name} directly through their billing portal.
              </p>
              {subscription.cancellationUrl ? (
                <a 
                  href={subscription.cancellationUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg bg-slate-700 text-white hover:bg-slate-600 transition-colors w-full sm:w-auto gap-2"
                >
                  Open Cancellation Page <ExternalLink className="w-4 h-4" />
                </a>
              ) : (
                <div className="flex items-start gap-3 text-amber-400 bg-amber-500/10 p-3 rounded-md border border-amber-500/20">
                  <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                  <p className="text-sm">We couldn't find a direct cancellation link for this service. You may need to log in and navigate to account settings.</p>
                </div>
              )}
            </div>
          </div>

          {/* Step 2: Email Template */}
          <div className={`transition-opacity ${step === 1 ? 'opacity-50' : 'opacity-100'}`}>
            <h3 className="text-lg font-semibold text-slate-200 mb-4 flex items-center gap-2">
              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-brand-600 text-white text-sm">2</span>
              Or, send a cancellation email
            </h3>
            <div className="bg-slate-800/50 border border-slate-700 rounded-lg p-4">
              <p className="text-sm text-slate-300 mb-4">
                If you can't cancel online, use this AI-generated template to email their support team.
              </p>
              <div className="relative">
                <pre className="bg-slate-950 p-4 rounded-md text-sm text-slate-300 whitespace-pre-wrap font-sans border border-slate-800">
                  {emailTemplate}
                </pre>
                <Button 
                  variant="secondary" 
                  className="absolute top-2 right-2 h-8 px-3 text-xs gap-1"
                  onClick={handleCopy}
                >
                  {copied ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                  {copied ? 'Copied!' : 'Copy'}
                </Button>
              </div>
              <div className="mt-4 flex justify-end">
                <a 
                  href={`mailto:support@example.com?subject=Cancellation Request - ${subscription.name}&body=${encodeURIComponent(emailTemplate)}`}
                  className="inline-flex items-center justify-center px-4 py-2 text-sm font-medium rounded-lg bg-slate-700 text-white hover:bg-slate-600 transition-colors gap-2"
                >
                  <Mail className="w-4 h-4" /> Open in Email Client
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="p-6 border-t border-slate-800 bg-slate-900 mt-auto flex flex-col sm:flex-row items-center justify-between gap-4 sticky bottom-0">
          <p className="text-sm text-slate-400">
            Did you successfully cancel this subscription?
          </p>
          <div className="flex gap-3 w-full sm:w-auto">
            <Button variant="ghost" onClick={onClose} className="flex-1 sm:flex-none">Not Yet</Button>
            <Button 
              variant="primary" 
              className="flex-1 sm:flex-none bg-emerald-600 hover:bg-emerald-500 focus:ring-emerald-500"
              onClick={() => {
                onConfirmCancel(subscription.id);
                onClose();
              }}
            >
              Yes, Mark as Canceled
            </Button>
          </div>
        </div>
      </Card>
    </div>
  );
};
