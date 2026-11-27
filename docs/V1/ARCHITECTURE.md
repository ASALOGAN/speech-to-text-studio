# Speech To Text Studio V1 Architecture

## Overview

Speech To Text Studio V1 is a full-stack web application that allows users to compare Browser Speech Recognition and OpenAI Transcription models.

The system consists of:

* React Frontend
* Node.js API Server
* OpenAI API Integration

---

# High Level Architecture

```text
┌─────────────────────────┐
│     React Frontend      │
│     (Vite + TS)         │
└────────────┬────────────┘
             │
             │ HTTP/REST
             │
┌────────────▼────────────┐
│      Node API Server    │
│       (Express)         │
└────────────┬────────────┘
             │
             │ OpenAI SDK
             │
┌────────────▼────────────┐
│       OpenAI API        │
│  GPT-4o Transcribe      │
│  GPT-4o Mini Transcribe │
└─────────────────────────┘
```

---

# Application Architecture

## Browser STT Flow

Browser STT runs entirely on the client.

```text
User
  │
  ▼
Microphone
  │
  ▼
Web Speech API
  │
  ▼
Live Transcript
  │
  ▼
React UI
```

Characteristics:

* No backend required
* No API cost
* Real-time transcription
* Browser dependent

---

## OpenAI Transcription Flow

Audio files are uploaded through the frontend and processed by the API server.

```text
User
  │
  ▼
Upload Audio File
  │
  ▼
React Frontend
  │
  ▼
Node API Server
  │
  ▼
OpenAI API
  │
  ▼
Transcript
  │
  ▼
React Frontend
```

Characteristics:

* Server-side processing
* Supports uploaded audio files
* Higher transcription accuracy
* Usage-based cost

---

# Frontend Architecture

## Technology Stack

* React
* TypeScript
* Vite
* Tailwind CSS
* React Router
* Motion
* Lucide Icons

---

## Frontend Folder Structure

```text
apps/web/
│
├── src/
│   │
│   ├── components/
│   │   │
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── MainLayout.tsx
│   │   │
│   │   ├── home/
│   │   │   ├── HeroSection.tsx
│   │   │   ├── FeaturesSection.tsx
│   │   │   ├── ComparisonOverviewSection.tsx
│   │   │   ├── ComparisonTableSection.tsx
│   │   │   ├── UseCasesSection.tsx
│   │   │   ├── FAQSection.tsx
│   │   │   └── CTASection.tsx
│   │
│   ├── pages/
│   │   │
│   │   ├── Home/
│   │   │   └── HomePage.tsx
│   │   │
│   │   ├── BrowserTranscription/
│   │   │   └── BrowserTranscriptionPage.tsx
│   │   │
│   │   ├── OpenAIWhisper/
│   │   │   └── OpenAIWhisperPage.tsx
│   │   │
│   │   ├── Comparison/
│   │   │   └── ComparisonPage.tsx
│   │   │
│   │   └── About/
│   │       └── AboutPage.tsx
│   │
│   ├── routes/
│   │   └── AppRouter.tsx
│   │
│   ├── services/
│   │   └── transcriptionService.ts
│   │
│   ├── types/
│   │   └── transcription.ts
│   │
│   ├── App.tsx
│   └── main.tsx
│
└── package.json
```

---

# Backend Architecture

## Technology Stack

* Node.js
* Express
* TypeScript
* OpenAI SDK

---

## Backend Folder Structure

```text
apps/api/
│
├── src/
│   │
│   ├── routes/
│   │   ├── health.routes.ts
│   │   └── transcription.routes.ts
│   │
│   ├── controllers/
│   │   └── transcription.controller.ts
│   │
│   ├── services/
│   │   └── openAITranscription.service.ts
│   │
│   ├── config/
│   │   └── openai.ts
│   │
│   ├── app.ts
│   └── server.ts
│
└── package.json
```

---

# API Design Overview

## Health Endpoint

```http
GET /api/health
```

Response:

```json
{
  "success": true,
  "message": "Speech To Text Studio API is running"
}
```

---

## Transcription Endpoint

```http
POST /api/transcriptions
```

Request:

```text
multipart/form-data
```

Fields:

```text
audioFile
model
```

Supported Models:

```text
gpt-4o-mini-transcribe
gpt-4o-transcribe
```

Response:

```json
{
  "success": true,
  "model": "gpt-4o-transcribe",
  "durationSeconds": 120,
  "estimatedCost": 0.012,
  "transcript": "..."
}
```

---

# Data Flow

## Browser STT

```text
Microphone
  ↓
Web Speech API
  ↓
React State
  ↓
UI
```

---

## OpenAI Transcription

```text
Audio File
  ↓
React Upload Form
  ↓
Express API
  ↓
OpenAI API
  ↓
Transcript
  ↓
React UI
```

---

# Version 1 Scope

Included:

* Browser STT
* GPT-4o Mini Transcribe
* GPT-4o Transcribe
* Cost Estimation
* Transcription History
* Comparison Center

Excluded:

* OpenAI Realtime API
* Text To Speech
* Voice Assistant
* Speech To Speech
* Live AI Agents

These features are planned for future versions.
