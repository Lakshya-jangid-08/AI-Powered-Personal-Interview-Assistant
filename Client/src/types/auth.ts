export interface User {
  _id: string;
  name: string;
  email: string;
  streak?: number;
  rating?: number;
  interviewList?: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface AuthResponse {
  message: string;
  user: User;
}

export interface AuthCredentials {
  email: string;
  password: string;
}

export interface RegisterPayload extends AuthCredentials {
  name: string;
  confirmPassword?: string;
}

export interface ProfileUpdatePayload {
  name: string;
  email?: string;
  password?: string;
}