/**
 * Routes for AI Services, AI Grading, AI Reports, AI Question Creator,
 * AI Calibration Lab, AWS Transcribe, and AI Authorization Modules.
 *
 * Modules:
 *   - AI S3 Service (System Prompts)
 *   - AI Grading Storage
 *   - AI-Assisted Grader (AWS Bedrock)
 *   - Single Assignment AI Reports
 *   - AI Question Creator
 *   - AI Grader Calibration Lab
 *   - AWS Transcribe (Speech-to-Text)
 *   - AI Authorization Management
 *   - AI React Application Static Routes
 *
 * Author: Ahmed Shoieb Aqhtar
 * Created: 9th June 2026
 * Updated: 23rd June 2026
 *
 * Location:
 *   /routes/teacher/AI.js
 */

module.exports = (app) => {
  const express = require("express");
  const path = require("path");

  // -------------------------------------------------------------------------------------------------------------
  // --- AI S3 Service System Prompts Module ---
  const systemPrompts = require("../../edmodules/teacher/aiS3Service");

  // Endpoint to Insert a new AI Grader System Prompt
  app.post(
    "/api/edcite/insertAIGraderSystemPrompt",
    systemPrompts.insertAIGraderSystemPrompt,
  );

  // Endpoint to Insert a new AI Question Creator System Prompt
  app.post(
    "/api/edcite/insertQCreatorSystemPrompt",
    systemPrompts.insertQCreatorSystemPrompt,
  );

  // Endpoint to Update existing System Prompt
  app.put("/api/edcite/updateSystemPrompt", systemPrompts.updateSystemPrompt);

  // Endpoint to Fetch all System Prompts
  app.get(
    "/api/edcite/fetchAllSystemPrompts",
    systemPrompts.fetchAllSystemPrompts,
  );

  // Endpoint to Delete a System Prompt by ID
  app.delete(
    "/api/edcite/deleteSystemPrompt",
    systemPrompts.deleteSystemPrompt,
  );

  // -------------------------------------------------------------------------------------------------------------
  // --- AI Grading Storage Module ---
  const aiGradingStorage = require("../../edmodules/teacher/aiGradingStorage");

  // Endpoint to check and fetch AI grading data
  app.post("/api/edcite/checkAIGrading", aiGradingStorage.checkAIGrading);

  // Endpoint to store AI graded data
  app.post("/api/edcite/storeGradedData", aiGradingStorage.storeAIGradedData);

  // Endpoint for updating AI graded data
  app.post(
    "/api/edcite/updateAIGradedData",
    aiGradingStorage.updateAIGradedData,
  );

  // Endpoint for logging Apply AI-Assisted Grading audit
  app.post(
    "/api/edcite/applyAIGradingAudit",
    aiGradingStorage.logApplyAIGradingAudit,
  );

  // --- AI-Assisted Grader Endpoint ---
  // Import the AIAssistedGrader module which contains the main logic for the AI grading endpoint.
  const AIGrader = require("../../edmodules/teacher/aiAssistedGrader");
  app.post("/api/edcite/ai-assisted-grader", AIGrader.aiAssistedGrader);

  // -------------------------------------------------------------------------------------------------------------
  // --- Static Routes for AIGrader Apps ---
  app.use(
    "/AI-Grader/",
    express.static(path.join(__dirname, "../../public/react/ahmed/AIGrader")),
  );

  app.use(
    "/NHA/Pilot-AI-Grader/",
    express.static(
      path.join(__dirname, "../../public/react/ahmed/nha-pilot/PilotAIGrader"),
    ),
  );

  // -------------------------------------------------------------------------------------------------------------
  // --- Single Assignment AI Graded Reports Module ---
  const AIReports = require("../../edmodules/teacher/AIReports");

  // Endpoint to get AI Student Report Entries
  app.post(
    "/api/edcite/ai-reports/student-entries",
    AIReports.getStudentEntries,
  ); // to be commented on edtest80

  // Endpoint to get Class & Student Mapping Data
  app.post(
    "/api/edcite/ai-reports/class-student-mapping",
    AIReports.getClassStudentMapping,
  ); // to be commented on edtest80

  // Endpoint to get AI & Manual Grading Rows
  app.post("/api/edcite/ai-reports/grading-rows", AIReports.getGradingRows); // to be commented on edtest80

  // Endpoint to get AI Grading Feedback
  app.post(
    "/api/edcite/ai-reports/grading-feedback",
    AIReports.getGradingFeedback,
  ); // to be commented on edtest80

  // Endpoint to get Classes Index Metadata
  app.post("/api/edcite/ai-reports/classes-index", AIReports.getClassesIndex); // to be commented on edtest80

  // Endpoint to get Student Scores
  app.post("/api/edcite/ai-reports/student-scores", AIReports.getStudentScores); // to be commented on edtest80

  // --- Static Routes for Single Assignment AIGraded Reports Apps ---

  // Serve Teacher Side Single Assignment AI Report
  app.use(
    "/AI-Reports",
    express.static(
      path.join(__dirname, "../../public/react/ahmed/TSSAAIReportV2"),
    ),
  ); // to be commented on edtest80

  // Serve Admin Side Single Assignment AI Report
  app.use(
    "/Admin-AI-Reports",
    express.static(
      path.join(__dirname, "../../public/react/ahmed/ASSAAIReportV2"),
    ),
  ); // to be commented on edtest80

  // Serve Admin Side Single Assignment AI Report (NHA Pilot Report)
  app.use(
    "/Pilot-Admin-AI-Reports",
    express.static(
      path.join(__dirname, "../../public/react/ahmed/Pilot_ASSAAIReportV3"),
    ),
  ); // to be commented on edtest80

  // Serve the AI Question Creator
  app.get("/Edcite-AI-Question-Creator", (req, res) => {
    res.sendFile(path.join(__dirname, "../../public/dev/v4apps/EAIQ9.html"));
  }); // to be commented on edtest80

  // -------------------------------------------------------------------------------------------------------------
  // --- AI Grader Calibration Lab ---
  const aiCalibrationLab = require("../../edmodules/temp/aiCalibrationLab");

  app.get(
    "/api/edcite/calibration-lab-bootstrap",
    aiCalibrationLab.getCalibrationBootstrapData,
  );

  app.post(
    "/api/edcite/calibration-lab-ai-grade",
    aiCalibrationLab.handleCalibrationLabRequest,
  );

  // -------------------------------------------------------------------------------------------------------------
  // --- AI Question Creator Module ---
  //const EAIQC = require("../../edmodules/temp/EAIQCreator"); // to be commented on edtest80
  let EAIQC;

  try {
    EAIQC = require("../../edmodules/temp/EAIQCreator");
    console.log("EAIQC loaded successfully");
  } catch (err) {
    console.error("EAIQC failed to load:", err);
  }

  app.post("/api/edcite/generateNewQEQ", EAIQC.generateNewQEQ); // to be commented on edtest80

  app.post("/api/edcite/generateNewQLQ", EAIQC.generateNewQLQ); // to be commented on edtest80
  app.post("/api/edcite/judgeItem", EAIQC.judgeItem); // to be commented on edtest80

  // -------------------------------------------------------------------------------------------------------------
  // --- AI AWS Transcribe STT (Speach To Text) ---
  const AI_AWS_Transcribe = require("../../edmodules/temp/AI_AWS_Transcribe");

  app.ws(
    "/api/edcite/aws-transcribe/ws",
    AI_AWS_Transcribe.websocketConnection,
  );

  app.post(
    "/api/edcite/aws-transcribe/session/start",
    AI_AWS_Transcribe.createSession,
  );

  app.get(
    "/api/edcite/aws-transcribe/session/:sessionId",
    AI_AWS_Transcribe.getSession,
  );

  app.post(
    "/api/edcite/aws-transcribe/session/:sessionId/stop",
    AI_AWS_Transcribe.stopSession,
  );

  app.get(
    "/api/edcite/aws-transcribe/sessions",
    AI_AWS_Transcribe.listSessions,
  );

  app.get(
    "/api/edcite/aws-transcribe/audio/:sessionId",
    AI_AWS_Transcribe.downloadAudio,
  );

  app.use(
    "/AI-AWS-Transcribe",
    express.static(
      path.join(__dirname, "../../public/react/ahmed/aws-transcribe-demo"),
    ),
  );

  // -------------------------------------------------------------------------------------------------------------
  // --- AI Authorize Module ---
  const AIauthorizedData = require("../../edmodules/temp/AI_authoring");

  app.get(
    "/api/edcite/fetchAIAuthData",
    AIauthorizedData.fetchAIauthorizedData,
  );
  app.get("/teacher/fetchMastersID", AIauthorizedData.fetchMastersIDs);
  app.get("/teacher/fetchTeachersData", AIauthorizedData.fetchTeachersData);
  app.get(
    "/teacher/fetchTeacherGroupsData",
    AIauthorizedData.fetchTeacherGroupsData,
  );
  app.post("/teacher/ftAiAuth", AIauthorizedData.ftAiAuth);
  app.post("/teacher/addNewAccess", AIauthorizedData.addNewAccess);
  app.post("/teacher/addNewAccessBulk", AIauthorizedData.addNewAccessBulk);
  app.post("/teacher/toggleStatus", AIauthorizedData.toggleStatus);
  app.post("/teacher/deleteRecord", AIauthorizedData.deleteRecord);
  app.post(
    "/teacher/addNewAccessSchoollevel",
    AIauthorizedData.addNewAccessSchoollevel,
  );
  app.post(
    "/teacher/addNewAccessSchoollevelBulk",
    AIauthorizedData.addNewAccessSchoollevelBulk,
  );
  app.post("/teacher/delete", AIauthorizedData.delete);
};
