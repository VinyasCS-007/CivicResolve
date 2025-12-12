# CivicResolve: AI-Powered Legal & Civic Aid

## Project Overview
CivicResolve is a Progressive Web App (PWA) designed to democratize legal aid in India. It empowers citizens to resolve disputes with government bodies, corporations, and landlords without expensive legal counsel. The app uses a "Midnight & Porcelain" aesthetic to convey premium trust and efficiency.

## Key Features

### 1. Disputes (Legal & Admin)
- **Multimodal Analysis**: Users can upload images of Traffic Challans, Bills, or Bank Statements.
- **Voice Complaint**: Describe your issue verbally; AI transcribes and drafts a legal notice.
- **AI Reasoning**: The app identifies the specific violation (e.g., Deficiency of Service under CPA 2019) and the adversary.
- **Voice Assistant**: Powered by Gemini Live API, allowing users to verbally explain their grievance in real-time.
- **Output**: Generates a professional legal notice PDF and a 3-step Escalation Ladder.

### 2. Property (Housing)
- **Tenant vs. Owner Modes**: Tailored tools for both parties.
- **Section 106 Eviction**: Specialized workflow requiring Rental Agreement upload to draft legally sound eviction notices under the Transfer of Property Act, 1882.
- **Safety**: Built-in warnings against illegal actions like utility disconnection.

### 3. Community (Civic)
- **Locality Pulse**: Users report civic issues (potholes, garbage) using camera + geolocation.
- **Maps Grounding**: AI identifies the specific Municipal Ward/Zone.
- **Auto-Petition**: When a grievance gets 20 signatures, the app automatically drafts a formal letter to the Commissioner citing the RTI Act.

### 4. Assistant
- **Flash Lite Chat**: Instant legal queries answered by Gemini 2.5 Flash Lite.
- **Feedback**: Thumbs up/down mechanism for model fine-tuning.

## Gemini 3 Pro Integration
The application uses **gemini-3-pro-preview** as its core reasoning engine.
- **Why Pro?**: Indian bureaucratic documents (Challans, Leases) are complex. The 'Pro' model accurately extracts entities (Dates, Sections) and reasons about the "Leverage" (legal violation) better than smaller models.
- **Grounding**: The app uses Google Maps Grounding to validate locations for civic petitions and Google Search Grounding to ensure cited fines/laws are up-to-date.