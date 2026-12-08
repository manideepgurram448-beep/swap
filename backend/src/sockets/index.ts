/**
 * SWAP backend — Socket.IO initialisation (Phase 5, stubbed in Phase 1).
 *
 * No realtime logic is implemented yet. The connection auth middleware is a
 * clearly-marked Phase 5 stub: it rejects anonymous sockets and returns a
 * NOT_IMPLEMENTED error until token verification (firebase-admin) is added.
 */
import type { Server as HttpServer } from "node:http";
import { Server } from "socket.io";
import { env } from "../config/env";
import { logger } from "../utils/logger";

let io: Server | null = null;

/** Create and attach the Socket.IO server to the given HTTP server. */
export function initSockets(httpServer: HttpServer): Server {
  io = new Server(httpServer, {
    cors: { origin: env.CORS_ORIGIN, credentials: true },
  });

  // --- Phase 5 stub: socket authentication -------------------------------
  // Phase 5 will verify the Firebase ID token sent in `handshake.auth.token`
  // and attach the resolved identity to `socket.data.user`.
  io.use((socket, next) => {
    const token = (socket.handshake.auth as { token?: string } | undefined)?.token;
    if (!token) {
      next(new Error("UNAUTHENTICATED"));
      return;
    }
    next(new Error("NOT_IMPLEMENTED"));
  });

  // --- Connection handler (placeholders only) ----------------------------
  io.on("connection", (socket) => {
    logger.info({ socketId: socket.id }, "socket connected (Phase 5 placeholder)");

    // TODO (Phase 5): typing indicators — socket.on("typing", ...)
    // TODO (Phase 5): read receipts — socket.on("message:read", ...)
    // TODO (Phase 5): message delivery — socket.on("message:send", ...)
  });

  return io;
}

/** Access the shared Socket.IO server (throws if not initialised yet). */
export function getIO(): Server {
  if (!io) {
    throw new Error("Socket.IO has not been initialised — call initSockets() first.");
  }
  return io;
}
