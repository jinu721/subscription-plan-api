import {
  CreatePlanDTO,
  UpdatePlanDTO,
  PlanResponseDTO,
  PlanType,
  PlanStatus,
  PlanComparisonDTO
} from '@/interfaces/dtos/PlanDTO';

export interface IPlanService {
  createPlan(planData: CreatePlanDTO): Promise<PlanResponseDTO>;
  getPlanById(id: string): Promise<PlanResponseDTO>;
  getPlanByType(type: PlanType): Promise<PlanResponseDTO>;
  getAllPlans(includeInactive?: boolean): Promise<PlanResponseDTO[]>;
  updatePlan(id: string, updateData: UpdatePlanDTO): Promise<PlanResponseDTO>;
  deletePlan(id: string): Promise<void>;
  activatePlan(id: string): Promise<PlanResponseDTO>;
  deactivatePlan(id: string): Promise<PlanResponseDTO>;
  getActivePlans(): Promise<PlanResponseDTO[]>;
  getPopularPlans(): Promise<PlanResponseDTO[]>;
  comparePlans(planIds: string[]): Promise<PlanComparisonDTO>;
}