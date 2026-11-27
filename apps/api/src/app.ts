import express from "express";
import path from "node:path";
import { fileURLToPath } from "node:url";
import healthRoutes from "./routes/health.routes.js";
import openaiRoutes from "./routes/openai.routes.js";

const app = express();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/health", healthRoutes);
app.use("/openai/api", openaiRoutes);

const frontendPath = path.resolve(__dirname, "../../web/SpeechToText-Studio");

console.log("Frontend Path:", frontendPath);

app.use(express.static(frontendPath));

app.get(/^(?!\/api).*/, (_request, response) => {
  response.sendFile(path.join(frontendPath, "index.html"));
});

export default app;
