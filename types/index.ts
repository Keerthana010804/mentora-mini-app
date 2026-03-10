export type UserRole = 'parent' | 'student' | 'mentor';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface LoginCredentials {
  emailOrPhone: string;
  password: string;
}

export interface LoginResponse {
  user: User;
  token?: string;
}

export interface Student {
  id: string;
  name: string;
  surname: string;
  email: string;
  dateOfBirth: string;
  parentId?: string;
  mentorId?: string;
}

export interface Lesson {
  id: string;
  name: string;
  description?: string;
}

export interface Session {
  id: string;
  lessonId: string;
  topic: string;
  date: string;
  summary: string;
}

export interface CreateStudentData {
  name: string;
  surname: string;
  email: string;
  password: string;
  dateOfBirth: string;
}
