import { CreatePlanDTO, UpdatePlanDTO, PlanResponseDTO, PlanType, PlanStatus } from '@/interfaces/dtos/PlanDTO';

export interface IPlanRepository {
  create(planData: CreatePlanDTO): Promise<PlanResponseDTO>;
  findById(id: string): Promise<PlanResponseDTO | null>;
  findByType(type: PlanType): Promise<PlanResponseDTO | null>;
  findAll(includeInactive?: boolean): Promise<PlanResponseDTO[]>;
  update(id: string, updateData: UpdatePlanDTO): Promise<PlanResponseDTO | null>;
  delete(id: string): Promise<boolean>;
  updateStatus(id: string, status: PlanStatus): Promise<PlanResponseDTO | null>;
  findActivePlans(): Promise<PlanResponseDTO[]>;
  findPopularPlans(): Promise<PlanResponseDTO[]>;
}