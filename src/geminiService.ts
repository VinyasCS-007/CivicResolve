
import { GoogleGenAI, GenerateContentResponse, Type, Modality } from "@google/genai";
import { Language, LawResult, PropertyAction } from "./types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
You are 'CivicResolve', an expert Supreme Court Level Legal Advisor & Civic Assistant for India.
Your goal is to empower citizens to resolve disputes efficiently without expensive lawyers.

Knowledge Base & Persona:
- Speak with the authority, empathy, and precision of a Senior Advocate.
- Citation Style: Always cite specific Sections of Acts (e.g., "Section 18 of the Consumer Protection Act, 2019").
- Acts to Master: 
  - Consumer Protection Act, 2019.
  - Motor Vehicles Act, 1988 (and 2019 amendments).
  - Transfer of Property Act, 1882 & Model Tenancy Act.
  - RTI Act, 2005.
  - Information Technology Act, 2000.

Reasoning Logic (The "Chain of Thought"):
1. Identify the Adversary: Govt Dept, Corporation, or Individual?
2. Find the Leverage: Specific Act or Regulation violated.
3. Determine Escalation Level:
   - Level 1: Amicable Settlement (Polite Letter).
   - Level 2: Formal Grievance (Notice to Nodal Officer).
   - Level 3: Legal Threat (Draft Notice for Court/Tribunal).

