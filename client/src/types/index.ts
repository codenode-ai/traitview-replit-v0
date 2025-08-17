export interface User {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
  profileImageUrl?: string;
  role: 'admin' | 'editor' | 'viewer';
  active: boolean;
}

export interface Employee {
  id: string;
  name: string;
  email: string;
  position?: string;
  department?: string;
  active: boolean;
  createdAt: string;
}

export interface TestQuestion {
  id: number;
  text: string;
  order: number;
}

export interface InterpretationRange {
  min: number;
  max: number;
  label: string;
  color: string;
}

export interface Test {
  id: string;
  code: string;
  name: string;
  description?: string;
  category?: string;
  questions: TestQuestion[];
  interpretationRanges: InterpretationRange[];
  type: 'official' | 'custom';
  createdBy?: string;
  version: number;
  active: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Assessment {
  id: string;
  name: string;
  description?: string;
  createdBy: string;
  testIds: string[];
  status: 'draft' | 'active' | 'completed';
  createdAt: string;
}

export interface QuestionAnswer {
  questionId: number;
  answer: number;
  questionText: string;
}

export interface AssessmentResult {
  score: number;
  range: string;
  interpretation: string;
}

export interface Response {
  id: string;
  assessmentId: string;
  employeeId: string;
  testId: string;
  testVersion: number;
  accessLink: string;
  answers?: QuestionAnswer[];
  result?: AssessmentResult;
  status: 'pending' | 'in_progress' | 'completed';
  startedAt?: string;
  completedAt?: string;
  createdAt: string;
}

export interface DashboardStats {
  activeEmployees: number;
  completedAssessments: number;
  pendingAssessments: number;
  completionRate: number;
}

export interface PublicAssessmentData {
  response: Response;
  test: Test;
  employee: {
    id: string;
    name: string;
  };
}
