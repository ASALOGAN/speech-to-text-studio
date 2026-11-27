# Speech To Text Studio V1 Requirements

## Objective

Build a web application that allows users to compare Browser Speech Recognition with OpenAI Transcription models.

---

## Supported Engines

### Browser STT

Technology:

* Web Speech API

Capabilities:

* Real-time speech recognition
* Live transcript generation

Limitations:

* Browser dependent
* Lower accuracy
* No audio file upload

---

### OpenAI GPT-4o Mini Transcribe

Capabilities:

* Audio file transcription
* Lower cost transcription

Estimated Cost:

* Approximately $0.003 per minute

---

### OpenAI GPT-4o Transcribe

Capabilities:

* High accuracy transcription
* Better punctuation
* Better multilingual support

Estimated Cost:

* Approximately $0.006 per minute

---

## Functional Requirements

### Browser Transcription

* Start recording
* Stop recording
* Live transcript
* Copy transcript
* Clear transcript
* Word count
* Character count

### OpenAI Transcription

* Select transcription model
* Upload audio file
* Estimate transcription cost
* Submit transcription request
* View transcript
* Copy transcript
* Download transcript

### Comparison

* Engine comparison
* Pricing comparison
* Use case recommendations
* FAQ

---

## Non-Functional Requirements

* Responsive UI
* Mobile support
* TypeScript
* Fast loading
* Accessible UI
