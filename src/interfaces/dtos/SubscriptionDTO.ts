import { BillingCycle, PlanType } from './PlanDTO';

export enum SubscriptionStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  CANCELLED = 'cancelled',
  EXPIRED = 'expired',
  TRIAL = 'trial',
  PAST_DUE = 'past_due',
  SUSPENDED = 'suspended'
}

export interface CreateSubscriptionDTO {
  planId: string;
  billingCycle: BillingCycle;
  startTrial?: boolean;
}

export interface UpdateSubscriptionDTO {
  planId?: string;
  billingCycle?: BillingCycle;
  autoRenew?: boolean;
}

export interface SubscriptionResponseDTO {
  id: string;
  userId: string;
  planId: string;
  planName: string;
  planType: PlanType;
  status: SubscriptionStatus;
  billingCycle: BillingCycle;
  currentPeriodStart: Date;
  currentPeriodEnd: Date;
  trialStart?: Date;
  trialEnd?: Date;
  isTrialActive: boolean;
  autoRenew: boolean;
  cancelledAt?: Date;
  cancelReason?: string;
  nextBillingDate?: Date;
  amount: number;
  currency: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface CancelSubscriptionDTO {
  reason?: string;
  cancelAtPeriodEnd?: boolean;
}

export interface SubscriptionUsageDTO {
  subscriptionId: string;
  usageMetrics: {
    users: number;
    projects: number;
    storage: number;
    apiCalls?: number;
  };
  billingPeriod: {
    start: Date;
    end: Date;
  };
}

export interface SubscriptionAnalyticsDTO {
  totalSubscriptions: number;
  activeSubscriptions: number;
  trialSubscriptions: number;
  cancelledSubscriptions: number;
  subscriptionsByPlan: Record<PlanType, number>;
  subscriptionsByStatus: Record<SubscriptionStatus, number>;
  monthlyRecurringRevenue: number;
  annualRecurringRevenue: number;
  averageRevenuePerUser: number;
  churnRate: number;
}