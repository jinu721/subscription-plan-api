export enum PlanType {
  FREE = 'free',
  BASIC = 'basic',
  PREMIUM = 'premium',
  ENTERPRISE = 'enterprise'
}

export enum BillingCycle {
  MONTHLY = 'monthly',
  YEARLY = 'yearly'
}

export enum PlanStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  DEPRECATED = 'deprecated'
}

export interface PlanFeature {
  name: string;
  description: string;
  limit?: number;
  unlimited?: boolean;
}

export interface CreatePlanDTO {
  name: string;
  description: string;
  type: PlanType;
  monthlyPrice: number;
  yearlyPrice: number;
  features: PlanFeature[];
  maxUsers?: number;
  maxProjects?: number;
  maxStorage?: number;
  supportLevel: string;
  isPopular?: boolean;
}

export interface UpdatePlanDTO {
  name?: string;
  description?: string;
  monthlyPrice?: number;
  yearlyPrice?: number;
  features?: PlanFeature[];
  maxUsers?: number;
  maxProjects?: number;
  maxStorage?: number;
  supportLevel?: string;
  isPopular?: boolean;
  status?: PlanStatus;
}

export interface PlanResponseDTO {
  id: string;
  name: string;
  description: string;
  type: PlanType;
  monthlyPrice: number;
  yearlyPrice: number;
  features: PlanFeature[];
  maxUsers?: number;
  maxProjects?: number;
  maxStorage?: number;
  supportLevel: string;
  isPopular: boolean;
  status: PlanStatus;
  createdAt: Date;
  updatedAt: Date;
}

export interface PlanComparisonDTO {
  plans: PlanResponseDTO[];
  featureComparison: {
    featureName: string;
    planValues: Record<string, string | number | boolean>;
  }[];
}