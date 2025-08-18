import bcrypt from "bcrypt";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import session from "express-session";
import connectPg from "connect-pg-simple";
import { storage } from "./storage";
import type { Express, RequestHandler } from "express";

// Configuração da sessão
export function getSession() {
  const sessionTtl = 7 * 24 * 60 * 60 * 1000; // 1 week
  const pgStore = connectPg(session);
  const sessionStore = new pgStore({
    conString: process.env.DATABASE_URL,
    createTableIfMissing: false,
    ttl: sessionTtl,
    tableName: "sessions",
  });
  return session({
    secret: process.env.SESSION_SECRET || "fallback_secret_key_change_in_production",
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: sessionTtl,
    },
  });
}

// Configuração do Passport
export async function setupAuth(app: Express) {
  app.set("trust proxy", 1);
  app.use(getSession());
  app.use(passport.initialize());
  app.use(passport.session());

  // Serialização do usuário na sessão
  passport.serializeUser((user: any, cb) => {
    cb(null, user.id);
  });

  passport.deserializeUser(async (id: string, cb) => {
    try {
      const user = await storage.getUser(id);
      cb(null, user);
    } catch (error) {
      cb(error, null);
    }
  });

  // Estratégia local de autenticação
  passport.use(
    new LocalStrategy(
      { usernameField: "email" },
      async (email, password, done) => {
        try {
          // Buscar usuário pelo email
          const users = await storage.db.select().from(storage.schema.users).where({
            email: email.toLowerCase(),
          });
          
          if (users.length === 0) {
            return done(null, false, { message: "Email ou senha incorretos" });
          }
          
          const user = users[0];
          
          // Verificar se a senha está correta
          const isMatch = await bcrypt.compare(password, user.passwordHash || "");
          if (!isMatch) {
            return done(null, false, { message: "Email ou senha incorretos" });
          }
          
          return done(null, user);
        } catch (error) {
          return done(error);
        }
      }
    )
  );

  // Rotas de autenticação
  app.post("/api/login", passport.authenticate("local", {
    successReturnToOrRedirect: "/",
    failureRedirect: "/login?error=invalid_credentials",
  }));

  app.post("/api/logout", (req, res, next) => {
    req.logout((err) => {
      if (err) {
        return next(err);
      }
      res.redirect("/login");
    });
  });

  // Rota para registro de novos usuários (opcional)
  app.post("/api/register", async (req, res) => {
    try {
      const { email, password, firstName, lastName } = req.body;
      
      // Verificar se o usuário já existe
      const existingUsers = await storage.db.select().from(storage.schema.users).where({
        email: email.toLowerCase(),
      });
      
      if (existingUsers.length > 0) {
        return res.status(400).json({ message: "Usuário já existe" });
      }
      
      // Hash da senha
      const saltRounds = 10;
      const passwordHash = await bcrypt.hash(password, saltRounds);
      
      // Criar novo usuário
      const [newUser] = await storage.db
        .insert(storage.schema.users)
        .values({
          email: email.toLowerCase(),
          firstName,
          lastName,
          passwordHash,
          role: "viewer", // Padrão para novo usuário
        })
        .returning();
      
      // Autenticar o usuário automaticamente após registro
      req.login(newUser, (err) => {
        if (err) {
          return res.status(500).json({ message: "Erro ao autenticar usuário após registro" });
        }
        res.status(201).json({ user: newUser, message: "Usuário criado com sucesso" });
      });
    } catch (error) {
      console.error("Error registering user:", error);
      res.status(500).json({ message: "Erro ao criar usuário" });
    }
  });
}

// Middleware para verificar se o usuário está autenticado
export const isAuthenticated: RequestHandler = (req, res, next) => {
  if (req.isAuthenticated()) {
    return next();
  }
  res.status(401).json({ message: "Não autorizado" });
};