import express from "express"
import { config } from "./config";
import { connectDb } from "./config/db";
import nodeRouter from "./routes/node.routes";
import { handleError } from "./middlewares/error.middleware";

const app = express();

// middlewares
app.use(express.json())

// routes
app.use("api/v1/node", nodeRouter)

// error middleware
app.use(handleError)

const PORT = config.server.port;

async function startServer() {
   try {
      await connectDb();

      app.listen(PORT, () => {
         console.log(`Server started at port ${PORT}`);
      });
   } catch (error) {
      console.error("Failed to start server:", error);
      process.exit(1);
   }
}

startServer();
