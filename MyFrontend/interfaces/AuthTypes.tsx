export interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  permissions: string;
  birthdate: string;
}

export interface AuthContextType {
  loggedIn: boolean;
  user: User | null;
  // `remember` true -> localStorage, false -> sessionStorage
  login: (token: string, remember?: boolean, user?: User | null) => void;
  logout: () => void;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  user: User;
  message?: string;
  errors?: Record<string, string[]>;
}