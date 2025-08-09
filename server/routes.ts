import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { orzionAI } from "./services/openai";
import { insertConversationSchema, insertMessageSchema, insertFileSchema } from "@shared/schema";
import multer from "multer";
import { z } from "zod";

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB limit
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Get all conversations
  app.get("/api/conversations", async (req, res) => {
    try {
      const conversations = await storage.getConversations();
      res.json(conversations);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch conversations" });
    }
  });

  // Get a specific conversation
  app.get("/api/conversations/:id", async (req, res) => {
    try {
      const conversation = await storage.getConversation(req.params.id);
      if (!conversation) {
        return res.status(404).json({ message: "Conversation not found" });
      }
      res.json(conversation);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch conversation" });
    }
  });

  // Create a new conversation
  app.post("/api/conversations", async (req, res) => {
    try {
      const parsed = insertConversationSchema.parse(req.body);
      const conversation = await storage.createConversation(parsed);
      res.status(201).json(conversation);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid request data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create conversation" });
    }
  });

  // Update conversation
  app.patch("/api/conversations/:id", async (req, res) => {
    try {
      const updates = req.body;
      const conversation = await storage.updateConversation(req.params.id, updates);
      if (!conversation) {
        return res.status(404).json({ message: "Conversation not found" });
      }
      res.json(conversation);
    } catch (error) {
      res.status(500).json({ message: "Failed to update conversation" });
    }
  });

  // Delete conversation
  app.delete("/api/conversations/:id", async (req, res) => {
    try {
      const deleted = await storage.deleteConversation(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "Conversation not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete conversation" });
    }
  });

  // Get messages for a conversation
  app.get("/api/conversations/:id/messages", async (req, res) => {
    try {
      const messages = await storage.getMessages(req.params.id);
      res.json(messages);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch messages" });
    }
  });

  // Send a message and get AI response
  app.post("/api/conversations/:id/messages", async (req, res) => {
    try {
      const conversationId = req.params.id;
      const parsed = insertMessageSchema.parse({ ...req.body, conversationId });
      
      // Create user message
      const userMessage = await storage.createMessage(parsed);
      
      // Get conversation history for context
      const messages = await storage.getMessages(conversationId);
      const conversation = await storage.getConversation(conversationId);
      
      // Convert to OpenAI format
      const chatMessages = messages.map(msg => ({
        role: msg.role as "user" | "assistant",
        content: msg.content,
      }));

      try {
        // Generate AI response with personality context
        const personalityContext = req.body.personalityContext;
        const aiResponse = await orzionAI.generateChatResponse(chatMessages, personalityContext);
        
        // Create AI message
        const aiMessage = await storage.createMessage({
          conversationId,
          content: aiResponse,
          role: "assistant",
          metadata: null,
        });

        // Update conversation title if this is the first message
        if (messages.length === 1 && conversation) {
          const title = await orzionAI.generateTitle(parsed.content);
          await storage.updateConversation(conversationId, { title });
        }

        res.json({ userMessage, aiMessage });
      } catch (aiError) {
        console.error("AI response error:", aiError);
        // Create error message
        const errorMessage = await storage.createMessage({
          conversationId,
          content: "Lo siento, estoy teniendo problemas para procesar tu solicitud. Por favor intenta de nuevo en un momento.",
          role: "assistant",
          metadata: { error: true },
        });
        res.json({ userMessage, aiMessage: errorMessage });
      }
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid request data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to send message" });
    }
  });

  // Streaming chat endpoint
  app.post("/api/conversations/:id/messages/stream", async (req, res) => {
    try {
      const conversationId = req.params.id;
      const parsed = insertMessageSchema.parse({ ...req.body, conversationId });
      
      // Create user message
      const userMessage = await storage.createMessage(parsed);
      
      // Get conversation history
      const messages = await storage.getMessages(conversationId);
      const conversation = await storage.getConversation(conversationId);
      
      // Set up SSE
      res.writeHead(200, {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        'Connection': 'keep-alive',
        'Access-Control-Allow-Origin': '*',
      });

      let aiMessageContent = "";
      let aiMessageId = "";

      try {
        // Convert to OpenAI format
        const chatMessages = messages.map(msg => ({
          role: msg.role as "user" | "assistant",
          content: msg.content,
        }));

        // Stream AI response with personality context
        const personalityContext = req.body.personalityContext;
        for await (const chunk of orzionAI.generateStreamingResponse(chatMessages, personalityContext)) {
          if (!chunk.done) {
            aiMessageContent += chunk.content;
            res.write(`data: ${JSON.stringify(chunk)}\n\n`);
          } else {
            // Create complete AI message
            const aiMessage = await storage.createMessage({
              conversationId,
              content: aiMessageContent,
              role: "assistant",
              metadata: null,
            });
            aiMessageId = aiMessage.id;

            // Update conversation title if needed
            if (messages.length === 1 && conversation) {
              const title = await orzionAI.generateTitle(parsed.content);
              await storage.updateConversation(conversationId, { title });
            }

            res.write(`data: ${JSON.stringify({ ...chunk, messageId: aiMessage.id, userMessageId: userMessage.id })}\n\n`);
            break;
          }
        }
      } catch (aiError) {
        console.error("Streaming AI error:", aiError);
        const errorMessage = await storage.createMessage({
          conversationId,
          content: "Lo siento, estoy teniendo problemas para procesar tu solicitud. Por favor intenta de nuevo en un momento.",
          role: "assistant",
          metadata: { error: true },
        });
        res.write(`data: ${JSON.stringify({ error: true, messageId: errorMessage.id, userMessageId: userMessage.id })}\n\n`);
      }

      res.end();
    } catch (error) {
      console.error("Streaming error:", error);
      res.status(500).json({ message: "Failed to stream message" });
    }
  });

  // Upload and analyze file
  app.post("/api/files", upload.single("file"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const file = req.file;
      const content = file.buffer.toString('utf-8');
      
      // Create file record
      const fileRecord = await storage.createFile({
        filename: file.originalname,
        contentType: file.mimetype,
        size: file.size.toString(),
        content,
        messageId: req.body.messageId || null,
      });

      // Analyze file if requested
      if (req.body.analyze === "true") {
        try {
          const analysis = await orzionAI.analyzeFile(content, file.mimetype, file.originalname);
          res.json({ file: fileRecord, analysis });
        } catch (analysisError) {
          console.error("File analysis error:", analysisError);
          res.json({ 
            file: fileRecord, 
            analysis: "No pude analizar el archivo en este momento. Por favor intenta de nuevo." 
          });
        }
      } else {
        res.json({ file: fileRecord });
      }
    } catch (error) {
      console.error("File upload error:", error);
      res.status(500).json({ message: "Failed to upload file" });
    }
  });

  // Search messages
  app.get("/api/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      if (!query) {
        return res.status(400).json({ message: "Search query is required" });
      }
      
      const results = await storage.searchMessages(query);
      res.json(results);
    } catch (error) {
      res.status(500).json({ message: "Search failed" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
