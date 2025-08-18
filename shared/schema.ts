// shared/schema.ts
import { z } from "zod"

// Types for database tables
// These are now plain TypeScript interfaces instead of Drizzle schema definitions

// Users table for authentication
export interface User {
  id: string
  email: string | null
  firstName: string | null
  lastName: string | null
  profileImageUrl: string | null
  role: 'admin' | 'editor' | 'viewer'
  active: boolean
  createdAt: string
  updatedAt: string
}

// Employees/Collaborators to be assessed
export interface Employee {
  id: string
  name: string
  email: string
  position: string | null
  department: string | null
  active: boolean
  createdAt: string
}

// Tests (pre-built + custom)
export interface Test {
  id: string
  code: string
  name: string
  description: string | null
  category: string | null
  questions: TestQuestion[]
  interpretationRanges: InterpretationRange[]
  type: 'official' | 'custom'
  createdBy: string | null
  version: number
  active: boolean
  createdAt: string
  updatedAt: string
}

// Test versions for history
export interface TestVersion {
  id: string
  testId: string
  version: number
  modifiedBy: string | null
  changes: string | null
  testSnapshot: any
  createdAt: string
}

// Assessments (collection of tests)
export interface Assessment {
  id: string
  name: string
  description: string | null
  createdBy: string
  testIds: string[]
  status: 'draft' | 'active' | 'completed'
  createdAt: string
}

// Employee responses
export interface Response {
  id: string
  assessmentId: string
  employeeId: string
  testId: string
  testVersion: number
  accessLink: string
  answers: QuestionAnswer[] | null
  result: AssessmentResult | null
  status: 'pending' | 'in_progress' | 'completed'
  startedAt: string | null
  completedAt: string | null
  createdAt: string
}

// Insert schemas
export const insertUserSchema = z.object({
  email: z.string().email().optional(),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  profileImageUrl: z.string().optional(),
  role: z.enum(['admin', 'editor', 'viewer']).optional(),
})

export const insertEmployeeSchema = z.object({
  name: z.string(),
  email: z.string().email(),
  position: z.string().optional(),
  department: z.string().optional(),
})

export const insertTestSchema = z.object({
  code: z.string(),
  name: z.string(),
  description: z.string().optional(),
  category: z.string().optional(),
  questions: z.array(z.object({
    id: z.number(),
    text: z.string(),
    order: z.number(),
  })),
  interpretationRanges: z.array(z.object({
    min: z.number(),
    max: z.number(),
    label: z.string(),
    color: z.string(),
  })),
  type: z.enum(['official', 'custom']).optional(),
  createdBy: z.string().optional(),
  version: z.number().optional(),
})

export const insertAssessmentSchema = z.object({
  name: z.string(),
  description: z.string().optional(),
  createdBy: z.string(),
  testIds: z.array(z.string()),
  status: z.enum(['draft', 'active', 'completed']).optional(),
})

export const insertResponseSchema = z.object({
  assessmentId: z.string(),
  employeeId: z.string(),
  testId: z.string(),
  testVersion: z.number(),
  accessLink: z.string(),
  answers: z.array(z.object({
    questionId: z.number(),
    answer: z.number(),
    questionText: z.string(),
  })).optional(),
  result: z.object({
    score: z.number(),
    range: z.string(),
    interpretation: z.string(),
  }).optional(),
  status: z.enum(['pending', 'in_progress', 'completed']).optional(),
  startedAt: z.string().optional(),
  completedAt: z.string().optional(),
})

// Types
export type UpsertUser = z.infer<typeof insertUserSchema>
export type InsertEmployee = z.infer<typeof insertEmployeeSchema>
export type InsertTest = z.infer<typeof insertTestSchema>
export type InsertAssessment = z.infer<typeof insertAssessmentSchema>
export type InsertResponse = z.infer<typeof insertResponseSchema>

// Additional types for complex data
export type TestQuestion = {
  id: number
  text: string
  order: number
}

export type InterpretationRange = {
  min: number
  max: number
  label: string
  color: string
}

export type QuestionAnswer = {
  questionId: number
  answer: number
  questionText: string
}

export type AssessmentResult = {
  score: number
  range: string
  interpretation: string
}