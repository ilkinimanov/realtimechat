import { Server, Socket } from "socket.io";
import http from "http";
import express, { Application } from "express";
import morgan from "morgan";
import config from "./config";

const app: Application = express();
const logger = morgan(config.nodeEnv === "production" ? "combined" : "dev");

// Middlewares
app.use(logger);

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: config.clientUrl,
    methods: ["GET", "POST"],
    credentials: true,
  },
  transports: ["websocket", "polling"],
});

interface MessageData {
  message: {
    id: number;
    message: string;
    chatId: number;
    sender: {
      id: number;
    };
    sent_at: string;
  };
}

const validateMessage = (data: unknown): data is MessageData => {
  if (!data || typeof data !== "object") return false;
  const d = data as Record<string, unknown>;
  if (!d.message || typeof d.message !== "object") return false;
  const msg = d.message as Record<string, unknown>;
  return (
    typeof msg.id === "number" &&
    typeof msg.message === "string" &&
    msg.message.trim().length > 0 &&
    typeof msg.chatId === "number" &&
    typeof msg.sender === "object" &&
    msg.sender !== null &&
    typeof (msg.sender as Record<string, unknown>).id === "number"
  );
};

const validateChatId = (chatId: unknown): chatId is number => {
  return typeof chatId === "number" && chatId > 0;
};

io.on("connection", (socket: Socket) => {
  const userId = socket.handshake.query.userId;
  console.log(`⚡ User connected: ${socket.id}${userId ? ` (userId: ${userId})` : ""}`);

  socket.on("join_chat", (chatId: unknown) => {
    try {
      if (!validateChatId(chatId)) {
        socket.emit("chat_error", { message: "Invalid chat ID" });
        return;
      }

      socket.join(String(chatId));
      console.log(`🟢 User ${socket.id} joined chat ${chatId}`);
    } catch (error) {
      console.error(`Error joining chat ${chatId}:`, error);
      socket.emit("chat_error", { message: "Failed to join chat" });
    }
  });

  socket.on("leave_chat", (chatId: unknown) => {
    try {
      if (!validateChatId(chatId)) {
        socket.emit("chat_error", { message: "Invalid chat ID" });
        return;
      }

      socket.leave(String(chatId));
      console.log(`🔴 User ${socket.id} left chat ${chatId}`);
    } catch (error) {
      console.error(`Error leaving chat ${chatId}:`, error);
      socket.emit("chat_error", { message: "Failed to leave chat" });
    }
  });

  socket.on("send_message", (data: unknown) => {
    try {
      if (!validateMessage(data)) {
        socket.emit("chat_error", { message: "Invalid message format" });
        return;
      }

      const { message } = data;
      io.to(String(message.chatId)).emit("receive_message", message);
      console.log(`📨 Message sent in chat ${message.chatId} by user ${message.sender.id}`);
    } catch (error) {
      console.error("Error sending message:", error);
      socket.emit("chat_error", { message: "Failed to send message" });
    }
  });

  socket.on("disconnect", (reason: string) => {
    console.log(`❌ User disconnected: ${socket.id} (reason: ${reason})`);
  });

  socket.on("error", (error: Error) => {
    console.error(`Socket error for ${socket.id}:`, error);
  });
});

export default server;
