import { RegisterDTO, UserResponseDTO } from '@/interfaces/dtos/UserDTO';

export interface IUserRepository {
  create(userData: RegisterDTO): Promise<UserResponseDTO>;
  findById(id: string): Promise<UserResponseDTO | null>;
  findByEmail(email: string): Promise<UserResponseDTO | null>;
  updateLastLogin(id: string): Promise<boolean>;
  delete(id: string): Promise<boolean>;
}