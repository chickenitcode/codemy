export type UserRole = 'student' | 'instructor' | 'admin';

export type CourseStatus = 'not_started' | 'in_progress' | 'completed';

export type AssignmentStatus = 'not_submitted' | 'submitted' | 'graded' | 'can_resubmit';

export type PaymentStatus = 'success' | 'pending' | 'failed' | 'cancelled';

export type DifficultyLevel = 'beginner' | 'intermediate' | 'advanced';

export interface User {
  id: string;
  email: string;
  role: UserRole;
  fullName: string;
  displayName: string;
  avatar?: string;
  dateOfBirth?: string;
  phoneNumber?: string;
  currentPosition?: string;
  githubUrl?: string;
  linkedinUrl?: string;
  twoFactorEnabled: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
}

export interface Instructor {
  id: string;
  name: string;
  avatar?: string;
  title: string;
  rating: number;
  studentsCount: number;
}

export interface Section {
  id: string;
  title: string;
  lessons: Lesson[];
}

export interface Lesson {
  id: string;
  title: string;
  duration: number;
  type: 'video' | 'text' | 'quiz' | 'assignment';
  videoUrl?: string;
  content?: string;
  attachments?: Attachment[];
  completed?: boolean;
}

export interface Attachment {
  id: string;
  name: string;
  url: string;
  type: string;
  size: number;
}

export interface Course {
  id: string;
  title: string;
  slug: string;
  description: string;
  shortDescription: string;
  thumbnail: string;
  instructor: Instructor;
  category: Category;
  price: number;
  discountPrice?: number;
  rating: number;
  reviewsCount: number;
  studentsCount: number;
  duration: number;
  language: string;
  level: DifficultyLevel;
  learningOutcomes: string[];
  skills: string[];
  requirements: string[];
  sections: Section[];
  featured?: boolean;
  hasLiveSessions?: boolean;
  nextLiveSession?: Date;
}

export interface Enrollment {
  id: string;
  userId: string;
  courseId: string;
  enrolledAt: Date;
  progress: number;
  lessonsCompleted: number;
  totalLessons: number;
  status: CourseStatus;
  lastAccessedAt?: Date;
  completedAt?: Date;
  certificateId?: string;
}

export interface Assignment {
  id: string;
  courseId: string;
  title: string;
  description: string;
  requirements: string;
  dueDate: Date;
  maxScore: number;
  attachments?: Attachment[];
}

export interface Submission {
  id: string;
  assignmentId: string;
  studentId: string;
  submittedAt: Date;
  content: string;
  attachments?: Attachment[];
  status: AssignmentStatus;
  grade?: Grade;
}

export interface Grade {
  id: string;
  submissionId: string;
  score: number;
  maxScore: number;
  feedback: string;
  rubric: RubricItem[];
  gradedAt: Date;
  gradedBy: string;
  allowResubmission: boolean;
}

export interface RubricItem {
  criterion: string;
  score: number;
  maxScore: number;
  feedback: string;
}

export interface Review {
  id: string;
  courseId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  overallRating: number;
  contentQuality: number;
  instructorQuality: number;
  practicality: number;
  comment: string;
  createdAt: Date;
  updatedAt?: Date;
  helpful: number;
}

export interface Transaction {
  id: string;
  userId: string;
  courseId: string;
  courseName: string;
  amount: number;
  discount?: number;
  total: number;
  paymentMethod: string;
  status: PaymentStatus;
  createdAt: Date;
  invoiceUrl?: string;
}

export interface Certificate {
  id: string;
  userId: string;
  courseId: string;
  courseName: string;
  instructorName: string;
  issuedAt: Date;
  certificateUrl: string;
}

export interface LiveSession {
  id: string;
  courseId: string;
  title: string;
  description: string;
  scheduledAt: Date;
  duration: number;
  meetingUrl?: string;
  instructor: Instructor;
  participants: Participant[];
}

export interface Participant {
  id: string;
  name: string;
  avatar?: string;
  isHandRaised: boolean;
  isMuted: boolean;
}

export interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  message: string;
  timestamp: Date;
}

export interface Note {
  id: string;
  userId: string;
  courseId: string;
  lessonId: string;
  content: string;
  timestamp: number;
  createdAt: Date;
}
