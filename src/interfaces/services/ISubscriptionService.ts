import {
  CreateSubscriptionDTO,
  UpdateSubscriptionDTO,
  SubscriptionResponseDTO,
  SubscriptionStatus,
  CancelSubscriptionDTO,
  SubscriptionUsageDTO,
  SubscriptionAnalyticsDTO
} from '@/interfaces/dtos/SubscriptionDTO';

export interface ISubscriptionService {
  createSubscription(userId: string, subscriptionData: CreateSubscriptionDTO): Promise<SubscriptionResponseDTO>;
  getSubscriptionById(id: string): Promise<SubscriptionResponseDTO>;
  getUserSubscription(userId: string): Promise<SubscriptionResponseDTO>;
  getAllSubscriptions(page: number, limit: number): Promise<{
    subscriptions: SubscriptionResponseDTO[];
    total: number;
    totalPages: number;
  }>;
  updateSubscription(id: string, updateData: UpdateSubscriptionDTO): Promise<SubscriptionResponseDTO>;
  cancelSubscription(id: string, cancelData: CancelSubscriptionDTO): Promise<SubscriptionResponseDTO>;
  renewSubscription(id: string): Promise<SubscriptionResponseDTO>;
  upgradeSubscription(id: string, newPlanId: string): Promise<SubscriptionResponseDTO>;
  downgradeSubscription(id: string, newPlanId: string): Promise<SubscriptionResponseDTO>;
  pauseSubscription(id: string): Promise<SubscriptionResponseDTO>;
  resumeSubscription(id: string): Promise<SubscriptionResponseDTO>;
  getSubscriptionsByStatus(status: SubscriptionStatus): Promise<SubscriptionResponseDTO[]>;
  getExpiringSubscriptions(days: number): Promise<SubscriptionResponseDTO[]>;
  processTrialExpirations(): Promise<number>;
  processSubscriptionRenewals(): Promise<number>;
  getSubscriptionUsage(subscriptionId: string): Promise<SubscriptionUsageDTO>;
  getAnalytics(): Promise<SubscriptionAnalyticsDTO>;
}