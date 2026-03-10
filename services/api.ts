import { CreateStudentData, Lesson, LoginCredentials, LoginResponse, Session, Student, User } from '@/types';

// Mock data
const mockUsers: User[] = [
  { id: '1', name: 'Parent', email: 'parent@gmail.com', role: 'parent' },
  { id: '2', name: 'Student', email: 'student@gmail.com', role: 'student' },
  { id: '3', name: 'Mentor', email: 'mentor@gmail.com', role: 'mentor' },
];

const mockStudents: Student[] = [
  { id: '1', name: 'Student', surname: 'One', email: 'student1@gmail.com', dateOfBirth: '2015-03-15', parentId: '1', mentorId: '3' },
  { id: '2', name: 'Student', surname: 'Two', email: 'student2@gmail.com', dateOfBirth: '2017-07-22', parentId: '1', mentorId: '3' },
  { id: '3', name: 'Student', surname: 'Three', email: 'student3@gmail.com', dateOfBirth: '2016-11-08', parentId: '1', mentorId: '3' },
];

const mockLessons: Lesson[] = [
  { id: '1', name: 'Mathematics', description: 'Learn mathematical concepts and problem-solving' },
  { id: '2', name: 'Physics', description: 'Understand the principles of physics' },
  { id: '3', name: 'English', description: 'Improve reading, writing, and communication skills' },
];

const mockSessions: Session[] = [
  { id: '1', lessonId: '1', topic: 'Algebra Basics', date: '2024-03-15', summary: 'Introduction to variables, equations, and basic algebraic operations.' },
  { id: '2', lessonId: '1', topic: 'Linear Equations', date: '2024-03-22', summary: 'Solving linear equations and understanding their graphical representations.' },
  { id: '3', lessonId: '2', topic: 'Forces and Motion', date: '2024-03-18', summary: 'Newton\'s laws of motion and how forces affect object movement.' },
  { id: '4', lessonId: '2', topic: 'Energy and Work', date: '2024-03-25', summary: 'Understanding different forms of energy and the concept of work in physics.' },
  { id: '5', lessonId: '3', topic: 'Essay Writing', date: '2024-03-20', summary: 'Structure and techniques for writing compelling essays.' },
  { id: '6', lessonId: '3', topic: 'Reading Comprehension', date: '2024-03-27', summary: 'Strategies for understanding and analyzing written texts.' },
];

// Simulate API delay
const delay = (ms: number = 1000) => new Promise(resolve => setTimeout(resolve, ms));

// API functions
export const api = {
  async login(credentials: LoginCredentials): Promise<LoginResponse> {
    await delay();
    
    // Simple mock authentication - accept any credentials and return a user based on email
    const user = mockUsers.find(u => u.email === credentials.emailOrPhone);
    
    if (!user) {
      throw new Error('Invalid credentials');
    }
    
    return {
      user,
      token: 'mock-token-' + Math.random()
    };
  },

  async getStudentsByParent(parentId: string): Promise<Student[]> {
    await delay();
    return mockStudents.filter(student => student.parentId === parentId);
  },

  async getStudentsByMentor(mentorId: string): Promise<Student[]> {
    await delay();
    return mockStudents.filter(student => student.mentorId === mentorId);
  },

  async createStudent(studentData: CreateStudentData): Promise<Student> {
    await delay();
    const newStudent: Student = {
      id: Date.now().toString(),
      ...studentData,
      parentId: '1', // Mock parent ID
    };
    mockStudents.push(newStudent);
    return newStudent;
  },

  async getLessons(): Promise<Lesson[]> {
    await delay();
    return mockLessons;
  },

  async getSessionsByLesson(lessonId: string): Promise<Session[]> {
    await delay();
    return mockSessions.filter(session => session.lessonId === lessonId);
  },

  async getSessionById(sessionId: string): Promise<Session> {
    await delay();
    const session = mockSessions.find(s => s.id === sessionId);
    if (!session) {
      throw new Error('Session not found');
    }
    return session;
  }
};
