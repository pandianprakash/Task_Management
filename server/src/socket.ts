import { Server, Socket } from "socket.io";
import Redis from "ioredis";
import { RedisSessionStore } from "@src/sessionStore";
import { NextFunction } from "express";
import dotenv from "dotenv";
dotenv.config();

interface ISocket extends Socket {
  sessionID?: string;
  userID?: string;
  username?: string;
}

export function setupSocket(httpServer: any): Server {
  let redisClient: Redis | null = null;
  let adapter: any = undefined;
  let sessionStore: any;

  // Enable Redis only if explicitly set
  if (process.env.USE_REDIS === "true") {
    redisClient =
      process.env.NODE_ENV === "development"
        ? new Redis({ port: 6379, host: "127.0.0.1" })
        : new Redis(process.env.REDIS_HOST || "");

    adapter = require("socket.io-redis")({
      pubClient: redisClient,
      subClient: redisClient.duplicate(),
    });

    sessionStore = new RedisSessionStore(redisClient);
    console.log("✅ Redis adapter enabled");
  } else {
    // fallback to in-memory session store if Redis is not enabled
    sessionStore = new Map<string, any>();
    console.log("⚠️ Running without Redis adapter (in-memory session store)");
  }

  const io = require("socket.io")(httpServer, {
    cors: {
      origin:
        process.env.NODE_ENV === "production"
          ? "https://tasks-manager-io.netlify.app"
          : "http://localhost:5173",
    },
    adapter,
  });

  /** Socket IO implementation */
  io.use(async (socket: ISocket, next: NextFunction) => {
    const sessionID = socket.handshake.auth.sessionID;

    if (sessionID) {
      const session = redisClient
        ? await (sessionStore as RedisSessionStore).findSession(sessionID)
        : (sessionStore as Map<string, any>).get(sessionID);

      if (session) {
        socket.sessionID = sessionID;
        socket.userID = session.userID;
        return next();
      }
    }

    const userID = socket.handshake.auth.userID;
    if (!userID) return next(new Error("invalid user ID"));

    socket.userID = userID;
    socket.sessionID = userID;
    next();
  });

  io.on("connection", async (socket: ISocket) => {
    // persist session
    if (redisClient) {
      (sessionStore as RedisSessionStore).saveSession(socket.sessionID!, {
        userID: socket.userID,
        connected: true,
      });
    } else {
      (sessionStore as Map<string, any>).set(socket.sessionID!, {
        userID: socket.userID,
        connected: true,
      });
    }

    // emit session details
    socket.emit("session", {
      sessionID: socket.sessionID,
      userID: socket.userID,
    });

    // join the "userID" room
    socket.join(socket.userID!);

    // fetch existing users
    const users: any[] = [];
    const sessions = redisClient
      ? await (sessionStore as RedisSessionStore).findAllSessions()
      : Array.from((sessionStore as Map<string, any>).values());

    sessions.forEach((session) => {
      users.push({
        userID: session.userID,
        connected: session.connected,
      });
    });

    socket.emit("users", users);

    // notify existing users
    socket.broadcast.emit("user connected", {
      userID: socket.userID,
      connected: true,
    });

    // forward the private message to the right recipient
    socket.on("private message", (data) => {
      socket.to(data.receiver._id).emit("private message", data);
    });

    // notify users upon disconnection
    socket.on("disconnect", async () => {
      const matchingSockets = await io.in(socket.userID!).allSockets();
      const isDisconnected = matchingSockets.size === 0;

      if (isDisconnected) {
        // notify other users
        socket.broadcast.emit("user disconnected", socket.userID);

        if (redisClient) {
          (sessionStore as RedisSessionStore).saveSession(socket.sessionID!, {
            userID: socket.userID,
            connected: false,
          });
        } else {
          (sessionStore as Map<string, any>).set(socket.sessionID!, {
            userID: socket.userID,
            connected: false,
          });
        }
      }
    });
  });

  return io;
}
