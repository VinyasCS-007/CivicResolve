# Technical Writeup: CivicResolve

## AI Service Architecture (`geminiService.ts`)

The application's intelligence is centralized in the `geminiService.ts` module, which interacts with the Google GenAI SDK.

### 1. The Reasoning Pipeline
The `analyzeDocument` and `analyzeComplaintText` functions implement a "Chain of Thought" process via System Instructions:
1.  **Identify Adversary**: Classifies the entity (Govt, Corp, Individual).
2.  **Find Leverage**: Maps the issue to specific Indian Acts (e.g., *Motor Vehicles Act, 1988*).
3.  **Determine Escalation**: Generates a 3-level strategy (Amicable -> Formal -> Legal).

```typescript
// Example config showing the schema enforcement
config: {
  responseSchema: {
    type: Type.OBJECT,
    properties: {
      summary: { type: Type.STRING },
      draft: { type: Type.STRING },
      escalation: { ... } // Enforces structured output for UI rendering
    }
  }
}
```

### 2. Multimodal Input Processing
We use `gemini-3-pro-preview` for its superior vision capabilities.
- **Rental Agreements**: The AI parses dense legal text from photos to extract lease expiry dates for Section 106 notices.
- **Civic Issues**: The AI analyzes photos of street issues to auto-generate titles and descriptions for petitions.

### 3. Tool Use & Grounding
- **Google Maps**: In the `Community` module, coordinates from the browser's Geolocation API are passed to the model with the `googleMaps` tool enabled. The model "reverse geocodes" this to finding the administrative jurisdiction (Ward/Zone).
- **Google Search**: Used during document analysis to verify if specific fine amounts or sections have been amended recently.

### 4. Live API (Voice Assistant)
The `VoiceAssistant` component establishes a WebSocket connection using `ai.live.connect`.
- **Model**: `gemini-2.5-flash-native-audio-preview-09-2025`.
- **Modality**: `Modality.AUDIO` for low-latency, natural conversational capability, allowing illiterate users to access legal aid via voice.

### 5. Voice Complaint Analysis
Users can record complaints via `navigator.mediaDevices.getUserMedia`.
1.  **Transcription**: The audio is transcribed using `gemini-2.5-flash`.
2.  **Generation**: The text is fed into `analyzeComplaintText` (Gemini 3 Pro) to generate structured legal drafts.