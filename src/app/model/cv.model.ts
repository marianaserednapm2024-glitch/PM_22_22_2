export interface ProfileName {
  firstName: string;
  lastName: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}
