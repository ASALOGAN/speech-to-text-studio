# Speech To Text Studio V1 API Design

## Overview

The Speech To Text Studio API provides endpoints for:

* Health monitoring
* Audio transcription
* Cost estimation
* Supported model discovery

Base URL:

```text
/api
```

---

# API Architecture

```text
React Frontend
      │
      ▼
Node.js Express API
      │
      ▼
OpenAI SDK
      │
      ▼
OpenAI Models
```

---

# Supported Models

## GPT-4o Mini Transcribe

Purpose:

* Low-cost transcription
* General audio transcription

Estimated Cost:

```text
$0.003 / minute
```

Model Identifier:

```text
gpt-4o-mini-transcribe
```

---

## GPT-4o Transcribe

Purpose:

* Higher accuracy transcription
* Better punctuation
* Better multilingual support

Estimated Cost:

```text
$0.006 / minute
```

Model Identifier:

```text
gpt-4o-transcribe
```

---

# Health Check

## Request

```http
GET /api/health
```

---

## Response

Status:

```http
200 OK
```

Body:

```json
{
  "success": true,
  "message": "Speech To Text Studio API is running",
  "timestamp": "2026-06-02T12:00:00.000Z"
}
```

---

# Supported Models Endpoint

## Request

```http
GET /api/transcriptions/models
```

---

## Response

Status:

```http
200 OK
```

Body:

```json
{
  "success": true,
  "models": [
    {
      "id": "gpt-4o-mini-transcribe",
      "name": "GPT-4o Mini Transcribe",
      "estimatedCostPerMinute": 0.003
    },
    {
      "id": "gpt-4o-transcribe",
      "name": "GPT-4o Transcribe",
      "estimatedCostPerMinute": 0.006
    }
  ]
}
```

---

# Cost Estimation

Allows the frontend to calculate transcription cost before processing.

## Request

```http
POST /api/transcriptions/estimate
```

Headers:

```http
Content-Type: application/json
```

Body:

```json
{
  "model": "gpt-4o-transcribe",
  "durationSeconds": 180
}
```

---

## Response

Status:

```http
200 OK
```

Body:

```json
{
  "success": true,
  "model": "gpt-4o-transcribe",
  "durationSeconds": 180,
  "durationMinutes": 3,
  "estimatedCost": 0.018
}
```

---

# Audio Transcription

Transcribes uploaded audio using the selected OpenAI model.

## Request

```http
POST /api/transcriptions
```

Headers:

```http
Content-Type: multipart/form-data
```

Form Fields:

| Field     | Type   | Required |
| --------- | ------ | -------- |
| audioFile | File   | Yes      |
| model     | String | Yes      |

Supported Models:

```text
gpt-4o-mini-transcribe
gpt-4o-transcribe
```

Supported File Types:

```text
mp3
wav
m4a
webm
mp4
mpeg
```

---

## Response

Status:

```http
200 OK
```

Body:

```json
{
  "success": true,
  "model": "gpt-4o-transcribe",
  "fileName": "meeting.mp3",
  "durationSeconds": 120,
  "estimatedCost": 0.012,
  "transcript": "Hello everyone, welcome to today's meeting..."
}
```

---

# Error Response

All endpoints should follow a consistent error format.

Status:

```http
400 Bad Request
```

Body:

```json
{
  "success": false,
  "message": "Invalid transcription model."
}
```

---

Status:

```http
500 Internal Server Error
```

Body:

```json
{
  "success": false,
  "message": "An unexpected error occurred."
}
```

---

# Frontend Service Layer

## transcriptionService.ts

Methods:

```ts
getSupportedModels()

estimateCost(model, durationSeconds)

transcribeAudio(formData)
```

---

# Future API Endpoints (V2)

Planned:

```http
POST /api/realtime/session
```

Purpose:

* OpenAI Realtime API

---

# Future API Endpoints (V3)

Planned:

```http
POST /api/text-to-speech
```

Purpose:

* Generate speech from text

```http
POST /api/voice-assistant
```

Purpose:

* Speech-to-Speech AI Assistant

```
```
