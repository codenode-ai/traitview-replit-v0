import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { insertEmployeeSchema, insertTestSchema, insertAssessmentSchema, insertResponseSchema } from "@shared/schema";
import { randomUUID } from "crypto";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Dashboard stats
  app.get('/api/dashboard/stats', isAuthenticated, async (req, res) => {
    try {
      const stats = await storage.getDashboardStats();
      res.json(stats);
    } catch (error) {
      console.error("Error fetching dashboard stats:", error);
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });

  // Employee routes
  app.get('/api/employees', isAuthenticated, async (req, res) => {
    try {
      const employees = await storage.getEmployees();
      res.json(employees);
    } catch (error) {
      console.error("Error fetching employees:", error);
      res.status(500).json({ message: "Failed to fetch employees" });
    }
  });

  app.get('/api/employees/:id', isAuthenticated, async (req, res) => {
    try {
      const employee = await storage.getEmployee(req.params.id);
      if (!employee) {
        return res.status(404).json({ message: "Employee not found" });
      }
      res.json(employee);
    } catch (error) {
      console.error("Error fetching employee:", error);
      res.status(500).json({ message: "Failed to fetch employee" });
    }
  });

  app.post('/api/employees', isAuthenticated, async (req, res) => {
    try {
      const validatedData = insertEmployeeSchema.parse(req.body);
      const employee = await storage.createEmployee(validatedData);
      res.status(201).json(employee);
    } catch (error) {
      console.error("Error creating employee:", error);
      res.status(400).json({ message: "Failed to create employee" });
    }
  });

  app.put('/api/employees/:id', isAuthenticated, async (req, res) => {
    try {
      const validatedData = insertEmployeeSchema.partial().parse(req.body);
      const employee = await storage.updateEmployee(req.params.id, validatedData);
      res.json(employee);
    } catch (error) {
      console.error("Error updating employee:", error);
      res.status(400).json({ message: "Failed to update employee" });
    }
  });

  app.delete('/api/employees/:id', isAuthenticated, async (req, res) => {
    try {
      await storage.deleteEmployee(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting employee:", error);
      res.status(500).json({ message: "Failed to delete employee" });
    }
  });

  // Test routes
  app.get('/api/tests', isAuthenticated, async (req, res) => {
    try {
      const tests = await storage.getTests();
      res.json(tests);
    } catch (error) {
      console.error("Error fetching tests:", error);
      res.status(500).json({ message: "Failed to fetch tests" });
    }
  });

  app.get('/api/tests/:id', isAuthenticated, async (req, res) => {
    try {
      const test = await storage.getTest(req.params.id);
      if (!test) {
        return res.status(404).json({ message: "Test not found" });
      }
      res.json(test);
    } catch (error) {
      console.error("Error fetching test:", error);
      res.status(500).json({ message: "Failed to fetch test" });
    }
  });

  app.post('/api/tests', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertTestSchema.parse({
        ...req.body,
        createdBy: userId,
      });
      const test = await storage.createTest(validatedData);
      res.status(201).json(test);
    } catch (error) {
      console.error("Error creating test:", error);
      res.status(400).json({ message: "Failed to create test" });
    }
  });

  app.put('/api/tests/:id', isAuthenticated, async (req, res) => {
    try {
      const validatedData = insertTestSchema.partial().parse(req.body);
      const test = await storage.updateTest(req.params.id, validatedData);
      res.json(test);
    } catch (error) {
      console.error("Error updating test:", error);
      res.status(400).json({ message: "Failed to update test" });
    }
  });

  app.delete('/api/tests/:id', isAuthenticated, async (req, res) => {
    try {
      await storage.deleteTest(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting test:", error);
      res.status(500).json({ message: "Failed to delete test" });
    }
  });

  // Assessment routes
  app.get('/api/assessments', isAuthenticated, async (req, res) => {
    try {
      const assessments = await storage.getAssessments();
      res.json(assessments);
    } catch (error) {
      console.error("Error fetching assessments:", error);
      res.status(500).json({ message: "Failed to fetch assessments" });
    }
  });

  app.get('/api/assessments/:id', isAuthenticated, async (req, res) => {
    try {
      const assessment = await storage.getAssessment(req.params.id);
      if (!assessment) {
        return res.status(404).json({ message: "Assessment not found" });
      }
      res.json(assessment);
    } catch (error) {
      console.error("Error fetching assessment:", error);
      res.status(500).json({ message: "Failed to fetch assessment" });
    }
  });

  app.post('/api/assessments', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const validatedData = insertAssessmentSchema.parse({
        ...req.body,
        createdBy: userId,
      });
      const assessment = await storage.createAssessment(validatedData);
      res.status(201).json(assessment);
    } catch (error) {
      console.error("Error creating assessment:", error);
      res.status(400).json({ message: "Failed to create assessment" });
    }
  });

  app.put('/api/assessments/:id', isAuthenticated, async (req, res) => {
    try {
      const validatedData = insertAssessmentSchema.partial().parse(req.body);
      const assessment = await storage.updateAssessment(req.params.id, validatedData);
      res.json(assessment);
    } catch (error) {
      console.error("Error updating assessment:", error);
      res.status(400).json({ message: "Failed to update assessment" });
    }
  });

  app.delete('/api/assessments/:id', isAuthenticated, async (req, res) => {
    try {
      await storage.deleteAssessment(req.params.id);
      res.status(204).send();
    } catch (error) {
      console.error("Error deleting assessment:", error);
      res.status(500).json({ message: "Failed to delete assessment" });
    }
  });

  // Response routes
  app.get('/api/responses', isAuthenticated, async (req, res) => {
    try {
      const responses = await storage.getResponses();
      res.json(responses);
    } catch (error) {
      console.error("Error fetching responses:", error);
      res.status(500).json({ message: "Failed to fetch responses" });
    }
  });

  app.get('/api/responses/assessment/:assessmentId', isAuthenticated, async (req, res) => {
    try {
      const responses = await storage.getResponsesByAssessment(req.params.assessmentId);
      res.json(responses);
    } catch (error) {
      console.error("Error fetching responses:", error);
      res.status(500).json({ message: "Failed to fetch responses" });
    }
  });

  // Public assessment route (no authentication required)
  app.get('/api/public/response/:accessLink', async (req, res) => {
    try {
      const response = await storage.getResponseByAccessLink(req.params.accessLink);
      if (!response) {
        return res.status(404).json({ message: "Assessment not found" });
      }
      
      // Get test details
      const test = await storage.getTest(response.testId);
      const employee = await storage.getEmployee(response.employeeId);
      
      res.json({
        response,
        test,
        employee: { id: employee?.id, name: employee?.name }, // Only send minimal employee data
      });
    } catch (error) {
      console.error("Error fetching public response:", error);
      res.status(500).json({ message: "Failed to fetch assessment" });
    }
  });

  app.put('/api/public/response/:accessLink', async (req, res) => {
    try {
      const response = await storage.getResponseByAccessLink(req.params.accessLink);
      if (!response) {
        return res.status(404).json({ message: "Assessment not found" });
      }

      const { answers, status, result } = req.body;
      const updateData: any = {};

      if (answers) updateData.answers = answers;
      if (status) updateData.status = status;
      if (result) updateData.result = result;

      if (status === 'in_progress' && !response.startedAt) {
        updateData.startedAt = new Date();
      }
      if (status === 'completed' && !response.completedAt) {
        updateData.completedAt = new Date();
      }

      const updatedResponse = await storage.updateResponse(response.id, updateData);
      res.json(updatedResponse);
    } catch (error) {
      console.error("Error updating public response:", error);
      res.status(400).json({ message: "Failed to update assessment" });
    }
  });

  // Seed official tests
  app.post('/api/seed/tests', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      
      if (user?.role !== 'admin') {
        return res.status(403).json({ message: "Only admin users can seed tests" });
      }

      const officialTests = [
        {
          code: "LID001",
          name: "Liderança",
          category: "Comportamental",
          description: "Avalia capacidade de liderar equipes e inspirar outros",
          type: "official" as const,
          createdBy: userId,
          questions: [
            { id: 1, text: "Consigo motivar minha equipe em situações desafiadoras", order: 1 },
            { id: 2, text: "Tomo decisões rapidamente quando necessário", order: 2 },
            { id: 3, text: "Delego responsabilidades de forma eficaz", order: 3 },
            { id: 4, text: "Forneço feedback construtivo regularmente", order: 4 },
            { id: 5, text: "Inspiro confiança nos membros da equipe", order: 5 },
            { id: 6, text: "Adapto meu estilo de liderança conforme a situação", order: 6 },
            { id: 7, text: "Estabeleço metas claras e alcançáveis", order: 7 },
            { id: 8, text: "Reconheço e celebro conquistas da equipe", order: 8 },
            { id: 9, text: "Enfrento conflitos de maneira direta e construtiva", order: 9 },
            { id: 10, text: "Desenvolvo potencial dos membros da equipe", order: 10 },
            { id: 11, text: "Comunico visão e objetivos de forma clara", order: 11 },
            { id: 12, text: "Assumo responsabilidade pelos resultados da equipe", order: 12 },
          ],
          interpretationRanges: [
            { min: 1, max: 2.5, label: "Baixo", color: "#ef4444" },
            { min: 2.6, max: 3.5, label: "Médio", color: "#f59e0b" },
            { min: 3.6, max: 5, label: "Alto", color: "#10b981" }
          ]
        },
        {
          code: "COM001",
          name: "Comunicação",
          category: "Interpessoal",
          description: "Avalia habilidades de comunicação verbal e não verbal",
          type: "official" as const,
          createdBy: userId,
          questions: [
            { id: 1, text: "Expresso minhas ideias de forma clara e objetiva", order: 1 },
            { id: 2, text: "Escuto atentamente antes de responder", order: 2 },
            { id: 3, text: "Adapto minha comunicação ao público-alvo", order: 3 },
            { id: 4, text: "Uso linguagem corporal adequada", order: 4 },
            { id: 5, text: "Faço perguntas para esclarecer dúvidas", order: 5 },
            { id: 6, text: "Dou feedback de forma construtiva", order: 6 },
            { id: 7, text: "Mantenho contato visual durante conversas", order: 7 },
            { id: 8, text: "Controlo o tom de voz em diferentes situações", order: 8 },
            { id: 9, text: "Uso recursos visuais quando apropriado", order: 9 },
            { id: 10, text: "Verifico se minha mensagem foi compreendida", order: 10 },
            { id: 11, text: "Sou empático ao comunicar notícias difíceis", order: 11 },
            { id: 12, text: "Participo ativamente de reuniões e discussões", order: 12 },
          ],
          interpretationRanges: [
            { min: 1, max: 2.5, label: "Baixo", color: "#ef4444" },
            { min: 2.6, max: 3.5, label: "Médio", color: "#f59e0b" },
            { min: 3.6, max: 5, label: "Alto", color: "#10b981" }
          ]
        },
        // Add the remaining 8 tests following the same pattern...
      ];

      const createdTests = [];
      for (const testData of officialTests) {
        try {
          const test = await storage.createTest(testData);
          createdTests.push(test);
        } catch (error) {
          console.error(`Error creating test ${testData.code}:`, error);
        }
      }

      res.json({ message: `Created ${createdTests.length} official tests`, tests: createdTests });
    } catch (error) {
      console.error("Error seeding tests:", error);
      res.status(500).json({ message: "Failed to seed tests" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
