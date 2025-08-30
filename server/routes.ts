import type { Express } from "express";
import { createServer, type Server } from "http";
import { setupVite, serveStatic } from "./vite";
import { db } from "./db";
import { users, insertUserSchema, signupSchema, loginSchema } from "@shared/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";

export function registerRoutes(app: Express): Server {
  const httpServer = createServer(app);
  setupVite(app, httpServer);

  // User routes
  app.get("/api/users", async (req, res) => {
    try {
      const allUsers = await db.select().from(users);
      res.json(allUsers);
    } catch (error) {
      console.error("Error fetching users:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/users/:id", async (req, res) => {
    const { id } = req.params;

    try {
      const user = await db.select().from(users).where(eq(users.id, id)).limit(1);

      if (user.length === 0) {
        return res.status(404).json({ error: "User not found" });
      }

      res.json(user[0]);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.put("/api/users/:id", async (req, res) => {
    const { id } = req.params;
    const result = insertUserSchema.partial().safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        error: "Invalid user data",
        details: result.error.errors
      });
    }

    try {
      const updatedUser = await db
        .update(users)
        .set({ ...result.data, modifiedAt: new Date() })
        .where(eq(users.id, id))
        .returning();

      if (updatedUser.length === 0) {
        return res.status(404).json({ error: "User not found" });
      }

      res.json(updatedUser[0]);
    } catch (error) {
      console.error("Error updating user:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Authentication routes
  app.post("/api/auth/signup", async (req, res) => {
    const result = signupSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        error: "Invalid signup data",
        details: result.error.errors
      });
    }

    const { fullName, email, password } = result.data;

    try {
      // Check if user already exists
      const existingUser = await db.select().from(users).where(eq(users.email, email)).limit(1);
      
      if (existingUser.length > 0) {
        return res.status(409).json({ error: "Email already registered" });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // Create user
      const newUser = await db
        .insert(users)
        .values({
          fullName,
          email,
          password: hashedPassword,
        })
        .returning();

      // Store user session
      (req as any).session.userId = newUser[0].id;

      // Don't return password in response
      const { password: _, ...userResponse } = newUser[0];
      res.status(201).json(userResponse);
    } catch (error) {
      console.error("Error creating user:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    const result = loginSchema.safeParse(req.body);

    if (!result.success) {
      return res.status(400).json({
        error: "Invalid login data",
        details: result.error.errors
      });
    }

    const { email, password } = result.data;

    try {
      // Find user by email
      const user = await db.select().from(users).where(eq(users.email, email)).limit(1);
      
      if (user.length === 0) {
        return res.status(401).json({ error: "Invalid email or password" });
      }

      // Verify password
      const isValidPassword = await bcrypt.compare(password, user[0].password);
      
      if (!isValidPassword) {
        return res.status(401).json({ error: "Invalid email or password" });
      }

      // Store user session
      (req as any).session.userId = user[0].id;

      // Check if user needs to complete profile
      const needsProfileCompletion = !user[0].roles || !user[0].coreIndustry || !user[0].yearsOfExperience || !user[0].currentGpaAtIsb;

      // Don't return password in response
      const { password: _, ...userResponse } = user[0];
      res.json({ ...userResponse, needsProfileCompletion });
    } catch (error) {
      console.error("Error during login:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/auth/logout", (req, res) => {
    (req as any).session.destroy((err: any) => {
      if (err) {
        console.error("Error destroying session:", err);
        return res.status(500).json({ error: "Could not log out" });
      }
      res.clearCookie("connect.sid");
      res.json({ message: "Logged out successfully" });
    });
  });

  app.get("/api/auth/me", async (req, res) => {
    const userId = (req as any).session?.userId;
    
    if (!userId) {
      return res.status(401).json({ error: "Not authenticated" });
    }

    try {
      const user = await db.select().from(users).where(eq(users.id, userId)).limit(1);
      
      if (user.length === 0) {
        return res.status(404).json({ error: "User not found" });
      }

      // Don't return password in response
      const { password: _, ...userResponse } = user[0];
      res.json(userResponse);
    } catch (error) {
      console.error("Error fetching current user:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  });

  // Example API route - you can remove this
  app.get("/api/hello", (req, res) => {
    res.json({ message: "Hello from the API!" });
  });

  return httpServer;
}