// server/storage.ts
import { supabase } from "./db"
import {
  users,
  employees,
  tests,
  testVersions,
  assessments,
  responses,
  type User,
  type UpsertUser,
  type Employee,
  type InsertEmployee,
  type Test,
  type InsertTest,
  type TestVersion,
  type Assessment,
  type InsertAssessment,
  type Response,
  type InsertResponse,
} from "@shared/schema"

export interface IStorage {
  // User operations (required for Supabase Auth)
  getUser(id: string): Promise<User | undefined>
  upsertUser(user: UpsertUser): Promise<User>
  
  // Employee operations
  getEmployees(): Promise<Employee[]>
  getEmployee(id: string): Promise<Employee | undefined>
  createEmployee(employee: InsertEmployee): Promise<Employee>
  updateEmployee(id: string, employee: Partial<InsertEmployee>): Promise<Employee>
  deleteEmployee(id: string): Promise<void>
  
  // Test operations
  getTests(): Promise<Test[]>
  getTest(id: string): Promise<Test | undefined>
  createTest(test: InsertTest): Promise<Test>
  updateTest(id: string, test: Partial<InsertTest>): Promise<Test>
  deleteTest(id: string): Promise<void>
  getTestVersions(testId: string): Promise<TestVersion[]>
  
  // Assessment operations
  getAssessments(): Promise<Assessment[]>
  getAssessment(id: string): Promise<Assessment | undefined>
  createAssessment(assessment: InsertAssessment): Promise<Assessment>
  updateAssessment(id: string, assessment: Partial<InsertAssessment>): Promise<Assessment>
  deleteAssessment(id: string): Promise<void>
  
  // Response operations
  getResponses(): Promise<Response[]>
  getResponse(id: string): Promise<Response | undefined>
  getResponseByAccessLink(accessLink: string): Promise<Response | undefined>
  createResponse(response: InsertResponse): Promise<Response>
  updateResponse(id: string, response: Partial<InsertResponse>): Promise<Response>
  getResponsesByAssessment(assessmentId: string): Promise<Response[]>
  getResponsesByEmployee(employeeId: string): Promise<Response[]>
  
