import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  boolean,
  integer,
  uuid,
  text,
  real,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// Users table for authentication
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  passwordHash: varchar("password_hash"),
  role: varchar("role", { enum: ['admin', 'editor', 'viewer'] }).default('viewer'),
  active: boolean("active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Employees/Collaborators to be assessed
export const employees = pgTable("employees", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 255 }).notNull(),
  email: varchar("email", { length: 255 }).unique().notNull(),
  position: varchar("position", { length: 255 }),
  department: varchar("department", { length: 255 }),
  active: boolean("active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// Tests (pre-built + custom)
export const tests = pgTable("tests", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  code: varchar("code", { length: 50 }).unique().notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  category: varchar("category", { length: 100 }),
  questions: jsonb("questions").notNull(), // [{id: 1, text: "...", order: 1}]
  interpretationRanges: jsonb("interpretation_ranges").notNull(), // [{min: 1, max: 2, label: "Low", color: "#ef4444"}]
  type: varchar("type", { enum: ['official', 'custom'] }).default('custom'),
  createdBy: varchar("created_by").references(() => users.id),
  version: integer("version").default(1),
  active: boolean("active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Test versions for history
export const testVersions = pgTable("test_versions", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  testId: uuid("test_id").references(() => tests.id).notNull(),
  version: integer("version").notNull(),
  modifiedBy: varchar("modified_by").references(() => users.id),
  changes: text("changes"),
  testSnapshot: jsonb("test_snapshot").notNull(),
  createdAt: timestamp("created_at").defaultNow(),
});

// Assessments (collection of tests)
export const assessments = pgTable("assessments", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  createdBy: varchar("created_by").references(() => users.id).notNull(),
  testIds: jsonb("test_ids").notNull(), // array of test UUIDs
  status: varchar("status", { enum: ['draft', 'active', 'completed'] }).default('draft'),
  createdAt: timestamp("created_at").defaultNow(),
});

// Employee responses
export const responses = pgTable("responses", {
  id: uuid("id").primaryKey().default(sql`gen_random_uuid()`),
  assessmentId: uuid("assessment_id").references(() => assessments.id).notNull(),
  employeeId: uuid("employee_id").references(() => employees.id).notNull(),
  testId: uuid("test_id").references(() => tests.id).notNull(),
  testVersion: integer("test_version").notNull(),
  accessLink: varchar("access_link", { length: 255 }).unique().notNull(),
  answers: jsonb("answers"), // [{questionId: 1, answer: 4, questionText: "..."}]
  result: jsonb("result"), // {score: 4.5, range: "High", interpretation: "..."}
  status: varchar("status", { enum: ['pending', 'in_progress', 'completed'] }).default('pending'),
  startedAt: timestamp("started_at"),
  completedAt: timestamp("completed_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
  createdTests: many(tests),
  createdAssessments: many(assessments),
  testVersions: many(testVersions),
}));

export const testsRelations = relations(tests, ({ one, many }) => ({
  creator: one(users, {
    fields: [tests.createdBy],
    references: [users.id],
  }),
  versions: many(testVersions),
  responses: many(responses),
}));

export const testVersionsRelations = relations(testVersions, ({ one }) => ({
  test: one(tests, {
    fields: [testVersions.testId],
    references: [tests.id],
  }),
  modifier: one(users, {
    fields: [testVersions.modifiedBy],
    references: [users.id],
  }),
}));

export const assessmentsRelations = relations(assessments, ({ one, many }) => ({
  creator: one(users, {
    fields: [assessments.createdBy],
    references: [users.id],
  }),
  responses: many(responses),
}));

export const employeesRelations = relations(employees, ({ many }) => ({
  responses: many(responses),
}));

export const responsesRelations = relations(responses, ({ one }) => ({
  assessment: one(assessments, {
    fields: [responses.assessmentId],
    references: [assessments.id],
  }),
  employee: one(employees, {
    fields: [responses.employeeId],
    references: [employees.id],
  }),
  test: one(tests, {
    fields: [responses.testId],
    references: [tests.id],
  }),
}));

// Insert schemas
export const insertUserSchema = createInsertSchema(users).pick({
  email: true,
  firstName: true,
  lastName: true,
  profileImageUrl: true,
  role: true,
});

export const insertEmployeeSchema = createInsertSchema(employees).omit({
  id: true,
  createdAt: true,
});

export const insertTestSchema = createInsertSchema(tests).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertAssessmentSchema = createInsertSchema(assessments).omit({
  id: true,
  createdAt: true,
});

export const insertResponseSchema = createInsertSchema(responses).omit({
  id: true,
  createdAt: true,
});

// Types
export type UpsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertEmployee = z.infer<typeof insertEmployeeSchema>;
export type Employee = typeof employees.$inferSelect;
export type InsertTest = z.infer<typeof insertTestSchema>;
export type Test = typeof tests.$inferSelect;
export type InsertAssessment = z.infer<typeof insertAssessmentSchema>;
export type Assessment = typeof assessments.$inferSelect;
export type InsertResponse = z.infer<typeof insertResponseSchema>;
export type Response = typeof responses.$inferSelect;
export type TestVersion = typeof testVersions.$inferSelect;

// Additional types for complex data
export type TestQuestion = {
  id: number;
  text: string;
  order: number;
};

export type InterpretationRange = {
  min: number;
  max: number;
  label: string;
  color: string;
};

export type QuestionAnswer = {
  questionId: number;
  answer: number;
  questionText: string;
};

export type AssessmentResult = {
  score: number;
  range: string;
  interpretation: string;
};
