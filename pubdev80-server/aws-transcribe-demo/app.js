const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");

const statusElement = document.getElementById("status");
const statusText = document.getElementById("statusText");

const transcriptElement = document.getElementById("transcript");

let mediaStream = null;
let currentSession = null;
let websocket = null;
let audioContext = null;
let audioSource = null;
let workletNode = null;

const createSession = async () => {
  const response = await fetch("/api/edcite/aws-transcribe/session/start", {
    method: "POST",
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  const data = await response.json();

  if (!data.success) {
    throw new Error(data.message || "Failed to create session");
  }

  currentSession = {
    sessionId: data.sessionId,
    userid: data.userid,
    status: data.status,
  };

  console.log("[AWS_TRANSCRIBE] Session Created", currentSession);

  return currentSession;
};

const stopSession = async () => {
  if (!currentSession) return;

  try {
    await fetch(
      `/api/edcite/aws-transcribe/session/${currentSession.sessionId}/stop`,
      {
        method: "POST",
        credentials: "include",
      },
    );

    console.log("[AWS_TRANSCRIBE] Session Stopped", currentSession.sessionId);
  } catch (error) {
    console.error(error);
  }

  currentSession = null;
};

const connectWebSocket = () => {
  return new Promise((resolve, reject) => {
    const protocol = location.protocol === "https:" ? "wss" : "ws";

    websocket = new WebSocket(
      `${protocol}://${location.host}/api/edcite/aws-transcribe/ws?sessionId=${currentSession.sessionId}`,
    );

    websocket.onopen = () => {
      console.log("[AWS_TRANSCRIBE] WebSocket Connected");

      resolve();
    };

    websocket.onmessage = (event) => {
      const message = JSON.parse(event.data);

      console.log("[AWS_TRANSCRIBE] WS Message", message);
    };

    websocket.onerror = (error) => {
      console.error("[AWS_TRANSCRIBE] WebSocket Error", error);

      reject(error);
    };

    websocket.onclose = () => {
      console.log("[AWS_TRANSCRIBE] WebSocket Closed");
    };
  });
};

const setStatus = (type, text) => {
  statusElement.className = type ? `status-${type}` : "status-idle";

  statusText.textContent = text;
};

const startRecording = async () => {
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error("Microphone access is not supported in this browser");
    }

    startBtn.disabled = true;

    console.log("Secure Context:", window.isSecureContext);

    console.log("MediaDevices:", navigator.mediaDevices);

    setStatus("connected", "Creating session...");

    await createSession();

    setStatus("connected", "Connecting WebSocket...");

    await connectWebSocket();

    setStatus("connected", "Requesting microphone access...");

    mediaStream = await navigator.mediaDevices.getUserMedia({
      audio: true,
    });

    audioContext = new AudioContext({
      sampleRate: 16000,
    });

    await audioContext.resume();

    await audioContext.audioWorklet.addModule("./pcm-processor.js");

    audioSource = audioContext.createMediaStreamSource(mediaStream);

    workletNode = new AudioWorkletNode(audioContext, "pcm-processor");

    audioSource.connect(workletNode);

    // Don't connect to speakers
    const silentGain = audioContext.createGain();

    silentGain.gain.value = 0;

    workletNode.connect(silentGain);
    silentGain.connect(audioContext.destination);

    workletNode.port.onmessage = ({ data }) => {
     if (
       websocket &&
       websocket.readyState === WebSocket.OPEN &&
       audioContext &&
       audioContext.state === "running"
     ) {
       websocket.send(convertFloat32ToPCM(data));
     }
    };

    setStatus("recording", "Recording");

    stopBtn.disabled = false;

    transcriptElement.classList.remove("placeholder");

    transcriptElement.textContent =
      "Streaming microphone audio to server...\n\n" +
      `Session: ${currentSession.sessionId}\n` +
      "Waiting for transcript...";
  } catch (error) {
    console.error(error);

    if (currentSession) {
      await stopSession();
    }

    startBtn.disabled = false;
    stopBtn.disabled = true;

    setStatus("error", error.message);
  }
};

const stopRecording = async () => {
  try {
    if (audioContext) {
      await audioContext.close();
    }

    if (audioSource) {
      audioSource.disconnect();
    }

    if (workletNode) {
      workletNode.disconnect();
    }

    audioContext = null;
    audioSource = null;
    workletNode = null;

    if (mediaStream) {
      mediaStream.getTracks().forEach((track) => track.stop());
    }

    mediaStream = null;

    if (websocket) {
      await new Promise((resolve) => {
        websocket.onclose = () => {
          console.log("[AWS_TRANSCRIBE] WebSocket Closed");
          resolve();
        };

        websocket.close();
      });

      websocket = null;
    }

    await stopSession();

    transcriptElement.classList.add("placeholder");

    transcriptElement.textContent = "Waiting for recording...";
  } catch (error) {
    console.error(error);
  }

  startBtn.disabled = false;
  stopBtn.disabled = true;

  setStatus("idle", "Idle");
};

const convertFloat32ToPCM = (float32Array) => {
  const buffer = new ArrayBuffer(float32Array.length * 2);

  const view = new DataView(buffer);

  let offset = 0;

  for (let i = 0; i < float32Array.length; i++) {
    let sample = Math.max(-1, Math.min(1, float32Array[i]));

    view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);

    offset += 2;
  }

  return buffer;
};

startBtn.addEventListener("click", startRecording);

stopBtn.addEventListener("click", stopRecording);

setStatus("idle", "Idle");