  // Statistics
  getDashboardStats(): Promise<{
    activeEmployees: number
    completedAssessments: number
    pendingAssessments: number
    completionRate: number
  }>
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Error fetching user:', error)
      return undefined
    }
    
    return data
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const { data, error } = await supabase
      .from('users')
      .upsert(userData)
      .select()
      .single()
    
    if (error) {
      console.error('Error upserting user:', error)
      throw error
    }
    
    return data
  }

  // Employee operations
  async getEmployees(): Promise<Employee[]> {
    const { data, error } = await supabase
      .from('employees')
      .select('*')
      .eq('active', true)
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching employees:', error)
      throw error
    }
    
    return data || []
  }

  async getEmployee(id: string): Promise<Employee | undefined> {
    const { data, error } = await supabase
      .from('employees')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Error fetching employee:', error)
      return undefined
    }
    
    return data
  }

  async createEmployee(employee: InsertEmployee): Promise<Employee> {
    const { data, error } = await supabase
      .from('employees')
      .insert(employee)
      .select()
      .single()
    
    if (error) {
      console.error('Error creating employee:', error)
      throw error
    }
    
    return data
  }

  async updateEmployee(id: string, employee: Partial<InsertEmployee>): Promise<Employee> {
    const { data, error } = await supabase
      .from('employees')
      .update(employee)
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating employee:', error)
      throw error
    }
    
    return data
  }

  async deleteEmployee(id: string): Promise<void> {
    const { error } = await supabase
      .from('employees')
      .update({ active: false })
      .eq('id', id)
    
    if (error) {
      console.error('Error deleting employee:', error)
      throw error
    }
  }

  // Test operations
  async getTests(): Promise<Test[]> {
    const { data, error } = await supabase
      .from('tests')
      .select('*')
      .eq('active', true)
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching tests:', error)
      throw error
    }
    
    return data || []
  }

  async getTest(id: string): Promise<Test | undefined> {
    const { data, error } = await supabase
      .from('tests')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Error fetching test:', error)
      return undefined
    }
    
    return data
  }

  async createTest(test: InsertTest): Promise<Test> {
    const { data, error } = await supabase
      .from('tests')
      .insert(test)
      .select()
      .single()
    
    if (error) {
      console.error('Error creating test:', error)
      throw error
    }
    
    return data
  }

  async updateTest(id: string, test: Partial<InsertTest>): Promise<Test> {
    const { data, error } = await supabase
      .from('tests')
      .update({ ...test, updated_at: new Date() })
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating test:', error)
      throw error
    }
    
    return data
  }

  async deleteTest(id: string): Promise<void> {
    const { error } = await supabase
      .from('tests')
      .update({ active: false })
      .eq('id', id)
    
    if (error) {
      console.error('Error deleting test:', error)
      throw error
    }
  }

  async getTestVersions(testId: string): Promise<TestVersion[]> {
    const { data, error } = await supabase
      .from('test_versions')
      .select('*')
      .eq('test_id', testId)
      .order('version', { ascending: false })
    
    if (error) {
      console.error('Error fetching test versions:', error)
      throw error
    }
    
    return data || []
  }

  // Assessment operations
  async getAssessments(): Promise<Assessment[]> {
    const { data, error } = await supabase
      .from('assessments')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching assessments:', error)
      throw error
    }
    
    return data || []
  }

  async getAssessment(id: string): Promise<Assessment | undefined> {
    const { data, error } = await supabase
      .from('assessments')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Error fetching assessment:', error)
      return undefined
    }
    
    return data
  }

  async createAssessment(assessment: InsertAssessment): Promise<Assessment> {
    const { data, error } = await supabase
      .from('assessments')
      .insert(assessment)
      .select()
      .single()
    
    if (error) {
      console.error('Error creating assessment:', error)
      throw error
    }
    
    return data
  }

  async updateAssessment(id: string, assessment: Partial<InsertAssessment>): Promise<Assessment> {
    const { data, error } = await supabase
      .from('assessments')
      .update(assessment)
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating assessment:', error)
      throw error
    }
    
    return data
  }

  async deleteAssessment(id: string): Promise<void> {
    const { error } = await supabase
      .from('assessments')
      .delete()
      .eq('id', id)
    
    if (error) {
      console.error('Error deleting assessment:', error)
      throw error
    }
  }

  // Response operations
  async getResponses(): Promise<Response[]> {
    const { data, error } = await supabase
      .from('responses')
      .select('*')
      .order('created_at', { ascending: false })
    
    if (error) {
      console.error('Error fetching responses:', error)
      throw error
    }
    
    return data || []
  }

  async getResponse(id: string): Promise<Response | undefined> {
    const { data, error } = await supabase
      .from('responses')
      .select('*')
      .eq('id', id)
      .single()
    
    if (error) {
      console.error('Error fetching response:', error)
      return undefined
    }
    
    return data
  }

  async getResponseByAccessLink(accessLink: string): Promise<Response | undefined> {
    const { data, error } = await supabase
      .from('responses')
      .select('*')
      .eq('access_link', accessLink)
      .single()
    
    if (error) {
      console.error('Error fetching response by access link:', error)
      return undefined
    }
    
    return data
  }

  async createResponse(response: InsertResponse): Promise<Response> {
    const { data, error } = await supabase
      .from('responses')
      .insert(response)
      .select()
      .single()
    
    if (error) {
      console.error('Error creating response:', error)
      throw error
    }
    
    return data
  }

  async updateResponse(id: string, response: Partial<InsertResponse>): Promise<Response> {
    const { data, error } = await supabase
      .from('responses')
      .update(response)
      .eq('id', id)
      .select()
      .single()
    
    if (error) {
      console.error('Error updating response:', error)
      throw error
    }
    
    return data
  }

  async getResponsesByAssessment(assessmentId: string): Promise<Response[]> {
    const { data, error } = await supabase
      .from('responses')
      .select('*')
      .eq('assessment_id', assessmentId)
    
    if (error) {
      console.error('Error fetching responses by assessment:', error)
      throw error
    }
    
    return data || []
  }

  async getResponsesByEmployee(employeeId: string): Promise<Response[]> {
    const { data, error } = await supabase
      .from('responses')
      .select('*')
      .eq('employee_id', employeeId)
    
    if (error) {
      console.error('Error fetching responses by employee:', error)
      throw error
    }
    
    return data || []
  }

  // Statistics
  async getDashboardStats(): Promise<{
    activeEmployees: number
    completedAssessments: number
    pendingAssessments: number
    completionRate: number
  }> {
    // Get active employees count
    const { count: employeeCount, error: employeeError } = await supabase
      .from('employees')
      .select('*', { count: 'exact', head: true })
      .eq('active', true)
    
    if (employeeError) {
      console.error('Error fetching employee count:', employeeError)
      throw employeeError
    }
    
    // Get completed assessments count
    const { count: completedCount, error: completedError } = await supabase
      .from('responses')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'completed')
    
    if (completedError) {
      console.error('Error fetching completed assessments count:', completedError)
      throw completedError
    }
    
    // Get pending assessments count
    const { count: pendingCount, error: pendingError } = await supabase
      .from('responses')
      .select('*', { count: 'exact', head: true })
      .eq('status', 'pending')
    
    if (pendingError) {
      console.error('Error fetching pending assessments count:', pendingError)
      throw pendingError
    }
    
    // Get total assessments count
    const { count: totalCount, error: totalError } = await supabase
      .from('responses')
      .select('*', { count: 'exact', head: true })
    
    if (totalError) {
      console.error('Error fetching total assessments count:', totalError)
      throw totalError
    }
    
    const completionRate = totalCount && totalCount > 0 ? Math.round((completedCount || 0) / totalCount * 100) : 0
    
    return {
      activeEmployees: employeeCount || 0,
      completedAssessments: completedCount || 0,
      pendingAssessments: pendingCount || 0,
      completionRate,
    }
  }
}

export const storage = new DatabaseStorage()