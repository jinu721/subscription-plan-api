import {
  CreateSubscriptionDTO,
  UpdateSubscriptionDTO,
  SubscriptionResponseDTO,
  SubscriptionStatus,
  CancelSubscriptionDTO,
  SubscriptionAnalyticsDTO
} from '@/interfaces/dtos/SubscriptionDTO';
import { BillingCycle } from '@/interfaces/dtos/PlanDTO';

export interface ISubscriptionRepository {
  create(userId: string, subscriptionData: CreateSubscriptionDTO): Promise<SubscriptionResponseDTO>;
  findById(id: string): Promise<SubscriptionResponseDTO | null>;
  findByUserId(userId: string): Promise<SubscriptionResponseDTO | null>;
  findAll(page: number, limit: number): Promise<{
    subscriptions: SubscriptionResponseDTO[];
    total: number;
    totalPages: number;
  }>;
  update(id: string, updateData: UpdateSubscriptionDTO): Promise<SubscriptionResponseDTO | null>;
  cancel(id: string, cancelData: CancelSubscriptionDTO): Promise<SubscriptionResponseDTO | null>;
  updateStatus(id: string, status: SubscriptionStatus): Promise<SubscriptionResponseDTO | null>;
  findByStatus(status: SubscriptionStatus): Promise<SubscriptionResponseDTO[]>;
  findExpiring(days: number): Promise<SubscriptionResponseDTO[]>;
  findByPlanId(planId: string): Promise<SubscriptionResponseDTO[]>;
  renewSubscription(id: string): Promise<SubscriptionResponseDTO | null>;
  getAnalytics(): Promise<SubscriptionAnalyticsDTO>;
}