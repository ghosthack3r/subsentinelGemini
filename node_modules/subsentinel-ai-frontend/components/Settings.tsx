import React from 'react';
import { Mail, CreditCard, Shield, Download, Trash2, Lock, CheckCircle2 } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, Button, Badge } from './ui';

export const Settings: React.FC = () => {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings & Connections</h1>
        <p className="text-slate-400 text-sm mt-1">Manage your connected accounts and privacy preferences.</p>
      </div>

      <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4 flex items-start gap-4">
        <Shield className="w-6 h-6 text-blue-400 shrink-0 mt-1" />
        <div>
          <h3 className="text-sm font-semibold text-blue-400">Bank-Level Security</h3>
          <p className="text-sm text-slate-300 mt-1">
            SubSentinel uses read-only access to scan for subscriptions. We cannot move your money, and we never sell your data. Your credentials are encrypted and never stored on our servers.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-white">Connected Accounts</h2>
        
        <Card>
          <CardContent className="p-0 divide-y divide-slate-800">
            {/* Connected Email */}
            <div className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-slate-300" />
                </div>
                <div>
                  <h4 className="font-medium text-white flex items-center gap-2">
                    Gmail <Badge variant="success" className="text-[10px] py-0">Connected</Badge>
                  </h4>
                  <p className="text-sm text-slate-400">personal@email.com</p>
                </div>
              </div>
              <Button variant="secondary" className="text-xs">Disconnect</Button>
            </div>

            {/* Connected Payment */}
            <div className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center">
                  <CreditCard className="w-5 h-5 text-slate-300" />
                </div>
                <div>
                  <h4 className="font-medium text-white flex items-center gap-2">
                    PayPal <Badge variant="success" className="text-[10px] py-0">Connected</Badge>
                  </h4>
                  <p className="text-sm text-slate-400">Last synced 2 hours ago</p>
                </div>
              </div>
              <Button variant="secondary" className="text-xs">Disconnect</Button>
            </div>

            {/* Unconnected Option */}
            <div className="p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-slate-900/50">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center border border-dashed border-slate-600">
                  <Lock className="w-5 h-5 text-slate-500" />
                </div>
                <div>
                  <h4 className="font-medium text-slate-300">Apple Card / Apple Pay</h4>
                  <p className="text-sm text-slate-500">Import statements manually (API restricted)</p>
                </div>
              </div>
              <Button variant="primary" className="text-xs">Import CSV</Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-white">Data & Privacy</h2>
        <Card>
          <CardContent className="p-6 space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-800">
              <div>
                <h4 className="font-medium text-white">Export Your Data</h4>
                <p className="text-sm text-slate-400 mt-1">Download a CSV of all your subscriptions and history.</p>
              </div>
              <Button variant="secondary" className="gap-2">
                <Download className="w-4 h-4" /> Export CSV
              </Button>
            </div>
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h4 className="font-medium text-rose-400">Delete Account & Data</h4>
                <p className="text-sm text-slate-400 mt-1">Permanently remove all your data from SubSentinel.</p>
              </div>
              <Button variant="danger" className="gap-2 bg-rose-600/10 text-rose-500 border border-rose-600/20 hover:bg-rose-600 hover:text-white">
                <Trash2 className="w-4 h-4" /> Delete Everything
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