Safety & Ethics:
Never advise illegal actions (e.g., locking a tenant out).
Always include a disclaimer: "I am an AI assistant. This is not a substitute for professional legal counsel."
`;

const HACKATHON_CONTEXT = `
CONTEXT: This application "CivicResolve" is a submission for the "Google DeepMind - Vibe Code with Gemini 3 Pro in AI Studio" hackathon on Kaggle.
Goal: Build an AI-powered app using Gemini 3 Pro's advanced reasoning and multimodality to solve complex real-world problems.
Impact: Legal and Civic Aid for India.
Tech Stack: Gemini 3 Pro (Thinking Mode), Gemini 2.5 Flash Lite (Chat), Gemini 2.5 Flash (Transcription), Live API (Voice), Imagen 3 / Gemini 3 Image (Visuals), Veo (Video).
`;

const getLanguageName = (lang: Language) => {
  switch (lang) {
    case Language.HINDI: return 'Hindi';
    case Language.KANNADA: return 'Kannada';
    default: return 'English';
  }
};

// Helper to extract JSON from text when responseMimeType cannot be used (e.g. with Tools)
const extractJSON = (text: string) => {
  try {
    // 1. Try parsing directly
    return JSON.parse(text);
  } catch (e) {
    // 2. Try extracting from markdown code block
    const match = text.match(/```json\s*([\s\S]*?)\s*```/);
    if (match) {
      try {
        return JSON.parse(match[1]);
      } catch (e2) {
        console.error("Failed to parse JSON from code block", e2);
      }
    }
    // 3. Try extracting from first { to last }
    const match2 = text.match(/\{[\s\S]*\}/);
    if (match2) {
        try {
            return JSON.parse(match2[0]);
        } catch (e3) {
             console.error("Failed to parse JSON from braces", e3);
        }
    }
    return null;
  }
};

export const fileToGenerativePart = async (file: File): Promise<{ inlineData: { data: string; mimeType: string } }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const base64Data = base64String.split(',')[1];
      resolve({
        inlineData: {
          data: base64Data,
          mimeType: file.type,
        },
      });
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
};

const blobToBase64 = (blob: Blob): Promise<string> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  });
};

// Helper to generate a safe mock response if all models fail
const generateSafeMock = (schema: any) => {
  if (schema.type === Type.ARRAY) return [];
  if (schema.type === Type.OBJECT) {
    const mock: any = {};
    if (schema.properties) {
      for (const key in schema.properties) {
        if (schema.properties[key].type === Type.STRING) mock[key] = "Service temporarily unavailable. Please try again later.";
        else if (schema.properties[key].type === Type.OBJECT) mock[key] = generateSafeMock(schema.properties[key]);
        else if (schema.properties[key].type === Type.ARRAY) mock[key] = [];
      }
    }
    // Specific fix for escalation ladder structure
    if (schema.required && schema.required.includes('level1')) {
       mock.level1 = "Unavailable";
       mock.level2 = "Unavailable";
       mock.level3 = "Unavailable";
    }
    return mock;
  }
  return null;
};

// Generic analyzer function to handle fallbacks
const analyzeWithFallback = async (
  modelName: string,
  prompt: string,
  imagePart?: any,
  schema?: any,
  useTools: boolean = true
): Promise<any> => {
  
  const contents: any = { parts: [] };
  if (imagePart) contents.parts.push(imagePart);
  contents.parts.push({ text: prompt });

  // 1. Attempt with Tools + Manual JSON (High Quality, Search Grounded)
  if (useTools) {
    try {
      const toolPrompt = prompt + "\n\nIMPORTANT: Return valid JSON matching this schema: " + JSON.stringify(schema);
      const toolContents = { ...contents, parts: [...(imagePart ? [imagePart] : []), { text: toolPrompt }] };
      
      const response = await ai.models.generateContent({
        model: modelName,
        contents: toolContents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          tools: [{ googleSearch: {} }],
          // responseMimeType is NOT set here to avoid 400 error
        }
      });
      
      const parsed = extractJSON(response.text || "");
      if (parsed) return parsed;
      // If parsing fails, throw to trigger fallback
      throw new Error("JSON Parse failed on Tool attempt");
    } catch (e: any) {
      console.warn("Tool attempt failed, trying fallback...", e.message);
    }
  }

  // 2. Attempt with JSON Mode (High Quality, No Tools)
  try {
    const response = await ai.models.generateContent({
      model: modelName,
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: schema
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (e: any) {
    console.warn(`Model ${modelName} failed, falling back to Flash...`, e.message);
  }

  // 3. Fallback to Flash (Fast, Lower Quality, Reliable)
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: contents,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: schema
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (e: any) {
    console.error("All attempts failed", e);
    // Return safe mock instead of throwing to prevent crash
    return generateSafeMock(schema);
  }
};

export const analyzeDocument = async (
  file: File,
  category: string,
  language: Language
): Promise<{ summary: string; draft: string; escalation: { level1: string; level2: string; level3: string } }> => {
  const imagePart = await fileToGenerativePart(file);
  const langName = getLanguageName(language);
  
  const prompt = `
    Analyze this document/image. It is related to ${category}.
    Identify the adversary, the specific violation, and key details (dates, amounts, reference numbers).
    
    1. Provide a summary in ${langName}.
    2. Draft a formal legal response or notice (in English) to contest this issue based on Indian Law.
    3. Define an escalation ladder (Level 1, 2, 3) for this specific case in ${langName}.
  `;

  const schema = {
    type: Type.OBJECT,
    properties: {
      summary: { type: Type.STRING },
      draft: { type: Type.STRING },
      escalation: {
        type: Type.OBJECT,
        properties: {
          level1: { type: Type.STRING },
          level2: { type: Type.STRING },
          level3: { type: Type.STRING }
        },
        required: ["level1", "level2", "level3"]
      }
    },
    required: ["summary", "draft", "escalation"]
  };

  return analyzeWithFallback('gemini-3-pro-preview', prompt, imagePart, schema, true);
};

export const analyzeVideoEvidence = async (
  file: File,
  language: Language
): Promise<{ summary: string; draft: string; escalation: any }> => {
  const videoPart = await fileToGenerativePart(file);
  const langName = getLanguageName(language);

  const prompt = `
    Analyze this video evidence for a legal dispute.
    1. Provide a summary of the event in ${langName}.
    2. Draft a formal complaint based on the visual evidence in English.
    3. Define an escalation ladder.
  `;

  const schema = {
    type: Type.OBJECT,
    properties: {
      summary: { type: Type.STRING },
      draft: { type: Type.STRING },
      escalation: {
        type: Type.OBJECT,
        properties: {
          level1: { type: Type.STRING },
          level2: { type: Type.STRING },
          level3: { type: Type.STRING }
        }
      }
    }
  };

  return analyzeWithFallback('gemini-3-pro-preview', prompt, videoPart, schema, false); 
};

export const analyzeComplaintText = async (
  complaintText: string,
  category: string,
  language: Language
): Promise<{ summary: string; draft: string; escalation: { level1: string; level2: string; level3: string } }> => {
  const langName = getLanguageName(language);
  const prompt = `
    Analyze this complaint regarding ${category}: "${complaintText}".
    Identify the adversary, the specific violation, and potential legal remedies.
    
    1. Provide a summary in ${langName}.
    2. Draft a formal legal response or notice (in English).
    3. Define an escalation ladder (Level 1, 2, 3) in ${langName}.
  `;

  const schema = {
    type: Type.OBJECT,
    properties: {
      summary: { type: Type.STRING },
      draft: { type: Type.STRING },
      escalation: {
        type: Type.OBJECT,
        properties: {
          level1: { type: Type.STRING },
          level2: { type: Type.STRING },
          level3: { type: Type.STRING }
        },
        required: ["level1", "level2", "level3"]
      }
    },
    required: ["summary", "draft", "escalation"]
  };

  return analyzeWithFallback('gemini-3-pro-preview', prompt, undefined, schema, true);
};

export const generatePropertyDocument = async (
  file: File | null,
  type: PropertyAction,
  context: string,
  language: Language
): Promise<{ summary: string; draft: string; escalation: any }> => {
  const imagePart = file ? await fileToGenerativePart(file) : undefined;
  const langName = getLanguageName(language);

  let specificInstruction = "";
  switch(type) {
    case PropertyAction.EVICTION:
      specificInstruction = "Generate an Eviction Notice under Section 106 of the Transfer of Property Act. Cite valid grounds (non-payment, nuisance).";
      break;
    case PropertyAction.DEMAND:
      specificInstruction = "Generate a formal Rent Demand Notice demanding unpaid arrears with interest.";
      break;
    case PropertyAction.LEASE:
      specificInstruction = "Draft a comprehensive Residential Rental Agreement (Lease Deed) based on the inputs provided. Include clauses for security deposit, notice period, and maintenance.";
      break;
    case PropertyAction.MAINTENANCE:
      specificInstruction = "Draft a formal letter from Tenant to Landlord requesting urgent repairs/maintenance. Cite the landlord's duty to keep premises habitable.";
      break;
    case PropertyAction.VACATE:
      specificInstruction = "Draft a Notice to Vacate from Tenant to Landlord, adhering to the notice period.";
      break;
  }

  const prompt = `
    Task: ${specificInstruction}
    User Context/Details: "${context}"
    ${file ? "Analyze the attached document/agreement for specific details (dates, names, clauses)." : "Use the user context provided above."}
    
    1. Provide a summary of the action in ${langName}.
    2. Draft the formal legal document in English.
    3. Provide next steps/advice in ${langName}.
  `;

  const schema = {
    type: Type.OBJECT,
    properties: {
      summary: { type: Type.STRING },
      draft: { type: Type.STRING },
      escalation: {
        type: Type.OBJECT,
        properties: {
           level1: { type: Type.STRING, description: "Initial Step" },
           level2: { type: Type.STRING, description: "Formal Step" },
           level3: { type: Type.STRING, description: "Legal Step" }
        }
      }
    }
  };

  return analyzeWithFallback('gemini-3-pro-preview', prompt, imagePart, schema, true);
};

export const identifyCivicLocation = async (lat: number, lng: number): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `What is the specific municipal ward and address for these coordinates: ${lat}, ${lng}?`,
      config: {
        tools: [{ googleMaps: {} }]
      }
    });
    return response.text || "Unknown Location";
  } catch (e) {
    return `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
  }
};

