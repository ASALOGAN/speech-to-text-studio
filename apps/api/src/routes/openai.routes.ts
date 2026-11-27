import { Router } from "express";

import { transcribe } from "../controllers/openai.controller.js";
import upload from "../middleware/upload.middleware.js";

const router = Router();

router.post("/transcribe", upload.single("file"), transcribe);

export default router;
