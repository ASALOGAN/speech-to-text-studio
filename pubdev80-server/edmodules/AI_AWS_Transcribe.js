const auth = require("../authorize");
const utils = require("../utils");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const {
  TranscribeStreamingClient,
  StartStreamTranscriptionCommand,
} = require("@aws-sdk/client-transcribe-streaming");

const uploadDir = path.join(
  __dirname,
  "../../public/react/ahmed/aws-transcribe-demo/uploads",
);

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const transcribeSessions = new Map();

// Create a new Transcribe session
exports.createSession = async (req, res) => {
  try {
    if (!auth.checkAuthAndSendError(req, res)) return;
    if (!auth.isTeam(req)) return utils.sendError(res, "Not authorized");

    const sessionId = crypto.randomUUID();

    const session = {
      sessionId,

      userid: req.session.user.userid,
      email: req.session.user.email,
      fullName: req.session.user.full_name,

      status: "created",

      createdAt: Date.now(),
      stoppedAt: null,

      transcript: "",

      websocket: null,
      awsStream: null,

      connected: false,
      lastActivity: null,
      bytesReceived: 0,
      messagesReceived: 0,

      audioFile: null,
      audioWriteStream: null,
    };

    transcribeSessions.set(sessionId, session);

    utils.log(
      `[AWS_TRANSCRIBE] Session Created | User: ${session.userid} | Session: ${sessionId}`,
    );

    return res.json({
      success: true,
      sessionId,
      userid: session.userid,
      status: session.status,
    });
  } catch (error) {
    console.error("[AWS_TRANSCRIBE] createSession Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get session by id
exports.getSession = async (req, res) => {
  try {
    if (!auth.checkAuthAndSendError(req, res)) return;
    if (!auth.isTeam(req)) return utils.sendError(res, "Not authorized");

    const { sessionId } = req.params;

    const session = transcribeSessions.get(sessionId);

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Session not found",
      });
    }

    return res.json({
      success: true,
      session,
    });
  } catch (error) {
    console.error("[AWS_TRANSCRIBE] getSession Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Stop session
exports.stopSession = async (req, res) => {
  try {
    if (!auth.checkAuthAndSendError(req, res)) return;
    if (!auth.isTeam(req)) return utils.sendError(res, "Not authorized");

    const { sessionId } = req.params;

    const session = transcribeSessions.get(sessionId);

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Session not found",
      });
    }

    session.status = "stopped";
    session.connected = false;
    session.websocket = null;
    session.stoppedAt = Date.now();
    session.lastActivity = Date.now();

    utils.log(
      `[AWS_TRANSCRIBE] Session Stopped | User: ${session.userid} | Session: ${sessionId}`,
    );

    return res.json({
      success: true,
      session,
    });
  } catch (error) {
    console.error("[AWS_TRANSCRIBE] stopSession Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Internal helper
// Used later by WebSocket handlers and AWS stream handlers

exports.getTranscribeSession = (sessionId) => {
  return transcribeSessions.get(sessionId);
};

// Internal helper
// Used later when cleaning up sessions

exports.deleteTranscribeSession = (sessionId) => {
  return transcribeSessions.delete(sessionId);
};

// Debug endpoint
exports.listSessions = async (req, res) => {
  try {
    if (!auth.checkAuthAndSendError(req, res)) return;
    if (!auth.isTeam(req)) return utils.sendError(res, "Not authorized");

    return res.json({
      success: true,
      count: transcribeSessions.size,
      sessions: [...transcribeSessions.values()],
    });
  } catch (error) {
    console.error("[AWS_TRANSCRIBE] listSessions Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.downloadAudio = async (req, res) => {
  try {
    const { sessionId } = req.params;

    const filePath = path.join(uploadDir, `${sessionId}.wav`);

    utils.log(`[AWS_TRANSCRIBE] Download Request | File: ${filePath}`);

    if (!fs.existsSync(filePath)) {
      return res.status(404).json({
        success: false,
        message: "Audio file not found",
      });
    }

    return res.download(filePath, `${sessionId}.wav`);
  } catch (error) {
    console.error("[AWS_TRANSCRIBE] downloadAudio Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

exports.websocketConnection = async (ws, req) => {
  try {
    if (!auth.checkAuthAndSendError(req, req.res)) {
      ws.close();
      return;
    }

    const { sessionId } = req.query;

    if (!sessionId) {
      utils.log("[AWS_TRANSCRIBE] Missing sessionId");
      ws.close();
      return;
    }

    const session = transcribeSessions.get(sessionId);

    if (!session) {
      utils.log(`[AWS_TRANSCRIBE] Session Not Found | ${sessionId}`);
      ws.close();
      return;
    }

    const audioFile = path.join(uploadDir, `${sessionId}.wav`);

    session.audioFile = audioFile;
    session.audioWriteStream = fs.createWriteStream(audioFile);

    // Reserve space for the 44-byte WAV header.
    // We'll overwrite this header when recording finishes.
    session.audioWriteStream.write(Buffer.alloc(44));

    session.audioWriteStream.on("error", (err) => {
      console.error("[AWS_TRANSCRIBE] File Write Error:", err);
    });

    utils.log(`[AWS_TRANSCRIBE] Recording PCM -> ${audioFile}`);

    session.websocket = ws;
    session.connected = true;
    session.lastActivity = Date.now();

    utils.log(
      `[AWS_TRANSCRIBE] WebSocket Connected | User: ${session.userid} | Session: ${sessionId}`,
    );

    ws.send(
      JSON.stringify({
        type: "connected",
        sessionId,
      }),
    );

    ws.on("message", (message) => {
      session.lastActivity = Date.now();
      session.messagesReceived++;
      session.bytesReceived += message.length;

      // Save PCM to disk
      if (session.audioWriteStream) {
        const ok = session.audioWriteStream.write(message);

        if (!ok) {
          utils.log(
            `[AWS_TRANSCRIBE] Write buffer full | Session: ${sessionId}`,
          );
        }
      }

      // utils.log(
      //   `[AWS_TRANSCRIBE] Session: ${sessionId} | Message: ${session.messagesReceived} | ${message.length} bytes`,
      // );

      if (ws.readyState === ws.OPEN) {
        ws.send(
          JSON.stringify({
            type: "ack",
            messageNumber: session.messagesReceived,
            totalBytes: session.bytesReceived,
          }),
        );
      }
    });

    ws.on("close", () => {
      session.connected = false;
      session.websocket = null;
      session.lastActivity = Date.now();

      if (session.audioWriteStream) {
        const writeStream = session.audioWriteStream;
        session.audioWriteStream = null;

        writeStream.end(() => {
          try {
            if (!fs.existsSync(session.audioFile)) {
              utils.log(
                `[AWS_TRANSCRIBE] WAV File Missing | ${session.audioFile}`,
              );
              return;
            }

            const stats = fs.statSync(session.audioFile);

            // Total PCM data size (subtract the reserved 44-byte header)
            const dataSize = stats.size - 44;

            const header = Buffer.alloc(44);

            // RIFF
            header.write("RIFF", 0);

            // File size - 8
            header.writeUInt32LE(36 + dataSize, 4);

            // WAVE
            header.write("WAVE", 8);

            // fmt chunk
            header.write("fmt ", 12);
            header.writeUInt32LE(16, 16); // PCM header size
            header.writeUInt16LE(1, 20); // PCM format
            header.writeUInt16LE(1, 22); // Mono
            header.writeUInt32LE(16000, 24); // Sample rate
            header.writeUInt32LE(16000 * 2, 28); // Byte rate
            header.writeUInt16LE(2, 32); // Block align
            header.writeUInt16LE(16, 34); // Bits per sample

            // data chunk
            header.write("data", 36);
            header.writeUInt32LE(dataSize, 40);

            const fd = fs.openSync(session.audioFile, "r+");

            fs.writeSync(fd, header, 0, 44, 0);

            fs.closeSync(fd);

            session.audioInfo = {
              bytes: dataSize,
              sampleRate: 16000,
              channels: 1,
              bitsPerSample: 16,
              format: "wav",
              finishedAt: Date.now(),
            };

            utils.log(
              `[AWS_TRANSCRIBE] WAV File Finalized | ${session.audioFile} | ${dataSize} bytes`,
            );
          } catch (err) {
            console.error("[AWS_TRANSCRIBE] Error finalizing WAV file:", err);
          }
        });
      }

      utils.log(`[AWS_TRANSCRIBE] WebSocket Closed | Session: ${sessionId}`);
    });

    ws.on("error", (error) => {
      console.error("[AWS_TRANSCRIBE] WebSocket Error:", error);

      if (session.audioWriteStream) {
        session.audioWriteStream.destroy(error);
      }
    });
  } catch (error) {
    console.error("[AWS_TRANSCRIBE] websocketConnection Error:", error);

    try {
      ws.close();
    } catch {}
  }
};
