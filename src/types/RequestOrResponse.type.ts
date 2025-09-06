export interface User {
  id: string;
  name: string;
  email: string;
  role: string[];
  application: string;
  mfaEnabled: boolean;
  mfaBypassed: boolean;
}

export  interface ApiResponse<T> {
  message: string;
  data: T | null;
  status: number;
}

export interface RecaptchaRequest {
  token: string;
}