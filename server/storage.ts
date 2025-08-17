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
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, inArray } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Employee operations
  getEmployees(): Promise<Employee[]>;
  getEmployee(id: string): Promise<Employee | undefined>;
  createEmployee(employee: InsertEmployee): Promise<Employee>;
  updateEmployee(id: string, employee: Partial<InsertEmployee>): Promise<Employee>;
  deleteEmployee(id: string): Promise<void>;
  
  // Test operations
  getTests(): Promise<Test[]>;
  getTest(id: string): Promise<Test | undefined>;
  createTest(test: InsertTest): Promise<Test>;
  updateTest(id: string, test: Partial<InsertTest>): Promise<Test>;
  deleteTest(id: string): Promise<void>;
  getTestVersions(testId: string): Promise<TestVersion[]>;
  
  // Assessment operations
  getAssessments(): Promise<Assessment[]>;
  getAssessment(id: string): Promise<Assessment | undefined>;
  createAssessment(assessment: InsertAssessment): Promise<Assessment>;
  updateAssessment(id: string, assessment: Partial<InsertAssessment>): Promise<Assessment>;
  deleteAssessment(id: string): Promise<void>;
  
  // Response operations
  getResponses(): Promise<Response[]>;
  getResponse(id: string): Promise<Response | undefined>;
  getResponseByAccessLink(accessLink: string): Promise<Response | undefined>;
  createResponse(response: InsertResponse): Promise<Response>;
  updateResponse(id: string, response: Partial<InsertResponse>): Promise<Response>;
  getResponsesByAssessment(assessmentId: string): Promise<Response[]>;
  getResponsesByEmployee(employeeId: string): Promise<Response[]>;
  
  // Statistics
  getDashboardStats(): Promise<{
    activeEmployees: number;
    completedAssessments: number;
    pendingAssessments: number;
    completionRate: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  // User operations
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Employee operations
  async getEmployees(): Promise<Employee[]> {
    return await db.select().from(employees).where(eq(employees.active, true)).orderBy(desc(employees.createdAt));
  }

  async getEmployee(id: string): Promise<Employee | undefined> {
    const [employee] = await db.select().from(employees).where(eq(employees.id, id));
    return employee;
  }

  async createEmployee(employee: InsertEmployee): Promise<Employee> {
    const [newEmployee] = await db.insert(employees).values(employee).returning();
    return newEmployee;
  }

  async updateEmployee(id: string, employee: Partial<InsertEmployee>): Promise<Employee> {
    const [updatedEmployee] = await db
      .update(employees)
      .set(employee)
      .where(eq(employees.id, id))
      .returning();
    return updatedEmployee;
  }

  async deleteEmployee(id: string): Promise<void> {
    await db.update(employees).set({ active: false }).where(eq(employees.id, id));
  }

  // Test operations
  async getTests(): Promise<Test[]> {
    return await db.select().from(tests).where(eq(tests.active, true)).orderBy(desc(tests.createdAt));
  }

  async getTest(id: string): Promise<Test | undefined> {
    const [test] = await db.select().from(tests).where(eq(tests.id, id));
    return test;
  }

  async createTest(test: InsertTest): Promise<Test> {
    const [newTest] = await db.insert(tests).values(test).returning();
    return newTest;
  }

  async updateTest(id: string, test: Partial<InsertTest>): Promise<Test> {
    const [updatedTest] = await db
      .update(tests)
      .set({ ...test, updatedAt: new Date() })
      .where(eq(tests.id, id))
      .returning();
    return updatedTest;
  }

  async deleteTest(id: string): Promise<void> {
    await db.update(tests).set({ active: false }).where(eq(tests.id, id));
  }

  async getTestVersions(testId: string): Promise<TestVersion[]> {
    return await db.select().from(testVersions).where(eq(testVersions.testId, testId)).orderBy(desc(testVersions.version));
  }

  // Assessment operations
  async getAssessments(): Promise<Assessment[]> {
    return await db.select().from(assessments).orderBy(desc(assessments.createdAt));
  }

  async getAssessment(id: string): Promise<Assessment | undefined> {
    const [assessment] = await db.select().from(assessments).where(eq(assessments.id, id));
    return assessment;
  }

  async createAssessment(assessment: InsertAssessment): Promise<Assessment> {
    const [newAssessment] = await db.insert(assessments).values(assessment).returning();
    return newAssessment;
  }

  async updateAssessment(id: string, assessment: Partial<InsertAssessment>): Promise<Assessment> {
    const [updatedAssessment] = await db
      .update(assessments)
      .set(assessment)
      .where(eq(assessments.id, id))
      .returning();
    return updatedAssessment;
  }

  async deleteAssessment(id: string): Promise<void> {
    await db.delete(assessments).where(eq(assessments.id, id));
  }

  // Response operations
  async getResponses(): Promise<Response[]> {
    return await db.select().from(responses).orderBy(desc(responses.createdAt));
  }

  async getResponse(id: string): Promise<Response | undefined> {
    const [response] = await db.select().from(responses).where(eq(responses.id, id));
    return response;
  }

  async getResponseByAccessLink(accessLink: string): Promise<Response | undefined> {
    const [response] = await db.select().from(responses).where(eq(responses.accessLink, accessLink));
    return response;
  }

  async createResponse(response: InsertResponse): Promise<Response> {
    const [newResponse] = await db.insert(responses).values(response).returning();
    return newResponse;
  }

  async updateResponse(id: string, response: Partial<InsertResponse>): Promise<Response> {
    const [updatedResponse] = await db
      .update(responses)
      .set(response)
      .where(eq(responses.id, id))
      .returning();
    return updatedResponse;
  }

  async getResponsesByAssessment(assessmentId: string): Promise<Response[]> {
    return await db.select().from(responses).where(eq(responses.assessmentId, assessmentId));
  }

  async getResponsesByEmployee(employeeId: string): Promise<Response[]> {
    return await db.select().from(responses).where(eq(responses.employeeId, employeeId));
  }

  // Statistics
  async getDashboardStats(): Promise<{
    activeEmployees: number;
    completedAssessments: number;
    pendingAssessments: number;
    completionRate: number;
  }> {
    const [employeeCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(employees)
      .where(eq(employees.active, true));

    const [completedCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(responses)
      .where(eq(responses.status, 'completed'));

    const [pendingCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(responses)
      .where(eq(responses.status, 'pending'));

    const [totalCount] = await db
      .select({ count: sql<number>`count(*)` })
      .from(responses);

    const completionRate = totalCount.count > 0 ? Math.round((completedCount.count / totalCount.count) * 100) : 0;

    return {
      activeEmployees: employeeCount.count,
      completedAssessments: completedCount.count,
      pendingAssessments: pendingCount.count,
      completionRate,
    };
  }
}

export const storage = new DatabaseStorage();
