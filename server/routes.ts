import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { Server as SocketIOServer } from "socket.io";
import { insertUserSchema, insertIntentSchema } from "@shared/schema";
import { generateToken, hashPassword, comparePassword, authenticateToken } from "./auth";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);
  const io = new SocketIOServer(httpServer, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);

    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);
    });
  });

  app.post("/api/auth/signup", async (req, res) => {
    try {
      const validatedData = insertUserSchema.parse(req.body);
      
      const existingUser = await storage.getUserByEmail(validatedData.email);
      if (existingUser) {
        return res.status(400).json({ error: "User already exists" });
      }

      const hashedPassword = await hashPassword(validatedData.password);
      const user = await storage.createUser({
        ...validatedData,
        password: hashedPassword,
      });

      const token = generateToken({ userId: user.id, email: user.email });
      
      res.json({ 
        token, 
        user: { 
          id: user.id, 
          email: user.email, 
          name: user.name,
          interests: user.interests 
        } 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/auth/login", async (req, res) => {
    try {
      const { email, password } = req.body;
      
      const user = await storage.getUserByEmail(email);
      if (!user) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const isValidPassword = await comparePassword(password, user.password);
      if (!isValidPassword) {
        return res.status(401).json({ error: "Invalid credentials" });
      }

      const token = generateToken({ userId: user.id, email: user.email });
      
      res.json({ 
        token, 
        user: { 
          id: user.id, 
          email: user.email, 
          name: user.name,
          interests: user.interests 
        } 
      });
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/intents", authenticateToken, async (req, res) => {
    try {
      const intents = await storage.getActiveIntents();
      res.json(intents);
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/intents", authenticateToken, async (req, res) => {
    try {
      const userId = (req as any).user.userId;
      const validatedData = insertIntentSchema.parse({
        ...req.body,
        userId,
      });
      
      const intent = await storage.createIntent(validatedData);
      
      io.emit("intent:created", intent);
      
      res.json(intent);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ error: error.errors });
      }
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.post("/api/intents/:id/join", authenticateToken, async (req, res) => {
    try {
      const userId = (req as any).user.userId;
      const intentId = req.params.id;
      
      const intent = await storage.joinIntent(intentId, userId);
      
      io.emit("intent:updated", intent);
      
      res.json(intent);
    } catch (error) {
      if (error instanceof Error) {
        if (error.message === "Intent not found") {
          return res.status(404).json({ error: "Intent not found" });
        }
        if (error.message === "Intent has expired") {
          return res.status(410).json({ error: "Intent has expired" });
        }
        if (error.message === "Already joined") {
          return res.status(400).json({ error: "Already joined this intent" });
        }
      }
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/user/profile", authenticateToken, async (req, res) => {
    try {
      const userId = (req as any).user.userId;
      const user = await storage.getUser(userId);
      
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      res.json({
        id: user.id,
        email: user.email,
        name: user.name,
        interests: user.interests,
      });
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.get("/api/user/intents", authenticateToken, async (req, res) => {
    try {
      const userId = (req as any).user.userId;
      const intents = await storage.getUserIntents(userId);
      res.json(intents);
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  app.put("/api/user/interests", authenticateToken, async (req, res) => {
    try {
      const userId = (req as any).user.userId;
      const { interests } = req.body;
      
      if (!Array.isArray(interests)) {
        return res.status(400).json({ error: "Interests must be an array" });
      }

      await storage.updateUserInterests(userId, interests);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Internal server error" });
    }
  });

  setInterval(async () => {
    try {
      await storage.deleteExpiredIntents();
      const activeIntents = await storage.getActiveIntents();
      io.emit("intents:refresh", activeIntents);
    } catch (error) {
      console.error("Error cleaning up expired intents:", error);
    }
  }, 60000);

  (app as any).io = io;

  return httpServer;
}
