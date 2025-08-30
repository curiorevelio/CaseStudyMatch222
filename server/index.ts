import express, { type Request, Response, NextFunction } from "express";
import session from "express-session";
import { registerRoutes } from "./routes";
import { setupVite, serveStatic, log } from "./vite";
import { db } from "./db";
import { sessions } from "@shared/schema";
import { eq, lt, sql } from "drizzle-orm";
// Session type augmentation for express-session
declare module "express-session" {
  interface SessionData {
    userId?: string;
  }
}

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Custom session store for database-backed sessions
class DatabaseSessionStore extends session.Store {
  async get(sessionId: string, callback: (err: any, session?: session.SessionData | null) => void) {
    try {
      const result = await db.select().from(sessions).where(eq(sessions.sessionId, sessionId)).limit(1);
      
      if (result.length === 0 || new Date() > result[0].expiresAt) {
        return callback(null, null);
      }
      
      const sessionData = result[0].data ? JSON.parse(result[0].data) : {};
      callback(null, sessionData);
    } catch (error) {
      callback(error);
    }
  }

  async set(sessionId: string, sessionData: session.SessionData, callback?: (err?: any) => void) {
    try {
      const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
      const data = JSON.stringify(sessionData);
      
      await db.insert(sessions).values({
        sessionId,
        userId: sessionData.userId || null,
        data,
        expiresAt,
      }).onConflictDoUpdate({
        target: sessions.sessionId,
        set: {
          data,
          expiresAt,
          modifiedAt: new Date(),
        },
      });
      
      callback?.();
    } catch (error) {
      callback?.(error);
    }
  }

  async destroy(sessionId: string, callback?: (err?: any) => void) {
    try {
      await db.delete(sessions).where(eq(sessions.sessionId, sessionId));
      callback?.();
    } catch (error) {
      callback?.(error);
    }
  }

  async clear(callback?: (err?: any) => void) {
    try {
      await db.delete(sessions);
      callback?.();
    } catch (error) {
      callback?.(error);
    }
  }

  async length(callback: (err: any, length?: number) => void) {
    try {
      const result = await db.select({ count: sql`count(*)` }).from(sessions);
      callback(null, Number(result[0].count));
    } catch (error) {
      callback(error);
    }
  }

  async all(callback: (err: any, obj?: session.SessionData[] | { [sid: string]: session.SessionData } | null) => void) {
    try {
      const result = await db.select().from(sessions);
      const sessionMap: { [sid: string]: session.SessionData } = {};
      
      for (const session of result) {
        if (session.data) {
          sessionMap[session.sessionId] = JSON.parse(session.data);
        }
      }
      
      callback(null, sessionMap);
    } catch (error) {
      callback(error);
    }
  }

  async touch(sessionId: string, sessionData: session.SessionData, callback?: (err?: any) => void) {
    try {
      const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
      
      await db.update(sessions)
        .set({ expiresAt, modifiedAt: new Date() })
        .where(eq(sessions.sessionId, sessionId));
      
      callback?.();
    } catch (error) {
      callback?.(error);
    }
  }
}

// Clean up expired sessions every hour
setInterval(async () => {
  try {
    await db.delete(sessions).where(lt(sessions.expiresAt, new Date()));
    log('Cleaned up expired sessions');
  } catch (error) {
    console.error('Failed to clean up expired sessions:', error);
  }
}, 60 * 60 * 1000);

// Session configuration with custom store
app.use(session({
  store: new DatabaseSessionStore(),
  secret: process.env.SESSION_SECRET || 'your-secret-key-change-in-production',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false, // Set to true in production with HTTPS
    httpOnly: true,
    maxAge: 24 * 60 * 60 * 1000 // 24 hours
  }
}));

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  const server = await registerRoutes(app);

  app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
    const status = err.status || err.statusCode || 500;
    const message = err.message || "Internal Server Error";

    res.status(status).json({ message });
    throw err;
  });

  // importantly only setup vite in development and after
  // setting up all the other routes so the catch-all route
  // doesn't interfere with the other routes
  if (app.get("env") !== "development") {
    serveStatic(app);
  }

  // ALWAYS serve the app on the port specified in the environment variable PORT
  // Other ports are firewalled. Default to 5000 if not specified.
  // this serves both the API and the client.
  // It is the only port that is not firewalled.
  const port = parseInt(process.env.PORT || '5000', 10);
  server.listen({
    port,
    host: "0.0.0.0",
    reusePort: true,
  }, () => {
    log(`serving on port ${port}`);
  });
})();
