
import app from "./app.js";
import { env } from "./config/env.js";
import { logger } from "./config/logger.js";
import {
  connectDatabase,
  disconnectDatabase,
} from "./config/database.js";

async function startServer() {
  try {
    await connectDatabase();

    const server = app.listen(env.PORT, () => {
      logger.info(
        `Kjaris Portfolio API ejecutandose en http://localhost:${env.PORT}`
      );
    });

    let shuttingDown = false;

    async function shutdown(signal: string) {
      if (shuttingDown) return;
      shuttingDown = true;

      logger.info(`Recibida senal ${signal}. Cerrando servidor...`);

      const timeout = setTimeout(() => {
        logger.error("Tiempo limite de cierre excedido");
        process.exit(1);
      }, 10000);

      timeout.unref();

      server.close(async (error) => {
        if (error) {
          logger.error(error, "Error cerrando servidor");
          process.exitCode = 1;
        }

        try {
          await disconnectDatabase();
          logger.info("Base de datos desconectada correctamente");
        } catch (dbError) {
          logger.error(dbError, "Error desconectando la base de datos");
          process.exitCode = 1;
        }

        clearTimeout(timeout);
      });
    }

    process.on("SIGINT", () => void shutdown("SIGINT"));
    process.on("SIGTERM", () => void shutdown("SIGTERM"));
  } catch (error) {
    logger.error(error, "No se pudo iniciar el servidor");
    await disconnectDatabase().catch(() => undefined);
    process.exitCode = 1;
  }
}

void startServer();
