/**
 * SWAP backend — server entrypoint (Phase 1 scaffolding).
 *
 * Creates the HTTP server, attaches Socket.IO and listens on `env.PORT`.
 * This is Phase 1 scaffolding: routes are stubs and no business logic runs yet.
 */
import { createServer } from "node:http";
import { app } from "./app";
import { env } from "./config/env";
import { initSockets } from "./sockets";
import { logger } from "./utils/logger";

const server = createServer(app);

// Attach the (Phase 5 stubbed) realtime layer.
initSockets(server);

server.listen(env.PORT, () => {
  logger.info(`SWAP backend listening on http://localhost:${env.PORT}`);
});

/** Close the server and exit, forcing an exit if connections do not drain. */
function shutdown(signal: NodeJS.Signals): void {
  logger.info({ signal }, "shutting down gracefully");
  server.close(() => {
    process.exit(0);
  });
  // Safety net: force exit if open connections hold the process.
  setTimeout(() => process.exit(1), 10_000).unref();
}

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);
