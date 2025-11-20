import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import http from "http";
import { Server as IOServer } from "socket.io";
import { buildHederaClient, buildAgentExecutor } from "./index.js";

// Lazy singletons
let initialized = false;
let initError: Error | null = null as any;
let agentExecutor: any;

async function ensureInit() {
  if (initialized) return;
  try {
    const client = await buildHederaClient();
    agentExecutor = await buildAgentExecutor(client);
    initialized = true;
  } catch (err: any) {
    initError = err instanceof Error ? err : new Error(String(err));
    throw initError;
  }
}

const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN?.split(",").map((s) => s.trim()) || "*",
    credentials: false,
  })
);
app.use(express.json({ limit: "1mb" }));

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// Compatibility for frontend service health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "healthy", agent: "ready" });
});

app.post("/api/agent", async (req, res) => {
  try {
    await ensureInit();
    const input = (req.body?.input ?? "").toString();
    if (!input) {
      return res.status(400).json({ error: "Missing 'input' in request body" });
    }

    // Execute the agent with provided input
    const result = await agentExecutor.invoke({ input, chat_history: [] });

    // Normalize output
    let outputText: string;
    if (!result) {
      outputText = "No response from agent.";
    } else if (typeof result === "string") {
      outputText = result;
    } else if (typeof result.output === "string") {
      outputText = result.output;
    } else if (typeof result.text === "string") {
      outputText = result.text;
    } else if (typeof (result as any).result === "string") {
      outputText = (result as any).result;
    } else {
      try {
        outputText = JSON.stringify(result, null, 2);
      } catch {
        outputText = String(result);
      }
    }

    res.json({ ok: true, output: outputText, raw: result });
  } catch (err: any) {
    const message = err?.message ?? String(err);
    res.status(500).json({ ok: false, error: message });
  }
});

// REST fallback compatible with frontend AgentService
app.post("/api/chat", async (req, res) => {
  try {
    await ensureInit();
    const message = (req.body?.message ?? "").toString();
    if (!message) {
      return res.status(400).json({ error: "Missing 'message' in request body" });
    }

    const result = await agentExecutor.invoke({ input: message, chat_history: [] });

    let outputText: string;
    if (!result) {
      outputText = "No response from agent.";
    } else if (typeof result === "string") {
      outputText = result;
    } else if (typeof result.output === "string") {
      outputText = result.output;
    } else if (typeof result.text === "string") {
      outputText = result.text;
    } else if (typeof (result as any).result === "string") {
      outputText = (result as any).result;
    } else {
      try {
        outputText = JSON.stringify(result, null, 2);
      } catch {
        outputText = String(result);
      }
    }

    res.json({ response: outputText, timestamp: new Date().toISOString() });
  } catch (err: any) {
    const message = err?.message ?? String(err);
    res.status(500).json({ error: message });
  }
});

const PORT = Number(process.env.PORT) || 3001;

// Create HTTP server and attach Socket.IO
const httpServer = http.createServer(app);
const io = new IOServer(httpServer, {
  cors: {
    origin: process.env.CORS_ORIGIN?.split(",").map((s) => s.trim()) || "*",
    methods: ["GET", "POST"],
  },
});

io.on("connection", (socket) => {
  // Emit ready status on connection
  socket.emit("status", { type: "ready", message: "Connected to AlphaHash AI" });

  socket.on("message", async (payload: { message: string; sessionId?: string }) => {
    try {
      await ensureInit();
      const msg = (payload?.message ?? "").toString();
      if (!msg) {
        return socket.emit("error", {
          message: "Missing message",
          timestamp: new Date().toISOString(),
        });
      }

      socket.emit("status", { type: "thinking", message: "Processing" });
      const result = await agentExecutor.invoke({ input: msg, chat_history: [] });

      let outputText: string;
      if (!result) {
        outputText = "No response from agent.";
      } else if (typeof result === "string") {
        outputText = result;
      } else if (typeof result.output === "string") {
        outputText = result.output;
      } else if (typeof result.text === "string") {
        outputText = result.text;
      } else if (typeof (result as any).result === "string") {
        outputText = (result as any).result;
      } else {
        try {
          outputText = JSON.stringify(result, null, 2);
        } catch {
          outputText = String(result);
        }
      }

      socket.emit("response", {
        message: outputText,
        timestamp: new Date().toISOString(),
        sessionId: payload?.sessionId,
      });
      socket.emit("status", { type: "ready", message: "Done" });
    } catch (err: any) {
      socket.emit("error", {
        message: err?.message ?? String(err),
        timestamp: new Date().toISOString(),
      });
      socket.emit("status", { type: "error", message: "Failed" });
    }
  });
});

httpServer.listen(PORT, () => {
  // eslint-disable-next-line no-console
  console.log(`✅ AlphaHash API (HTTP+WS) listening on http://localhost:${PORT}`);
});

process.on("SIGINT", () => {
  // eslint-disable-next-line no-console
  console.log("\n👋 Shutting down API server...");
  httpServer.close(() => process.exit(0));
});

process.on("SIGTERM", () => {
  httpServer.close(() => process.exit(0));
});
