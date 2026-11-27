import dotenv from "dotenv";
import app from "./app.js";

dotenv.config();

const PORT = Number(process.env.PORT) || 5000;

app.listen(PORT, () => {
  console.log("----------------------------------------");
  console.log("Speech To Text Studio API");
  console.log(`Port: ${PORT}`);
  console.log(`Application: http://localhost:${PORT}`);
  console.log(`Health Check: http://localhost:${PORT}/api/health`);
  console.log("----------------------------------------");
});
