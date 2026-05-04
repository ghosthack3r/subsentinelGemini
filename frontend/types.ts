export type BillingCycle = 'monthly' | 'annual' | 'weekly';
export type SubStatus = 'active' | 'canceled' | 'paused' | 'trial_active';
export type RiskLevel = 'low' | 'medium' | 'high';
export type AIReviewStatus = 'needs_review' | 'approved' | 'rejected';

export interface Subscription {
  id: string;
  name: string;
  category: string;
  amount: number;
  currency: string;
  billingCycle: BillingCycle;
  nextBillingDate: string;
  paymentSource: string;
  connectedAccount: string;
  status: SubStatus;
  isTrial: boolean;
  trialEndDate?: string;
  cancellationUrl?: string;
  confidenceScore?: number;
  notes?: string;
  tags: string[];
  lastDetectedSource?: string;
}

export interface FreeTrial extends Subscription {
  trialStartDate: string;
  trialEndDate: string;
  daysRemaining: number;
  convertsToAmount: number;
  riskLevel: RiskLevel;
}

export interface AIDetectedItem {
  id: string;
  detectedName: string;
  detectedAmount: number;
  detectedBillingCycle: BillingCycle;
  detectedDate: string;
  sourceType: 'email' | 'bank' | 'paypal' | 'apple_pay';
  sourceAccount: string;
  sourceSnippet: string;
  confidenceScore: number;
  status: AIReviewStatus;
  suggestedAction: 'approve_as_subscription' | 'approve_as_trial';
  isTrial?: boolean;
  trialEndDate?: string;
}

export interface Alert {
  id: string;
  title: string;
  message: string;
  date: string;
  type: 'warning' | 'info' | 'success' | 'danger';
  read: boolean;
}
