import type { Express } from "express";
import { createServer, type Server } from "http";
import { WebSocketServer, WebSocket } from "ws";
import { storage } from "./storage";
import {
  insertUserSchema,
  insertPreferenceSchema,
  insertRecommendationSchema,
  insertChatMessageSchema,
} from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/user", async (req, res) => {
    try {
      let user = await storage.getUserByEmail("demo@example.com");

      if (!user) {
        user = await storage.createUser({
          username: "demo_user",
          email: "demo@example.com",
          industry: "Technology",
        });
      }

      res.json(user);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch user" });
    }
  });

  app.get("/api/preferences", async (req, res) => {
    try {
      const user = await storage.getUserByEmail("demo@example.com");
      if (!user) {
        return res.status(404).json({ error: "User not found" });
      }

      const prefs = await storage.getPreferences(user.id);
      res.json(prefs || { userId: user.id, categories: [], topics: [] });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch preferences" });
    }
  });

  app.post("/api/preferences", async (req, res) => {
    try {
      const validated = insertPreferenceSchema.parse(req.body);
      const prefs = await storage.createOrUpdatePreferences(validated);
      res.json(prefs);
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Invalid data" });
    }
  });

  app.get("/api/recommendations", async (req, res) => {
    try {
      const recs = await storage.getAllRecommendations();
      res.json(recs);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch recommendations" });
    }
  });

  app.get("/api/recommendations/recent", async (req, res) => {
    try {
      const recs = await storage.getAllRecommendations();
      res.json(recs.slice(0, 6));
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch recommendations" });
    }
  });

  app.post("/api/recommendations", async (req, res) => {
    try {
      const validated = insertRecommendationSchema.parse(req.body);
      const rec = await storage.createRecommendation(validated);
      res.json(rec);
    } catch (error: any) {
      res.status(400).json({ error: error.message || "Invalid data" });
    }
  });

  app.get("/api/chat/messages", async (req, res) => {
    try {
      const messages = await storage.getChatMessages();
      res.json(messages);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch messages" });
    }
  });

  const httpServer = createServer(app);

  const wss = new WebSocketServer({ server: httpServer, path: "/ws/chat" });

  wss.on("connection", (ws: WebSocket) => {
    console.log("New WebSocket connection");

    ws.on("message", async (data: string) => {
      try {
        const parsed = JSON.parse(data.toString());

        const message = await storage.createChatMessage({
          userId: parsed.userId,
          message: parsed.message,
          isSupport: false,
        });

        wss.clients.forEach((client) => {
          if (client.readyState === WebSocket.OPEN) {
            client.send(JSON.stringify(message));
          }
        });

        setTimeout(async () => {
          const supportMessage = await storage.createChatMessage({
            userId: null,
            message: "Thanks for your message! A support agent will respond shortly.",
            isSupport: true,
          });

          wss.clients.forEach((client) => {
            if (client.readyState === WebSocket.OPEN) {
              client.send(JSON.stringify(supportMessage));
            }
          });
        }, 1000);
      } catch (error) {
        console.error("Error processing message:", error);
      }
    });

    ws.on("close", () => {
      console.log("WebSocket connection closed");
    });
  });

  return httpServer;
}
