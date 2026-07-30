import { http } from '@/api/http';

export interface LoginRequest {
  UserID: string;
  Password: string;
}

// Only the fields the contract confirms; AutoCount returns additional session/company
// metadata alongside these that callers don't need yet.
export interface LoginResponse {
  JWTToken: string;
  CompanyName: string;
  DatabaseName: string;
  IsApproved: boolean;
  [key: string]: unknown;
}

export async function login(credentials: LoginRequest): Promise<LoginResponse> {
  const { data } = await http.post<LoginResponse>('/api/v3/Login', credentials);
  return data;
}
