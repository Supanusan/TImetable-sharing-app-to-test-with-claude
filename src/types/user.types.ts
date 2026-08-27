export interface User {
  id: string;
  email: string;
  name: string;
  username?: string;
  image?: string;
  university?: string;
  faculty?: string;
  department?: string;
  academicYear?: string;
  isPublicProfile: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface UserStats {
  timetables: number;
  shared: number;
  saved: number;
}
