import {
  RegisterDTO,
  LoginDTO,
  AuthResponseDTO,
  RefreshTokenDTO,
  TokenResponseDTO,
  UserResponseDTO
} from '@/interfaces/dtos/UserDTO';

export interface IAuthService {
  register(registerData: RegisterDTO): Promise<AuthResponseDTO>;
  login(loginData: LoginDTO): Promise<AuthResponseDTO>;
  refreshToken(refreshTokenData: RefreshTokenDTO): Promise<TokenResponseDTO>;
  logout(refreshToken: string): Promise<void>;
  getProfile(userId: string): Promise<UserResponseDTO>;
}