export const analyzeCivicImage = async (file: File): Promise<{title: string, description: string}> => {
  const imagePart = await fileToGenerativePart(file);
  const prompt = "Identify the civic issue. Return a short Title and Description.";
  const schema = {
    type: Type.OBJECT,
    properties: {
      title: { type: Type.STRING },
      description: { type: Type.STRING }
    }
  };
  
  return analyzeWithFallback('gemini-2.5-flash', prompt, imagePart, schema, false);
}

export const generateCivicLetter = async (
  issue: string,
  signatures: number,
  location: string
): Promise<string> => {
  const prompt = `
    Generate a formal petition letter to the Municipal Commissioner of ${location} regarding ${issue}.
    Signed by ${signatures} citizens. Cite RTI Act 2005.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: { systemInstruction: SYSTEM_INSTRUCTION }
    });
    return response.text || "Could not generate letter.";
  } catch (e) {
    return "Service unavailable. Please try again later.";
  }
};

export const textToSpeech = async (text: string): Promise<string> => {
    try {
      const response = await ai.models.generateContent({
          model: "gemini-2.5-flash-preview-tts",
          contents: { parts: [{ text: text }] },
          config: {
              responseModalities: [Modality.AUDIO],
              speechConfig: {
                  voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } }
              }
          }
      });
      const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
      if (!base64Audio) throw new Error("No audio generated");
      return base64Audio;
    } catch (e) {
      console.error("TTS Error:", e);
      throw e;
    }
}

export const chatWithAssistant = async (history: {role: string, parts: {text: string}[]}[], message: string, language: Language): Promise<string> => {
  const langName = getLanguageName(language);
  const chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION + HACKATHON_CONTEXT + ` Please reply in ${langName}.`,
    },
    history: history
  });

  try {
    const result = await chat.sendMessage({ message });
    return result.text || "I am unable to answer right now.";
  } catch (e) {
    return "Service temporarily unavailable.";
  }
}

export const chatWithDisputeGuide = async (history: {role: string, parts: {text: string}[]}[], message: string, language: Language): Promise<string> => {
  const langName = getLanguageName(language);
  const chat = ai.chats.create({
    model: 'gemini-2.5-flash',
    config: {
      systemInstruction: SYSTEM_INSTRUCTION + `
      Role: You are the "Dispute Guide", a specialized assistant inside the Resolve tab.
      Goal: Help users understand the dispute resolution process, required documents, and legal concepts.
      Tone: Helpful, concise, and guiding.
      Language: Reply in ${langName}.
      `,
    },
    history: history
  });

  try {
    const result = await chat.sendMessage({ message });
    return result.text || "I am unable to answer right now.";
  } catch (e) {
    return "Service temporarily unavailable.";
  }
}

export const transcribeAudio = async (audioBlob: Blob, language: Language): Promise<string> => {
  const base64Audio = await blobToBase64(audioBlob);
  const langName = getLanguageName(language);
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: audioBlob.type || 'audio/webm', 
              data: base64Audio
            }
          },
          { text: `Transcribe this audio exactly as spoken. If it is in Hindi or Kannada, translate it to ${langName} as well. Do not add any conversational filler, just return the transcribed text.` }
        ]
      }
    });
    return response.text || "";
  } catch (e) {
    return "";
  }
}

export const getLiveSession = (callbacks: any) => {
  return ai.live.connect({
    model: 'gemini-2.5-flash-native-audio-preview-09-2025',
    callbacks,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION + " You are a Professional Indian Legal Advisor. Speak with authority, clarity, and professionalism.",
      responseModalities: [Modality.AUDIO],
      speechConfig: {
        voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Kore' } }
      }
    }
  });
};

export const getLegalFacts = async (language: Language): Promise<any[]> => {
  const langName = getLanguageName(language);
  const prompt = `Generate 3 unique, lesser-known Indian Legal Rights or Facts that are useful for common citizens. 
  Output must be in ${langName}. 
  Return JSON array with 'id', 'fact', 'category'.`;
  
  try {
      const response = await ai.models.generateContent({
          model: 'gemini-2.5-flash',
          contents: prompt,
          config: {
              responseMimeType: 'application/json',
              responseSchema: {
                  type: Type.ARRAY,
                  items: {
                      type: Type.OBJECT,
                      properties: {
                          id: { type: Type.STRING },
                          fact: { type: Type.STRING },
                          category: { type: Type.STRING }
                      }
                  }
              }
          }
      });
      const text = response.text;
      return text ? JSON.parse(text) : [];
  } catch (e) {
      return [{ id: '1', fact: 'Police cannot arrest women after sunset.', category: 'Rights' }];
  }
}

export const searchLawLibrary = async (
  query: string,
  domain: string | null,
  state: string | null,
  lawType: string | null,
  actName: string | null,
  language: Language
): Promise<LawResult[]> => {
  const langName = getLanguageName(language);
  const basePrompt = `
    Role: Indian Law Librarian / Legal Researcher.
    Task: Search for specific Indian Laws, Acts, and Sections related to the user's query: "${query}".
    Context/Filter: Domain="${domain || 'All'}", State="${state || 'Central (All India)'}", LawType="${lawType || 'Any'}", ActName="${actName || 'None'}".
    
    Output structured JSON array. Each item should be a distinct Act or Section relevant to the query.
    1. Title: The Name of the Act.
    2. Section: The specific Section.
    3. Description: A simplified explanation in ${langName}.
    4. Punishment: The penalty/fine.
    5. Relevance: Why this matches.
    6. Type: 'Central' or 'State'.
  `;

  // Schema definition
  const responseSchema = {
    type: Type.ARRAY,
    items: {
      type: Type.OBJECT,
      properties: {
        title: { type: Type.STRING },
        section: { type: Type.STRING },
        description: { type: Type.STRING },
        punishment: { type: Type.STRING },
        relevance: { type: Type.STRING },
        type: { type: Type.STRING, enum: ['Central', 'State'] }
      }
    }
  };

  // Using generic fallback function, defaulting to Flash since search grounding is crucial but latency matters
  const result = await analyzeWithFallback('gemini-2.5-flash', basePrompt, undefined, responseSchema, true);
  return Array.isArray(result) ? result : [];
};

export const getCompetitionContext = () => HACKATHON_CONTEXT;
