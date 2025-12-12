
import React, { useState, useRef, useEffect } from 'react';
import { 
  Scale, ShieldCheck, Users, Upload, Mic, FileText, Download, Share2, 
  AlertTriangle, X, MapPin, Camera, Volume2, MicOff, MessageSquare, 
  Send, BrainCircuit, Sparkles, ChevronRight, ArrowRight, Home, Gavel, 
  Feather, Sun, Moon, Check, Globe, Info, ArrowLeft, ThumbsUp, ThumbsDown,
  Code, RefreshCw, Cpu, Zap, Activity, BookOpen, Search, Filter, Bookmark, Library,
  Car, ShoppingBag, Smartphone, Briefcase, ChevronDown, ChevronUp, Copy, HelpCircle,
  Handshake, FileWarning, Siren, Bot, GraduationCap, StopCircle, Headphones, Phone, PhoneOff, BarChart2, Printer, Landmark, Medal, Trophy, Star,
  Save, RotateCcw, Edit3, Video, TrendingUp, LogIn, Lock, Image as ImageIcon, Clapperboard, Trash2, Heart, Mail, Wrench, LogOut, FileSignature, Coins,
  UserPlus, UserCheck
} from 'lucide-react';
import { Tab, Language, ResolverCategory, GeneratedDraft, Petition, ChatMessage, LegalFact, LawResult, EscalationLadder, PropertyAction, PropertyUserType } from './types';
import * as GeminiService from './geminiService';
import { LiveServerMessage } from "@google/genai";

// --- Translation System ---
const translations = {
  [Language.ENGLISH]: {
    appTitle: "CivicResolve",
    subTitle: "AI Legal Assistant",
    tabDashboard: "Home",
    tabResolve: "Disputes",
    tabGuardian: "Property",
    tabCommunity: "Community",
    tabLibrary: "Library",
    tabChat: "Advisor",
    welcome: "What can we resolve for you today?",
    resolveDesc: "AI-powered legal aid for India's most common civic disputes.",
    uploadDoc: "Upload Document/Video",
    recordComplaint: "Record Complaint",
    or: "OR",
    voiceDesc: "Voice Mode",
    analyzing: "Analyzing...",
    dashboardTitle: "Legal Insights",
    dashboardDesc: "Know your rights with daily AI-curated facts.",
    guardianTitle: "Property Manager",
    guardianDesc: "Tenant-Landlord dispute resolution.",
    tenant: "Tenant",
    owner: "Owner",
    janTitle: "Community",
    janDesc: "Civic Engagement & Local Heroes.",
    volunteer: "Join as Volunteer",
    activeVolunteer: "Active Volunteer",
    reportIssue: "Report Issue",
    chatPlaceholder: "Ask CivicResolve...",
    listening: "Listening...",
    onboardingWelcome: "Welcome to CivicResolve",
    onboardingDesc: "Your personal AI legal assistant.",
    next: "Next",
    finish: "Get Started",
    allowLoc: "Allow Location",
    allowMic: "Allow Microphone",
    permTitle: "Permissions",
    permDesc: "To provide the best aid, we need access to:",
    feedbackThanks: "Thanks for your feedback!",
    libTitle: "Law Library",
    libDesc: "Search acts, sections, and legal provisions.",
    libSearchPlaceholder: "e.g., Punishment for signal jumping...",
    libSearchBtn: "Ask Librarian"
  },
  [Language.HINDI]: {
    appTitle: "CivicResolve",
    subTitle: "AI कानूनी सहायक",
    tabDashboard: "होम",
    tabResolve: "विवाद",
    tabGuardian: "संपत्ति",
    tabCommunity: "समुदाय",
    tabLibrary: "लाइब्रेरी",
    tabChat: "सलाहकार",
    welcome: "आज हम आपके लिए क्या समाधान कर सकते हैं?",
    resolveDesc: "भारत के सामान्य विवादों के लिए एआई कानूनी सहायता।",
    uploadDoc: "दस्तावेज़/वीडियो अपलोड करें",
    recordComplaint: "शिकायत रिकॉर्ड करें",
    or: "या",
    voiceDesc: "वॉयस मोड",
    analyzing: "विश्लेषण हो रहा है...",
    dashboardTitle: "कानूनी जानकारी",
    dashboardDesc: "एआई द्वारा चुने गए तथ्यों के साथ अपने अधिकार जानें।",
    guardianTitle: "संपत्ति प्रबंधक",
    guardianDesc: "किरायेदार-मकान मालिक विवाद समाधान।",
    tenant: "किरायेदार",
    owner: "मकान मालिक",
    janTitle: "समुदाय",
    janDesc: "नागरिक जुड़ाव।",
    volunteer: "स्वयंसेवक बनें",
    activeVolunteer: "सಕ್ರಿಯ स्वयंसेवक",
    reportIssue: "समस्या रिपोर्ट करें",
    chatPlaceholder: "CivicResolve से पूछें...",
    listening: "सुन रहा हूँ...",
    onboardingWelcome: "CivicResolve में आपका स्वागत है",
    onboardingDesc: "आपका व्यक्तिगत एआई कानूनी सहायक।",
    next: "अगला",
    finish: "शुरू करें",
    allowLoc: "स्थान की अनुमति दें",
    allowMic: "माइक्रोफ़ोन की अनुमति दें",
    permTitle: "अनुमतियाँ",
    permDesc: "सर्वोत्तम सहायता के लिए, हमें आवश्यकता है:",
    feedbackThanks: "आपकी प्रतिक्रिया के लिए धन्यवाद!",
    libTitle: "कानून लाइब्रेरी",
    libDesc: "अधिनियम, धाराएँ और कानूनी प्रावधान खोजें।",
    libSearchPlaceholder: "जैसे, सिग्नल जंपिंग की सजा...",
    libSearchBtn: "लाइब्रेरियन से पूछें"
  },
  [Language.KANNADA]: {
    appTitle: "CivicResolve",
    subTitle: "AI ಕಾನೂನು ಸಹಾಯಕ",
    tabDashboard: "ಮುಖಪುಟ",
    tabResolve: "ವಿವಾದಗಳು",
    tabGuardian: "ಆಸ್ತಿ",
    tabCommunity: "ಸಮುದಾಯ",
    tabLibrary: "ಗ್ರಂಥಾಲಯ",
    tabChat: "ಸಲಹೆಗಾರ",
    welcome: "ಇಂದು ನಾವು ನಿಮಗಾಗಿ ಏನನ್ನು ಪರಿಹರಿಸಬಹುದು?",
    resolveDesc: "ಭಾರತದ ಸಾಮಾನ್ಯ ವಿವಾದಗಳಿಗೆ AI ಕಾನೂನು ಸಹಾಯ.",
    uploadDoc: "ದಾಖಲೆ/ವಿಡಿಯೋ ಅಪ್‌ಲೋಡ್ ಮಾಡಿ",
    recordComplaint: "ದೂರು ದಾಖಲಿಸಿ",
    or: "ಅಥವಾ",
    voiceDesc: "ಧ್ವನಿ ಮೋಡ್",
    analyzing: "ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತಿದೆ...",
    dashboardTitle: "ಕಾನೂನು ಒಳನೋಟಗಳು",
    dashboardDesc: "AI ಆಯ್ಕೆ ಮಾಡಿದ ಸಂಗತಿಗಳೊಂದಿಗೆ ನಿಮ್ಮ ಹಕ್ಕುಗಳನ್ನು ತಿಳಿಯಿರಿ.",
    guardianTitle: "ಆಸ್ತಿ ನಿರ್ವಾಹಕ",
    guardianDesc: "ಬಾಡಿಗೆದಾರ-ಮಾಲೀಕ ವಿವಾದ ಪರಿಹಾರ.",
    tenant: "ಬಾಡಿಗೆದಾರ",
    owner: "ಮಾಲೀಕ",
    janTitle: "ಸಮುದಾಯ",
    janDesc: "ನಾಗರಿಕ ನಿಶ್ಚಿತಾರ್ಥ.",
    volunteer: "ಸ್ವಯಂಸೇವಕರಾಗಿ",
    activeVolunteer: "ಸಕ್ರಿಯ ಸ್ವಯಂಸೇವಕ",
    reportIssue: "ಸಮಸ್ಯೆಯನ್ನು ವರದಿ ಮಾಡಿ",
    chatPlaceholder: "CivicResolve ಅನ್ನು ಕೇಳಿ...",
    listening: "ಆಲಿಸುತ್ತಿದ್ದೇನೆ...",
    onboardingWelcome: "CivicResolve ಗೆ ಸ್ವಾಗತ",
    onboardingDesc: "ನಿಮ್ಮ ವೈಯಕ್ತಿಕ AI ಕಾನೂನು ಸಹಾಯಕ.",
    next: "ಮುಂದೆ",
    finish: "ಪ್ರಾರಂಭಿಸಿ",
    allowLoc: "ಸ್ಥಳ ಅನುಮತಿ ನೀಡಿ",
    allowMic: "ಮೈಕ್ರೊಫೋನ್ ಅನುಮತಿ ನೀಡಿ",
    permTitle: "ಅನುಮತಿಗಳು",
    permDesc: "ಉತ್ತಮ ಸಹಾಯಕ್ಕಾಗಿ, ನಮಗೆ ಇವುಗಳ ಪ್ರವೇಶ ಬೇಕು:",
    feedbackThanks: "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಗೆ ಧನ್ಯವಾದಗಳು!",
    libTitle: "ಕಾನೂನು ಗ್ರಂಥಾಲಯ",
    libDesc: "ಕಾಯಿದೆಗಳು ಮತ್ತು ವಿಭಾಗಗಳನ್ನು ಹುಡುಕಿ.",
    libSearchPlaceholder: "ಉದಾ: ಸಿಗ್ನಲ್ ಜಂಪಿಂಗ್‌ಗೆ ಶಿಕ್ಷೆ...",
    libSearchBtn: "ಗ್ರಂಥಪಾಲಕರನ್ನು ಕೇಳಿ"
  }
};

const Confetti = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: any[] = [];
    const particleCount = 150;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height - canvas.height,
        color: ['#FCA5A5', '#FCD34D', '#93C5FD', '#86EFAC', '#C4B5FD'][Math.floor(Math.random() * 5)],
        size: Math.random() * 8 + 2,
        speed: Math.random() * 3 + 2,
        angle: Math.random() * 2 * Math.PI,
        spin: Math.random() * 0.2 - 0.1
      });
    }

    let animationId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p, index) => {
        p.y += p.speed;
        p.angle += p.spin;
        p.x += Math.sin(p.angle) * 2;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        if (p.y > canvas.height) {
          particles.splice(index, 1);
        }
      });

      if (particles.length > 0) {
        animationId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => cancelAnimationFrame(animationId);
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-[100]" />;
};

const FeedbackButtons = ({ onFeedback, lang }: { onFeedback: (type: 'up' | 'down') => void, lang: Language }) => {
  const [selected, setSelected] = useState<'up' | 'down' | null>(null);
  const [showToast, setShowToast] = useState(false);

  const handleFeedback = (type: 'up' | 'down') => {
    setSelected(type);
    onFeedback(type);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  return (
    <div className="flex items-center gap-2 mt-2">
      <button 
        onClick={() => handleFeedback('up')}
        className={`p-1.5 rounded-full transition-colors ${selected === 'up' ? 'text-green-500 bg-green-50 dark:bg-green-900/20' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'}`}
      >
        <ThumbsUp size={16} fill={selected === 'up' ? "currentColor" : "none"} />
      </button>
      <button 
        onClick={() => handleFeedback('down')}
        className={`p-1.5 rounded-full transition-colors ${selected === 'down' ? 'text-rose-500 bg-rose-50 dark:bg-rose-900/20' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'}`}
      >
        <ThumbsDown size={16} fill={selected === 'down' ? "currentColor" : "none"} />
      </button>
      {showToast && (
        <span className="text-xs text-green-600 dark:text-green-400 animate-in fade-in slide-in-from-left-2">
          {translations[lang].feedbackThanks}
        </span>
      )}
    </div>
  );
};

const VoiceInput = ({ onText, lang }: { onText: (text: string) => void, lang: Language }) => {
  const [recording, setRecording] = useState(false);
  const [processing, setProcessing] = useState(false);
  const mediaRecorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<BlobPart[]>([]);

  const start = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder.current = new MediaRecorder(stream);
      chunks.current = [];
      
      mediaRecorder.current.ondataavailable = (e) => {
        if (e.data.size > 0) chunks.current.push(e.data);
      };
      
      mediaRecorder.current.onstop = async () => {
        setProcessing(true);
        const blob = new Blob(chunks.current, { type: 'audio/webm' });
        try {
          const text = await GeminiService.transcribeAudio(blob, lang);
          onText(text);
        } catch (e) {
          console.error("Transcription failed", e);
        }
        setProcessing(false);
        stream.getTracks().forEach(t => t.stop());
      };
      
      mediaRecorder.current.start();
      setRecording(true);
    } catch (e) {
      console.error("Mic access denied", e);
    }
  };

  const stop = () => {
    mediaRecorder.current?.stop();
    setRecording(false);
  };

  return (
    <button 
      onClick={recording ? stop : start} 
      className={`p-2 rounded-full transition-all ${recording ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-100 hover:bg-gray-200 dark:bg-white/10 dark:hover:bg-white/20 text-gray-500 dark:text-white'}`}
      disabled={processing}
      title={recording ? "Stop Recording" : "Start Voice Input"}
    >
      {processing ? <RefreshCw className="animate-spin" size={20} /> : recording ? <StopCircle size={20} /> : <Mic size={20} />}
    </button>
  );
};

const TextReader = ({ text }: { text: string }) => {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const play = async () => {
    if (playing) {
      audioRef.current?.pause();
      setPlaying(false);
      return;
    }
    setPlaying(true);
    try {
      const base64 = await GeminiService.textToSpeech(text);
      const audio = new Audio(`data:audio/mp3;base64,${base64}`);
      audio.onended = () => setPlaying(false);
      audio.play();
      audioRef.current = audio;
    } catch (e) {
      setPlaying(false);
    }
  }
  
  return (
     <button onClick={play} className={`p-2 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors ${playing ? 'text-orange-500' : 'text-gray-400'}`}>
        {playing ? <StopCircle size={18} /> : <Volume2 size={18} />}
     </button>
  )
}

const SignatureCounter = ({ current, target }: { current: number, target: number }) => {
  const [animating, setAnimating] = useState(false);
  const prevCount = useRef(current);

  useEffect(() => {
    if (current > prevCount.current) {
      setAnimating(true);
      setTimeout(() => setAnimating(false), 300);
    }
    prevCount.current = current;
  }, [current]);

  const percentage = Math.min((current / target) * 100, 100);

  return (
    <div className="mt-auto">
      <div className={`flex justify-between text-xs font-bold text-gray-400 mb-2 uppercase tracking-wide transition-all duration-300 ${animating ? 'scale-105' : ''}`}>
        <span className={`relative ${animating ? 'text-orange-500' : ''}`}>
          {current} Signatures
          {animating && (
             <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-orange-500 text-lg font-bold animate-fade-up opacity-0">
               +1
             </span>
          )}
        </span>
        <span>Goal: {target}</span>
      </div>
      <div className="h-2 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden mb-6 relative">
        <div 
          className={`h-full bg-orange-500 rounded-full transition-all duration-1000 ease-out ${animating ? 'brightness-110' : ''}`} 
          style={{ width: `${percentage}%` }} 
        />
        {animating && (
          <div className="absolute inset-0 bg-white/30 animate-pulse"></div>
        )}
      </div>
    </div>
  );
};

const EscalationVisualizer = ({ ladder }: { ladder: EscalationLadder }) => {
  const steps = [
    { level: 1, title: "Amicable Resolution", icon: Handshake, color: "bg-emerald-500", text: ladder.level1 },
    { level: 2, title: "Formal Grievance", icon: FileWarning, color: "bg-amber-500", text: ladder.level2 },
    { level: 3, title: "Legal Action", icon: Gavel, color: "bg-rose-500", text: ladder.level3 }
  ];

  return (
    <div className="relative py-8">
      {/* Connecting Line (Desktop) */}
      <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-gray-200 dark:bg-white/10 rounded-full -z-10"></div>
      
      <div className="flex flex-col md:flex-row gap-8">
        {steps.map((step, idx) => (
          <div key={idx} className="flex-1 relative group">
             {/* Icon Circle */}
             <div className={`w-24 h-24 mx-auto ${step.color} rounded-full flex items-center justify-center shadow-lg shadow-black/5 mb-6 transition-transform group-hover:scale-110 relative z-10 border-4 border-[#F5F5F7] dark:border-[#1C1C1E]`}>
                <step.icon size={32} className="text-white" />
                <div className="absolute -bottom-3 bg-white dark:bg-black px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm border border-gray-100 dark:border-white/10 text-gray-600 dark:text-gray-300">
                  Step {step.level}
                </div>
             </div>
             
             {/* Content Card */}
             <div className="bg-white dark:bg-white/5 p-6 rounded-3xl border border-gray-100 dark:border-white/10 shadow-sm h-full relative overflow-hidden transition-all hover:shadow-md hover:-translate-y-1">
                <div className={`absolute top-0 left-0 w-full h-1 ${step.color.replace('bg-', 'bg-opacity-50 bg-')}`}></div>
                <h4 className="font-bold text-lg mb-2 text-[#1D1D1F] dark:text-white">{step.title}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{step.text}</p>
             </div>
          </div>
        ))}
      </div>
    </div>
  )
};

const TechModal = ({ onClose }: { onClose: () => void }) => {
  const handleReset = () => {
    localStorage.removeItem('samadhan_visited');
    window.location.reload();
  };

  return (
    <div className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-md flex items-center justify-center p-6 animate-in fade-in">
      <div className="bg-white dark:bg-[#1C1C1E] rounded-[2.5rem] w-full max-w-md overflow-hidden shadow-2xl relative animate-slide-up">
        <div className="absolute top-4 right-4 z-10">
          <button onClick={onClose} className="bg-gray-100 dark:bg-white/10 p-2 rounded-full hover:bg-gray-200 dark:hover:bg-white/20">
            <X size={20} className="text-gray-600 dark:text-gray-300" />
          </button>
        </div>
        
        <div className="p-8">
           <div className="flex items-center gap-3 mb-6">
             <div className="bg-orange-500 p-3 rounded-2xl shadow-lg shadow-orange-500/20">
               <Cpu className="text-white" size={24} />
             </div>
             <div>
               <h2 className="text-2xl font-bold text-[#1D1D1F] dark:text-white">Neural Specs</h2>
               <p className="text-xs text-gray-500 dark:text-gray-400 font-bold uppercase tracking-widest">System Architecture</p>
             </div>
           </div>

           <div className="space-y-4">
              <div className="bg-gray-50 dark:bg-white/5 p-4 rounded-2xl flex items-center gap-4 border border-gray-100 dark:border-white/5">
                 <BrainCircuit className="text-indigo-500" size={24} />
                 <div>
                    <h3 className="font-bold text-[#1D1D1F] dark:text-white text-sm">Reasoning Engine</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Gemini 3 Pro Preview (Thinking Mode)</p>
                 </div>
              </div>
              
              <div className="bg-gray-50 dark:bg-white/5 p-4 rounded-2xl flex items-center gap-4 border border-gray-100 dark:border-white/5">
                 <Activity className="text-rose-500" size={24} />
                 <div>
                    <h3 className="font-bold text-[#1D1D1F] dark:text-white text-sm">Voice Core</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Gemini Live (WebSocket / PCM)</p>
                 </div>
              </div>

              <div className="bg-gray-50 dark:bg-white/5 p-4 rounded-2xl flex items-center gap-4 border border-gray-100 dark:border-white/5">
                 <Zap className="text-amber-500" size={24} />
                 <div>
                    <h3 className="font-bold text-[#1D1D1F] dark:text-white text-sm">Speed Layer</h3>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Gemini 2.5 Flash Lite</p>
                 </div>
              </div>
           </div>

           <div className="mt-8 pt-6 border-t border-gray-100 dark:border-white/5">
              <button 
                onClick={handleReset}
                className="w-full py-3 bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 rounded-xl font-bold text-sm flex items-center justify-center gap-2 hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors"
              >
                <RefreshCw size={16} /> Reset Demo Onboarding
              </button>
           </div>
        </div>
      </div>
    </div>
  );
};

const PermissionItem = ({ icon: Icon, label, description, granted, onRequest }: any) => {
  const [showInfo, setShowInfo] = useState(false);

  return (
    <div className="relative group/perm">
      <button 
        onClick={onRequest}
        className={`w-full py-4 px-4 rounded-2xl flex items-center justify-between border transition-all duration-300 ${
          granted 
            ? 'bg-green-50 border-green-200 dark:bg-green-900/20 dark:border-green-800' 
            : 'bg-white border-gray-200 hover:border-orange-300 dark:bg-white/5 dark:border-white/10 dark:hover:border-orange-500/50'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className={`p-2 rounded-full ${granted ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500 group-hover/perm:bg-orange-100 group-hover/perm:text-orange-500'} transition-colors`}>
            {granted ? <Check size={18} /> : <Icon size={18} />}
          </div>
          <span className={`font-semibold text-sm ${granted ? 'text-green-700 dark:text-green-400' : 'text-gray-700 dark:text-gray-200'}`}>
            {label}
          </span>
        </div>
        <div 
          className="p-2 text-gray-400 hover:text-orange-500 transition-colors rounded-full hover:bg-gray-100 dark:hover:bg-white/10"
          onMouseEnter={() => setShowInfo(true)}
          onMouseLeave={() => setShowInfo(false)}
          onClick={(e) => { e.stopPropagation(); setShowInfo(!showInfo); }}
        >
          <HelpCircle size={18} />
        </div>
      </button>
      
      {/* Tooltip */}
      <div className={`absolute left-0 right-0 -top-16 mx-auto w-max max-w-[280px] bg-[#1D1D1F] dark:bg-white text-white dark:text-black text-xs px-4 py-3 rounded-xl shadow-xl transition-all duration-300 pointer-events-none z-30 ${showInfo ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-2 scale-95'}`}>
        <p className="font-medium">{description}</p>
        <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-[#1D1D1F] dark:bg-white rotate-45"></div>
      </div>
    </div>
  );
};

const OnboardingModal = ({ onComplete, lang }: { onComplete: () => void, lang: Language }) => {
  const [step, setStep] = useState(0);
  const [locGranted, setLocGranted] = useState(false);
  const [micGranted, setMicGranted] = useState(false);
  const t = translations[lang];

  const requestLoc = () => {
    navigator.geolocation.getCurrentPosition(
      () => setLocGranted(true),
      () => setLocGranted(true) 
    );
  };

  const requestMic = async () => {
    try {
      await navigator.mediaDevices.getUserMedia({ audio: true });
      setMicGranted(true);
    } catch (e) {
      setMicGranted(true);
    }
  };

  const renderVisual = (index: number) => {
     switch(index) {
        case 0: // Welcome
           return <Scale size={80} className="text-white animate-float drop-shadow-2xl" />;
        case 1: // Disputes
           return (
             <div className="relative w-32 h-32 flex items-center justify-center">
                <FileText size={48} className="text-white/90 absolute top-2 left-0 animate-pulse" />
                <ArrowRight size={24} className="text-white absolute inset-0 m-auto animate-pulse delay-75" />
                <Gavel size={56} className="text-white absolute bottom-2 right-0 animate-gavel drop-shadow-lg" />
             </div>
           );
        case 2: // Property
           return (
             <div className="relative w-32 h-32 flex items-center justify-center">
                <Home size={64} className="text-white/90" />
                <ShieldCheck size={36} className="text-emerald-300 absolute -top-1 -right-2 animate-bounce drop-shadow-lg" />
                <div className="absolute bottom-4 w-12 h-1 bg-white/40 rounded-full blur-sm"></div>
             </div>
           );
        case 3: // Library
           return (
             <div className="relative w-32 h-32 flex items-center justify-center">
                <BookOpen size={64} className="text-white relative z-10" />
                <div className="absolute inset-0 animate-spin opacity-30">
                   <div className="w-2 h-2 bg-yellow-300 rounded-full absolute -top-4 left-1/2"></div>
                </div>
                <Search size={32} className="text-white/90 absolute -bottom-1 -right-3 animate-pulse" />
             </div>
           );
        case 4: // Community
           return (
              <div className="relative w-32 h-32 flex items-center justify-center">
                 <Users size={56} className="text-white" />
                 <MapPin size={32} className="text-rose-300 absolute -top-4 animate-bounce drop-shadow-lg" />
              </div>
           );
        default:
           return <Check size={64} className="text-white animate-pulse" />;
     }
  };

  const slides = [
    { title: t.onboardingWelcome, desc: t.onboardingDesc, color: "bg-gradient-to-br from-blue-600 to-violet-600" },
    { title: t.tabResolve, desc: "Upload docs or traffic challans. AI instantly drafts legal notices & escalation steps.", color: "bg-gradient-to-br from-orange-500 to-red-600" },
    { title: t.tabGuardian, desc: "Secure your rental rights. Draft Section 106 eviction notices or recover deposits.", color: "bg-gradient-to-br from-emerald-500 to-teal-600" },
    { title: t.tabLibrary, desc: "Your personal legal librarian. Instantly search acts, fines, and sections.", color: "bg-gradient-to-br from-blue-500 to-cyan-500" },
    { title: t.tabCommunity, desc: "Fix your neighborhood. Report potholes & auto-generate petitions with neighbors.", color: "bg-gradient-to-br from-purple-500 to-pink-600" },
    { title: t.permTitle, desc: "To provide accurate legal aid, we need access to the following:", color: "bg-[#1D1D1F] dark:bg-white" }
  ];

  const currentSlide = slides[step];
  const isLast = step === slides.length - 1;

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-md flex items-center justify-center p-6">
      <div className="bg-white dark:bg-[#1C1C1E] rounded-[2.5rem] w-full max-w-sm overflow-hidden shadow-2xl animate-slide-up relative">
        {/* Animated Background Header */}
        <div className={`h-56 ${currentSlide.color} flex items-center justify-center text-white relative overflow-hidden transition-all duration-700 ease-in-out`}>
           <div className="absolute inset-0 bg-white/10 backdrop-blur-[2px]"></div>
           <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/10"></div>
           
           {/* Visual Container with Transition */}
           <div key={step} className="relative z-10 drop-shadow-2xl transition-all duration-500 animate-in zoom-in-95 fade-in slide-in-from-bottom-4">
              {renderVisual(step)}
           </div>
        </div>

        <div className="p-8">
          <div className="text-center mb-8">
             <h2 className={`text-2xl font-bold mb-3 transition-colors ${isLast ? 'text-white dark:text-black' : 'text-gray-900 dark:text-white'}`}>
               {currentSlide.title}
             </h2>
             <p className={`text-sm leading-relaxed transition-colors ${isLast ? 'text-gray-400 dark:text-gray-600' : 'text-gray-500 dark:text-gray-400'}`}>
               {currentSlide.desc}
             </p>
          </div>
          
          {isLast ? (
            <div className="space-y-3 mb-8">
               <PermissionItem 
                 icon={MapPin} 
                 label={t.allowLoc} 
                 description="Required to identify your Municipal Ward for petitions and verify local jurisdiction laws."
                 granted={locGranted}
                 onRequest={requestLoc}
               />
               <PermissionItem 
                 icon={Mic} 
                 label={t.allowMic} 
                 description="Allows you to speak to the AI Assistant and record voice complaints naturally."
                 granted={micGranted}
                 onRequest={requestMic}
               />
            </div>
          ) : null}

          {/* Controls */}
          <div className="flex items-center justify-between mt-auto">
            <div className="flex gap-2">
              {slides.map((_, idx) => (
                <div 
                  key={idx} 
                  className={`h-2 rounded-full transition-all duration-500 ease-out ${idx === step ? `w-8 ${isLast ? 'bg-[#1D1D1F] dark:bg-gray-300' : 'bg-orange-500'}` : 'w-2 bg-gray-200 dark:bg-gray-700'}`}
                ></div>
              ))}
            </div>
            <button 
              onClick={() => {
                if (step < slides.length - 1) setStep(step + 1);
                else onComplete();
              }}
              className={`px-8 py-3 rounded-full font-bold text-sm hover:scale-105 transition-all shadow-lg flex items-center gap-2 ${
                isLast 
                  ? 'bg-orange-500 text-white shadow-orange-500/30' 
                  : 'bg-[#1D1D1F] dark:bg-white text-white dark:text-black'
              }`}
            >
              {isLast ? t.finish : t.next} {isLast ? <Check size={16} /> : <ArrowRight size={16} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const GlassCard = ({ children, className = "", onClick }: any) => (
  <div 
    onClick={onClick}
    className={`glass dark:glass-dark rounded-[2rem] shadow-sm border border-white/50 dark:border-white/10 transition-all duration-300 hover:shadow-xl hover:scale-[1.01] ${className}`}
  >
    {children}
  </div>
);

const ButtonPrimary = ({ children, onClick, disabled, className = "", icon: Icon }: any) => (
  <button 
    onClick={onClick}
    disabled={disabled}
    className={`w-full py-4 bg-[#1D1D1F] dark:bg-white text-white dark:text-black rounded-2xl font-semibold text-[17px] tracking-tight flex items-center justify-center gap-2 hover:opacity-90 transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-black/10 ${className}`}
  >
    {Icon && <Icon size={20} />}
    {children}
  </button>
);

const ButtonSecondary = ({ children, onClick, disabled, className = "", icon: Icon }: any) => (
  <button 
    onClick={onClick}
    disabled={disabled}
    className={`w-full py-4 bg-white dark:bg-[#1C1C1E] text-[#1D1D1F] dark:text-white border border-[#D2D2D7] dark:border-white/10 rounded-2xl font-semibold text-[17px] tracking-tight flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-white/5 transition-all active:scale-[0.98] disabled:opacity-50 ${className}`}
  >
    {Icon && <Icon size={20} className="text-[#1D1D1F] dark:text-white" />}
    {children}
  </button>
);

const Header = ({ 
  lang, 
  setLang,
  reset,
  theme,
  toggleTheme,
  onOpenSpecs
}: { 
  lang: Language; 
  setLang: (l: Language) => void;
  reset: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  onOpenSpecs: () => void;
}) => {
  const t = translations[lang];
  return (
    <header className="fixed top-0 w-full z-40 transition-all duration-300 glass dark:glass-dark border-b border-white/20 dark:border-white/5">
      <div className="max-w-6xl mx-auto px-6 h-[72px] flex justify-between items-center">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={reset}>
          <div className="bg-[#1D1D1F] dark:bg-white p-2 rounded-xl shadow-lg transition-transform group-hover:rotate-6">
             <Scale className="text-white dark:text-black" size={20} />
          </div>
          <div>
            <h1 className="font-bold text-xl tracking-tight text-[#1D1D1F] dark:text-white leading-none">
              {t.appTitle}
            </h1>
            <span className="text-[10px] font-medium text-gray-400 tracking-widest uppercase">{t.subTitle}</span>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
           <button 
              onClick={onOpenSpecs}
              className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center text-gray-600 dark:text-white transition-all hover:scale-105 active:scale-95"
              title="Tech Specs"
           >
              <Code size={18} />
           </button>

           <div className="flex items-center bg-gray-100 dark:bg-white/10 p-1 rounded-full backdrop-blur-md">
            {[Language.ENGLISH, Language.HINDI, Language.KANNADA].map((l) => (
              <button 
                key={l}
                onClick={() => setLang(l)}
                className={`w-10 h-8 text-[11px] font-bold rounded-full transition-all duration-300 flex items-center justify-center ${lang === l ? 'bg-white dark:bg-white/20 text-black dark:text-white shadow-sm' : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'}`}
              >
                {l}
              </button>
            ))}
          </div>

          <button 
            onClick={toggleTheme} 
            className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center text-gray-600 dark:text-white transition-all hover:scale-105 active:scale-95"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>
        </div>
      </div>
    </header>
  );
};

const BottomNav = ({ activeTab, setTab, lang }: { activeTab: Tab; setTab: (t: Tab) => void, lang: Language }) => {
  const t = translations[lang];
  // Explicitly removed Media Tab here
  const tabs = [
    { id: Tab.DASHBOARD, icon: Home, label: t.tabDashboard },
    { id: Tab.DISPUTES, icon: Gavel, label: t.tabResolve },
    { id: Tab.PROPERTY, icon: ShieldCheck, label: t.tabGuardian },
    { id: Tab.LIBRARY, icon: BookOpen, label: t.tabLibrary },
    { id: Tab.COMMUNITY, icon: Users, label: t.tabCommunity },
    { id: Tab.ASSISTANT, icon: MessageSquare, label: t.tabChat },
  ];

  return (
    <div className="fixed bottom-8 left-0 right-0 z-50 flex justify-center px-2 pointer-events-none">
      <nav className="glass dark:glass-dark text-[#1D1D1F] dark:text-white/80 rounded-[2.5rem] p-2 pl-3 pr-3 shadow-2xl dark:shadow-black/50 flex items-center gap-1 overflow-x-auto no-scrollbar pointer-events-auto scale-90 md:scale-100 transition-transform border border-white/50 dark:border-white/10 max-w-full">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button 
              key={tab.id}
              onClick={() => setTab(tab.id)}
              className={`relative px-4 py-3 rounded-2xl flex items-center gap-2 transition-all duration-500 ease-out flex-shrink-0 ${isActive ? 'bg-[#1D1D1F] dark:bg-white text-white dark:text-black shadow-lg' : 'hover:bg-black/5 dark:hover:bg-white/10'}`}
            >
              <tab.icon size={20} strokeWidth={isActive ? 2.5 : 2} className={isActive ? "text-orange-400 dark:text-orange-500" : ""} />
              <span className={`text-sm font-medium transition-all duration-300 overflow-hidden ${isActive ? 'max-w-[100px] opacity-100 ml-1' : 'max-w-0 opacity-0'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};

// ... DashboardTab, ResolveTab, LibraryTab, AssistantTab, LoginScreen are unchanged from previous working version ...
// I am including them fully to prevent "missing component" errors which might be causing the user's issue.

const DashboardTab = ({ lang, setTab }: { lang: Language, setTab: (t: Tab) => void }) => {
  const [facts, setFacts] = useState<LegalFact[]>([]);
  const t = translations[lang];

  useEffect(() => {
    GeminiService.getLegalFacts(lang).then(setFacts);
  }, [lang]);

  return (
    <div className="px-6 py-8 pb-32 animate-in fade-in max-w-6xl mx-auto">
      <div className="mb-10 text-center">
        <h2 className="text-5xl md:text-6xl font-bold text-[#1D1D1F] dark:text-white tracking-tight mb-4">
          {t.dashboardTitle}
        </h2>
        <p className="text-xl text-gray-500 dark:text-gray-400 font-light">
          {t.dashboardDesc}
        </p>
      </div>

      <div className="relative overflow-hidden rounded-[2.5rem] bg-[#1D1D1F] dark:bg-white text-white dark:text-black p-8 md:p-12 mb-12 shadow-2xl cursor-pointer group" onClick={() => setTab(Tab.DISPUTES)}>
        <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-orange-500 to-amber-600 rounded-full blur-[100px] opacity-40 group-hover:opacity-60 transition-opacity"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-center md:text-left">
            <span className="bg-white/10 dark:bg-black/10 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-orange-400 dark:text-orange-600 mb-4 inline-block">
              {t.appTitle}
            </span>
            <h3 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">{t.welcome}</h3>
            <p className="text-gray-300 dark:text-gray-600 text-lg mb-8 max-w-lg">{t.resolveDesc}</p>
            <button className="bg-orange-500 text-white px-8 py-3 rounded-full font-bold shadow-lg shadow-orange-500/30 hover:scale-105 transition-transform flex items-center gap-2 mx-auto md:mx-0">
               {t.tabResolve} <ArrowRight size={18} />
            </button>
          </div>
          <div className="w-48 h-48 bg-white/5 dark:bg-black/5 rounded-full flex items-center justify-center backdrop-blur-sm border border-white/10 dark:border-black/5 animate-float">
             <Scale size={64} className="text-orange-500" />
          </div>
        </div>
      </div>

      <h3 className="text-2xl font-bold text-[#1D1D1F] dark:text-white mb-6 pl-2">Daily Knowledge</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {facts.length > 0 ? facts.map((fact, i) => (
          <GlassCard key={i} className="p-8 min-h-[200px] flex flex-col justify-between group">
             <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center mb-4 text-orange-600 dark:text-orange-400">
               <Info size={20} />
             </div>
             <p className="text-lg font-medium text-[#1D1D1F] dark:text-gray-200 leading-relaxed mb-4">"{fact.fact}"</p>
             <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{fact.category}</span>
          </GlassCard>
        )) : (
          [1,2,3].map(i => (
             <div key={i} className="h-48 rounded-[2rem] bg-gray-100 dark:bg-white/5 animate-pulse"></div>
          ))
        )}
      </div>
    </div>
  )
}

const VisualStats = () => (
   <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
      <div className="bg-white dark:bg-[#1C1C1E] p-6 rounded-3xl border border-gray-100 dark:border-white/5 shadow-sm">
         <h4 className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4 flex items-center gap-2">
            <TrendingUp size={16} /> Legal Trends
         </h4>
         <div className="flex items-end gap-2 h-32">
            {[40, 65, 30, 80, 55, 90, 70].map((h, i) => (
               <div key={i} className="flex-1 flex flex-col justify-end gap-2 group">
                  <div 
                     className="w-full bg-blue-100 dark:bg-blue-900/30 rounded-t-lg transition-all duration-500 group-hover:bg-blue-500" 
                     style={{ height: `${h}%` }}
                  ></div>
               </div>
            ))}
         </div>
      </div>
      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 p-6 rounded-3xl text-white shadow-lg">
         <h4 className="text-sm font-bold text-indigo-100 uppercase tracking-widest mb-2">Most Searched</h4>
         <div className="space-y-4 mt-4">
            {['Consumer Rights', 'Traffic Fines', 'Cyber Fraud'].map((item, i) => (
               <div key={i} className="flex items-center justify-between">
                  <span className="font-medium">{item}</span>
                  <div className="w-24 h-2 bg-white/20 rounded-full overflow-hidden">
                     <div className="h-full bg-white rounded-full" style={{ width: `${80 - (i*15)}%` }}></div>
                  </div>
               </div>
            ))}
         </div>
      </div>
   </div>
);

const LibraryTab = ({ lang }: { lang: Language }) => {
  const t = translations[lang];
  const [query, setQuery] = useState("");
  const [domain, setDomain] = useState<string | null>(null);
  const [state, setState] = useState<string | null>(null);
  const [lawType, setLawType] = useState<string | null>(null);
  const [actName, setActName] = useState("");
  const [results, setResults] = useState<LawResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [bookmarks, setBookmarks] = useState<LawResult[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('civic_bookmarks');
    if (saved) setBookmarks(JSON.parse(saved));
  }, []);

  const toggleBookmark = (law: LawResult) => {
    const isBookmarked = bookmarks.some(b => b.title === law.title && b.section === law.section);
    let newBookmarks;
    if (isBookmarked) {
      newBookmarks = bookmarks.filter(b => !(b.title === law.title && b.section === law.section));
    } else {
      newBookmarks = [...bookmarks, law];
    }
    setBookmarks(newBookmarks);
    localStorage.setItem('civic_bookmarks', JSON.stringify(newBookmarks));
  };

  const handleSearch = async (overrideQuery?: string) => {
    if (!query.trim() && !actName && !domain && !state && !lawType) return;
    setLoading(true);
    setResults([]);
    try {
      const data = await GeminiService.searchLawLibrary(query, domain, state, lawType, actName, lang);
      setResults(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const domains = [
    { id: 'Criminal', icon: Gavel, color: 'text-rose-500', bg: 'bg-rose-50 dark:bg-rose-900/20', label: 'Criminal Law' },
    { id: 'Civil', icon: Scale, color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20', label: 'Civil Rights' },
    { id: 'Corporate', icon: Briefcase, color: 'text-slate-500', bg: 'bg-slate-50 dark:bg-slate-900/20', label: 'Corporate' },
    { id: 'Family', icon: Users, color: 'text-pink-500', bg: 'bg-pink-50 dark:bg-pink-900/20', label: 'Family Law' },
    { id: 'Traffic', icon: Car, color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-900/20', label: 'Traffic & Fines' },
    { id: 'Consumer', icon: ShoppingBag, color: 'text-emerald-500', bg: 'bg-emerald-50 dark:bg-emerald-900/20', label: 'Consumer Rights' },
    { id: 'Cyber', icon: Smartphone, color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20', label: 'Cyber Crime' },
    { id: 'Property', icon: ShieldCheck, color: 'text-indigo-500', bg: 'bg-indigo-50 dark:bg-indigo-900/20', label: 'Property Law' },
  ];
  
  const states = ['Central', 'Karnataka', 'Maharashtra', 'Delhi', 'Tamil Nadu', 'Uttar Pradesh'];

  return (
    <div className="px-6 py-8 pb-32 animate-in fade-in max-w-6xl mx-auto min-h-screen flex flex-col">
       <div className="mb-8 text-center relative">
         <h2 className="text-4xl md:text-5xl font-bold text-[#1D1D1F] dark:text-white tracking-tight mb-2">
           {t.libTitle}
         </h2>
         <p className="text-gray-500 dark:text-gray-400 text-lg mb-6">{t.libDesc}</p>
         <VisualStats />
       </div>

       <div className="sticky top-[80px] z-30 mb-4 space-y-4">
         <div className="bg-white/80 dark:bg-[#1C1C1E]/80 backdrop-blur-xl p-4 rounded-3xl shadow-xl border border-white/20 dark:border-white/5">
            <div className="flex flex-col gap-4">
              <div className="flex gap-2">
                 <div className="flex-1 relative">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                    <input 
                      type="text" 
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder={t.libSearchPlaceholder}
                      className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-black/20 rounded-2xl border-none outline-none focus:ring-2 focus:ring-orange-500/50 transition-all text-[#1D1D1F] dark:text-white placeholder:text-gray-400"
                      onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    />
                 </div>
                 <button 
                   onClick={() => handleSearch()}
                   disabled={loading}
                   className="bg-[#1D1D1F] dark:bg-white text-white dark:text-black px-6 rounded-2xl font-bold hover:scale-105 active:scale-95 transition-all disabled:opacity-50"
                 >
                   {loading ? <RefreshCw className="animate-spin" /> : <ArrowRight />}
                 </button>
              </div>

              <div className="flex flex-wrap gap-2 justify-center">
                 <select 
                    value={lawType || ''} 
                    onChange={(e) => setLawType(e.target.value || null)}
                    className="px-4 py-2 rounded-xl text-sm font-medium border bg-white dark:bg-white/5 border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 outline-none"
                 >
                    <option value="">Any Type</option>
                    <option value="Central">Central</option>
                    <option value="State">State</option>
                 </select>
                 
                 <input 
                    type="text" 
                    placeholder="Specific Act Name (Optional)" 
                    value={actName}
                    onChange={(e) => setActName(e.target.value)}
                    className="px-4 py-2 rounded-xl text-sm font-medium border bg-white dark:bg-white/5 border-gray-200 dark:border-white/10 text-gray-600 dark:text-gray-300 outline-none min-w-[200px]"
                 />
              </div>
            </div>
            
            <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar pb-2">
               {states.map(s => (
                  <button 
                    key={s}
                    onClick={() => setState(state === s ? null : s)}
                    className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all border ${state === s ? 'bg-orange-500 border-orange-500 text-white' : 'bg-transparent border-gray-200 dark:border-white/10 text-gray-500 dark:text-gray-400 hover:border-orange-500'}`}
                  >
                    {s}
                  </button>
               ))}
            </div>
         </div>
       </div>
       
       <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
         {domains.map(d => (
           <button 
             key={d.id}
             onClick={() => setDomain(domain === d.id ? null : d.id)}
             className={`p-4 rounded-2xl border transition-all flex flex-col items-center gap-2 text-center ${domain === d.id ? 'bg-[#1D1D1F] dark:bg-white border-transparent shadow-lg transform scale-105' : 'bg-white dark:bg-white/5 border-gray-100 dark:border-white/5 hover:border-orange-300'}`}
           >
             <div className={`p-2 rounded-full ${d.bg} ${d.color}`}>
               <d.icon size={20} />
             </div>
             <span className={`text-xs font-bold ${domain === d.id ? 'text-white dark:text-black' : 'text-gray-600 dark:text-gray-300'}`}>{d.label}</span>
           </button>
         ))}
       </div>

       {/* Bookmarks Section */}
       {!query && bookmarks.length > 0 && (
          <div className="mb-8">
             <h3 className="text-xl font-bold mb-4 flex items-center gap-2"><Bookmark size={20} className="text-orange-500"/> Saved Laws</h3>
             <div className="space-y-4">
               {bookmarks.map((r, i) => (
                  <GlassCard key={i} className="p-4 border-l-4 border-l-orange-500">
                     <div className="flex justify-between items-start">
                        <div>
                           <span className="text-xs font-bold text-gray-500">{r.title}</span>
                           <h4 className="font-bold">{r.section}</h4>
                        </div>
                        <button onClick={() => toggleBookmark(r)} className="text-orange-500 hover:text-red-500"><Trash2 size={16}/></button>
                     </div>
                     <p className="text-sm text-gray-600 mt-2 line-clamp-2">{r.description}</p>
                  </GlassCard>
               ))}
             </div>
          </div>
       )}

       {/* Results */}
       <div className="space-y-4">
          {results.map((r, i) => {
             const isBookmarked = bookmarks.some(b => b.title === r.title && b.section === r.section);
             return (
             <GlassCard key={i} className="p-6 group hover:border-orange-500/30">
                <div className="flex justify-between items-start mb-2">
                   <div>
                      <span className="text-xs font-bold text-orange-500 bg-orange-50 dark:bg-orange-900/20 px-2 py-1 rounded-md mb-2 inline-block">{r.section}</span>
                      <h3 className="text-xl font-bold text-[#1D1D1F] dark:text-white group-hover:text-orange-500 transition-colors">{r.title}</h3>
                   </div>
                   <div className="flex flex-col items-end gap-2">
                      <div className="bg-gray-100 dark:bg-white/10 px-3 py-1 rounded-full text-xs font-bold text-gray-500 dark:text-gray-300">
                         {r.type}
                      </div>
                      <button 
                        onClick={() => toggleBookmark(r)}
                        className={`p-2 rounded-full transition-colors ${isBookmarked ? 'bg-orange-100 text-orange-600' : 'hover:bg-gray-100 text-gray-400'}`}
                      >
                         <Bookmark size={18} fill={isBookmarked ? "currentColor" : "none"} />
                      </button>
                   </div>
                </div>
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">{r.description}</p>
                <div className="flex items-center gap-2 text-rose-500 bg-rose-50 dark:bg-rose-900/10 p-3 rounded-xl border border-rose-100 dark:border-rose-900/20">
                   <FileWarning size={16} />
                   <span className="text-sm font-semibold">{r.punishment}</span>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100 dark:border-white/5 flex justify-between items-center">
                   <span className="text-xs text-gray-400">Relevance: {r.relevance}</span>
                   <FeedbackButtons onFeedback={() => {}} lang={lang} />
                </div>
             </GlassCard>
          )})}
          {results.length === 0 && !loading && !bookmarks.length && (
             <div className="text-center py-20 opacity-50">
                <BookOpen size={48} className="mx-auto mb-4 text-gray-300" />
                <p>Search specifically for acts or describe a situation.</p>
             </div>
          )}
       </div>
    </div>
  );
};

const DisputeChatbot = ({ lang }: { lang: Language }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{role: string, text: string}[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const newMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, newMsg]);
    setInput("");
    setLoading(true);
    
    try {
      const history = messages.map(m => ({ role: m.role, parts: [{ text: m.text }] }));
      const response = await GeminiService.chatWithDisputeGuide(history, input, lang);
      setMessages(prev => [...prev, { role: 'model', text: response }]);
    } catch (e) {
      setMessages(prev => [...prev, { role: 'model', text: "Service temporarily unavailable." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-8 mb-8">
       <button 
         onClick={() => setIsOpen(!isOpen)}
         className="w-full flex items-center justify-between p-4 bg-indigo-50 dark:bg-indigo-900/20 rounded-2xl border border-indigo-100 dark:border-indigo-800/30 text-indigo-700 dark:text-indigo-300 font-bold transition-all hover:bg-indigo-100 dark:hover:bg-indigo-900/40"
       >
         <div className="flex items-center gap-3">
            <div className="bg-white dark:bg-white/10 p-2 rounded-full">
               <Bot size={20} />
            </div>
            <span>Dispute Resolution Assistant</span>
         </div>
         {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
       </button>

       {isOpen && (
         <div className="mt-2 bg-white dark:bg-[#1C1C1E] rounded-2xl border border-gray-200 dark:border-white/10 shadow-lg overflow-hidden animate-in slide-in-from-top-2">
            <div className="h-64 overflow-y-auto p-4 space-y-3 bg-gray-50 dark:bg-black/20">
               {messages.length === 0 && (
                  <p className="text-center text-sm text-gray-400 mt-8">Ask about legal procedures, documents, or timelines.</p>
               )}
               {messages.map((m, i) => (
                  <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                     <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${m.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-none' : 'bg-white dark:bg-white/10 text-gray-800 dark:text-gray-200 shadow-sm rounded-tl-none'}`}>
                        {m.text}
                     </div>
                  </div>
               ))}
               {loading && (
                  <div className="flex justify-start">
                     <div className="bg-white dark:bg-white/10 p-3 rounded-2xl rounded-tl-none">
                        <div className="flex gap-1">
                           <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></div>
                           <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-75"></div>
                           <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-150"></div>
                        </div>
                     </div>
                  </div>
               )}
               <div ref={messagesEndRef}></div>
            </div>
            <div className="p-3 bg-white dark:bg-[#1C1C1E] border-t border-gray-100 dark:border-white/5 flex gap-2 items-center">
               <VoiceInput onText={(t) => setInput(prev => prev + " " + t)} lang={lang} />
               <input 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Type or speak your question..."
                  className="flex-1 bg-gray-100 dark:bg-white/5 px-4 py-2 rounded-xl text-sm outline-none text-[#1D1D1F] dark:text-white"
               />
               <button onClick={handleSend} disabled={!input || loading} className="bg-indigo-600 text-white p-2 rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-50">
                  <ArrowRight size={18} />
               </button>
            </div>
         </div>
       )}
    </div>
  )
}

const ProcessTimeline = ({ category }: { category: ResolverCategory }) => {
  const getSteps = () => {
    switch (category) {
      case ResolverCategory.TRAFFIC:
        return ["Verify Challan", "Dispute Online/Court", "Lok Adalat"];
      case ResolverCategory.CONSUMER:
        return ["Legal Notice", "Mediation", "Consumer Forum"];
      case ResolverCategory.BANKING:
        return ["Bank Grievance", "RBI Ombudsman", "Consumer Court"];
      case ResolverCategory.FLIGHT:
        return ["Airline Nodal", "AirSewa Portal", "DGCA/Court"];
      default:
        return ["Notice", "Escalation", "Legal Action"];
    }
  };

  const steps = getSteps();

  return (
    <div className="flex items-center justify-between mb-8 relative px-4">
      <div className="absolute left-0 top-1/2 w-full h-0.5 bg-gray-200 dark:bg-white/10 -z-10"></div>
      {steps.map((step, i) => (
        <div key={i} className="flex flex-col items-center bg-white dark:bg-[#1C1C1E] px-2 py-1 rounded-lg">
          <div className="w-8 h-8 rounded-full bg-blue-500 text-white flex items-center justify-center text-xs font-bold mb-2 shadow-lg ring-4 ring-white dark:ring-[#1C1C1E]">
            {i + 1}
          </div>
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">{step}</span>
        </div>
      ))}
    </div>
  );
};

const ResolveTab = ({ lang }: { lang: Language }) => {
  const t = translations[lang];
  const [file, setFile] = useState<File | null>(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GeneratedDraft | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<ResolverCategory | null>(null);
  const [editableDraft, setEditableDraft] = useState("");
  const [hasSavedDraft, setHasSavedDraft] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('civic_resolve_draft');
    if (saved) setHasSavedDraft(true);
  }, []);

  useEffect(() => {
    if (result) {
      setEditableDraft(result.draft);
      setShowConfetti(true);
      setTimeout(() => setShowConfetti(false), 5000);
    }
  }, [result]);

  const handleAnalyze = async () => {
    if (!file && !text) return;
    setLoading(true);
    try {
      let data;
      if (file) {
        if (file.type.startsWith('video/')) {
           data = await GeminiService.analyzeVideoEvidence(file, lang);
        } else {
           data = await GeminiService.analyzeDocument(file, selectedCategory || "General Dispute", lang);
        }
      } else {
        data = await GeminiService.analyzeComplaintText(text, selectedCategory || "General Dispute", lang);
      }
      setResult({ ...data, type: 'DISPUTE' });
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveDraft = () => {
    localStorage.setItem('civic_resolve_draft', JSON.stringify({
      text,
      category: selectedCategory,
      result: result ? { ...result, draft: editableDraft } : null,
      timestamp: new Date().toISOString()
    }));
    setHasSavedDraft(true);
    alert("Draft saved successfully!");
  };

  const handleLoadDraft = () => {
    try {
      const saved = JSON.parse(localStorage.getItem('civic_resolve_draft') || '{}');
      if (saved.text) setText(saved.text);
      if (saved.category) setSelectedCategory(saved.category);
      if (saved.result) {
         setResult(saved.result);
         setEditableDraft(saved.result.draft);
      }
    } catch (e) {
      console.error("Failed to load draft", e);
    }
  };

  // Enhanced Categories
  const categories = [
    { 
      id: ResolverCategory.CONSUMER, 
      icon: ShoppingBag, 
      color: "text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20", 
      label: "Consumer", 
      complexity: 60,
      steps: [Mail, Handshake, Gavel],
      desc: "Defective goods, service issues"
    },
    { 
      id: ResolverCategory.TRAFFIC, 
      icon: Car, 
      color: "text-orange-500 bg-orange-50 dark:bg-orange-900/20", 
      label: "Traffic", 
      complexity: 30,
      steps: [FileText, Gavel],
      desc: "Wrong challans, impounded vehicle"
    },
    { 
      id: ResolverCategory.BANKING, 
      icon: Landmark, 
      color: "text-blue-500 bg-blue-50 dark:bg-blue-900/20", 
      label: "Banking", 
      complexity: 80,
      steps: [Mail, ShieldCheck, Gavel],
      desc: "Fraud transactions, UPI errors"
    },
    { 
      id: ResolverCategory.FLIGHT, 
      icon: Briefcase, 
      color: "text-purple-500 bg-purple-50 dark:bg-purple-900/20", 
      label: "Travel", 
      complexity: 40,
      steps: [Mail, Globe],
      desc: "Refunds, cancellations"
    },
  ];

  const handlePrint = () => {
    const printWindow = window.open('', '', 'width=800,height=600');
    if (printWindow) {
      printWindow.document.write(`
        <html>
          <head>
            <title>CivicResolve Draft</title>
            <style>
              body { font-family: 'Times New Roman', serif; padding: 40px; line-height: 1.6; color: #000; }
              .header { text-align: center; border-bottom: 2px solid #000; padding-bottom: 20px; margin-bottom: 30px; }
              h1 { margin: 0; font-size: 24px; text-transform: uppercase; }
              .content { white-space: pre-wrap; font-size: 12pt; }
              .footer { margin-top: 50px; font-size: 10pt; color: #666; text-align: center; border-top: 1px solid #ccc; padding-top: 10px; }
            </style>
          </head>
          <body>
            <div class="header">
              <h1>Legal Notice Draft</h1>
              <p>Generated by CivicResolve AI</p>
            </div>
            <div class="content">${editableDraft}</div>
            <div class="footer">
              Disclaimer: This is an AI-generated draft. Please consult a qualified lawyer before sending.
            </div>
          </body>
        </html>
      `);
      printWindow.document.close();
      printWindow.focus();
      printWindow.print();
      printWindow.close();
    }
  };

  return (
    <div className="px-6 py-8 pb-32 animate-in fade-in max-w-6xl mx-auto">
      {showConfetti && <Confetti />}
      <h2 className="text-4xl font-bold mb-2 text-[#1D1D1F] dark:text-white">{t.tabResolve}</h2>
      <p className="text-gray-500 dark:text-gray-400 mb-8">{t.resolveDesc}</p>

      {!result && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id as any)}
              className={`relative p-6 rounded-3xl border transition-all text-left group overflow-hidden ${selectedCategory === cat.id ? 'bg-[#1D1D1F] dark:bg-white border-transparent shadow-xl transform scale-[1.02]' : 'bg-white dark:bg-[#1C1C1E] border-gray-100 dark:border-white/5 hover:border-orange-300 hover:shadow-md'}`}
            >
              <div className="flex justify-between items-start mb-4">
                 <div className={`p-3 rounded-2xl ${cat.color} ${selectedCategory === cat.id ? 'bg-white/20 text-white dark:bg-black/10 dark:text-black' : ''}`}>
                   <cat.icon size={24} />
                 </div>
                 <div className="flex -space-x-2">
                    {cat.steps.map((StepIcon, i) => (
                       <div key={i} className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedCategory === cat.id ? 'bg-white/20 border-white/10' : 'bg-gray-100 border-white dark:bg-white/10 dark:border-[#1C1C1E]'}`}>
                          <StepIcon size={10} className={selectedCategory === cat.id ? 'text-white dark:text-black' : 'text-gray-400'} />
                       </div>
                    ))}
                 </div>
              </div>
              
              <h3 className={`font-bold text-lg mb-1 ${selectedCategory === cat.id ? 'text-white dark:text-black' : 'text-[#1D1D1F] dark:text-white'}`}>{cat.label}</h3>
              <p className={`text-xs mb-4 ${selectedCategory === cat.id ? 'text-white/60 dark:text-black/60' : 'text-gray-400'}`}>{cat.desc}</p>
              
              <div className="w-full h-1.5 bg-gray-100 dark:bg-white/10 rounded-full overflow-hidden">
                 <div 
                   className={`h-full rounded-full transition-all duration-1000 ${selectedCategory === cat.id ? 'bg-white dark:bg-black' : 'bg-orange-500'}`} 
                   style={{ width: `${cat.complexity}%` }}
                 ></div>
              </div>
              <div className={`flex justify-between mt-1 text-[10px] font-bold uppercase tracking-wider ${selectedCategory === cat.id ? 'text-white/40 dark:text-black/40' : 'text-gray-300'}`}>
                 <span>Complexity</span>
                 <span>{cat.complexity}%</span>
              </div>
            </button>
          ))}
        </div>
      )}

      {selectedCategory && !result && <ProcessTimeline category={selectedCategory} />}

      <DisputeChatbot lang={lang} />

      {!result ? (
        <div className="space-y-6">
           <GlassCard className="p-8 border-dashed border-2 border-gray-300 dark:border-white/20">
              <input 
                type="file" 
                id="doc-upload" 
                className="hidden" 
                accept="image/*,application/pdf,video/*"
                onChange={(e) => setFile(e.target.files?.[0] || null)} 
              />
              <label htmlFor="doc-upload" className="flex flex-col items-center cursor-pointer gap-4">
                 <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center text-blue-500">
                    {file?.type.startsWith('video/') ? <Video size={32} /> : <Upload size={32} />}
                 </div>
                 <div className="text-center">
                    <span className="font-bold text-lg text-[#1D1D1F] dark:text-white block">{file ? file.name : t.uploadDoc}</span>
                    <span className="text-sm text-gray-400">PDF, Images, or Video Evidence</span>
                 </div>
              </label>
           </GlassCard>

           <div className="flex items-center gap-4 text-gray-400">
              <div className="h-px bg-gray-200 dark:bg-white/10 flex-1"></div>
              <span className="text-xs font-bold">{t.or}</span>
              <div className="h-px bg-gray-200 dark:bg-white/10 flex-1"></div>
           </div>

           <GlassCard className="p-6">
              <div className="flex justify-end gap-2 mb-2">
                 {hasSavedDraft && (
                    <button 
                      onClick={handleLoadDraft} 
                      className="text-xs flex items-center gap-1 bg-gray-100 dark:bg-white/10 px-3 py-1.5 rounded-lg font-bold text-gray-600 dark:text-gray-300 hover:bg-gray-200 transition-colors"
                    >
                       <RotateCcw size={14} /> Load Saved
                    </button>
                 )}
                 <button 
                   onClick={handleSaveDraft} 
                   disabled={!text && !selectedCategory}
                   className="text-xs flex items-center gap-1 bg-indigo-50 dark:bg-indigo-900/20 px-3 py-1.5 rounded-lg font-bold text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 transition-colors disabled:opacity-50"
                 >
                    <Save size={14} /> Save Progress
                 </button>
              </div>
              <textarea 
                className="w-full bg-transparent border-none outline-none text-lg text-[#1D1D1F] dark:text-white placeholder:text-gray-400 min-h-[120px] resize-none"
                placeholder={t.recordComplaint + "..."}
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-gray-100 dark:border-white/5">
                 <VoiceInput onText={setText} lang={lang} />
                 <ButtonPrimary onClick={handleAnalyze} disabled={loading || (!file && !text)} className="w-auto px-8 py-3">
                    {loading ? t.analyzing : t.next} <ArrowRight size={18} />
                 </ButtonPrimary>
              </div>
           </GlassCard>
        </div>
      ) : (
        <div className="space-y-8 animate-slide-up">
           <GlassCard className="p-8 bg-gradient-to-br from-white to-gray-50 dark:from-[#1C1C1E] dark:to-black">
              <div className="flex justify-between items-start mb-6">
                 <h3 className="text-2xl font-bold text-[#1D1D1F] dark:text-white">Case Analysis</h3>
                 <button onClick={() => setResult(null)} className="text-gray-400 hover:text-black dark:hover:text-white">
                    <X size={24} />
                 </button>
              </div>
              
              <div className="mb-8">
                 <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-2">Summary</h4>
                 <p className="text-lg text-gray-700 dark:text-gray-200 leading-relaxed">{result.summary}</p>
              </div>

              <div className="mb-8">
                 <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Escalation Ladder</h4>
                 <EscalationVisualizer ladder={result.escalation} />
              </div>

              <div>
                 <div className="flex items-center justify-between mb-4">
                    <h4 className="text-sm font-bold text-gray-400 uppercase tracking-widest">Legal Draft (Editable)</h4>
                    <div className="flex items-center gap-2">
                       <button 
                         onClick={handleSaveDraft}
                         className="text-xs bg-indigo-50 text-indigo-600 px-3 py-1 rounded-lg font-bold flex items-center gap-1 hover:bg-indigo-100"
                       >
                          <Save size={12} /> Save Edits
                       </button>
                       <div className="flex items-center gap-1 text-xs text-gray-400">
                          <Edit3 size={12} /> You can edit below
                       </div>
                    </div>
                 </div>
                 
                 <div className="relative group">
                    <textarea 
                       value={editableDraft}
                       onChange={(e) => setEditableDraft(e.target.value)}
                       className="w-full h-96 p-6 bg-white dark:bg-black/40 border border-gray-200 dark:border-white/10 rounded-2xl font-mono text-sm leading-relaxed resize-y outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all text-[#1D1D1F] dark:text-gray-200 shadow-inner"
                    />
                 </div>

                 <div className="flex gap-4 mt-4">
                    <ButtonSecondary icon={Share2}>Share</ButtonSecondary>
                    <ButtonSecondary icon={Printer} onClick={handlePrint}>Print / PDF</ButtonSecondary>
                    <ButtonPrimary icon={Check}>Mark Resolved</ButtonPrimary>
                 </div>
              </div>
           </GlassCard>
        </div>
      )}
    </div>
  );
};

const GuardianTab = ({ lang }: { lang: Language }) => {
  const t = translations[lang];
  const [file, setFile] = useState<File | null>(null);
  const [userType, setUserType] = useState<PropertyUserType>('TENANT');
  const [action, setAction] = useState<PropertyAction>(PropertyAction.MAINTENANCE);
  const [contextText, setContextText] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleAnalyze = async () => {
    if (!file && !contextText.trim()) return;
    setLoading(true);
    try {
      const data = await GeminiService.generatePropertyDocument(file, action, contextText, lang);
      setResult(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const tenantActions = [
    { id: PropertyAction.MAINTENANCE, icon: Wrench, label: "Request Maintenance", desc: "Plumbing, electrical, or structural repairs." },
    { id: PropertyAction.VACATE, icon: LogOut, label: "Notice to Vacate", desc: "Inform landlord about moving out." },
  ];

  const landlordActions = [
    { id: PropertyAction.LEASE, icon: FileSignature, label: "Draft Lease Agreement", desc: "Create a new rental contract." },
    { id: PropertyAction.DEMAND, icon: Coins, label: "Rent Demand Notice", desc: "Formal notice for unpaid rent." },
    { id: PropertyAction.EVICTION, icon: Siren, label: "Eviction Notice", desc: "Section 106 notice for lease violation." },
  ];

  const currentActions = userType === 'TENANT' ? tenantActions : landlordActions;

  return (
    <div className="px-6 py-8 pb-32 animate-in fade-in max-w-6xl mx-auto">
      <h2 className="text-4xl font-bold mb-2 text-[#1D1D1F] dark:text-white">{t.guardianTitle}</h2>
      <p className="text-gray-500 dark:text-gray-400 mb-8">{t.guardianDesc}</p>

      {!result ? (
        <div className="space-y-8">
           {/* Huge User Type Toggle */}
           <div className="grid grid-cols-2 gap-4 mb-8">
              <button 
                onClick={() => { setUserType('TENANT'); setAction(PropertyAction.MAINTENANCE); }}
                className={`p-6 rounded-[2rem] border-2 transition-all flex flex-col items-center gap-3 ${userType === 'TENANT' ? 'border-green-500 bg-green-50 dark:bg-green-900/20 shadow-lg scale-[1.02]' : 'border-transparent bg-white dark:bg-white/5 opacity-60 hover:opacity-100'}`}
              >
                <div className={`p-4 rounded-full ${userType === 'TENANT' ? 'bg-green-500 text-white' : 'bg-gray-100 text-gray-500'}`}>
                   <Users size={32} />
                </div>
                <span className={`font-bold text-lg ${userType === 'TENANT' ? 'text-green-700 dark:text-green-400' : 'text-gray-500'}`}>I am a Tenant</span>
              </button>
              
              <button 
                onClick={() => { setUserType('LANDLORD'); setAction(PropertyAction.LEASE); }}
                className={`p-6 rounded-[2rem] border-2 transition-all flex flex-col items-center gap-3 ${userType === 'LANDLORD' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-lg scale-[1.02]' : 'border-transparent bg-white dark:bg-white/5 opacity-60 hover:opacity-100'}`}
              >
                <div className={`p-4 rounded-full ${userType === 'LANDLORD' ? 'bg-blue-500 text-white' : 'bg-gray-100 text-gray-500'}`}>
                   <Home size={32} />
                </div>
                <span className={`font-bold text-lg ${userType === 'LANDLORD' ? 'text-blue-700 dark:text-blue-400' : 'text-gray-500'}`}>I am a Landlord</span>
              </button>
           </div>

           {/* Action Selection */}
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-in fade-in slide-in-from-bottom-4 duration-500">
             {currentActions.map((act) => (
                <button
                   key={act.id}
                   onClick={() => setAction(act.id)}
                   className={`p-6 rounded-3xl border text-left transition-all ${action === act.id ? 'bg-[#1D1D1F] dark:bg-white border-transparent text-white dark:text-black shadow-xl transform scale-[1.02]' : 'bg-white dark:bg-[#1C1C1E] border-gray-100 dark:border-white/5 hover:border-orange-300'}`}
                >
                   <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${action === act.id ? 'bg-white/20 text-white dark:bg-black/10 dark:text-black' : 'bg-orange-50 text-orange-500 dark:bg-white/5'}`}>
                      <act.icon size={24} />
                   </div>
                   <h3 className="font-bold text-lg mb-1">{act.label}</h3>
                   <p className={`text-xs ${action === act.id ? 'text-white/60 dark:text-black/60' : 'text-gray-400'}`}>{act.desc}</p>
                </button>
             ))}
           </div>

           <GlassCard className="p-8 space-y-6">
              <h3 className="font-bold text-lg flex items-center gap-2">
                 <Edit3 size={18} className="text-orange-500" /> Provide Details
              </h3>
              
              {/* Context Input */}
              <div className="space-y-2">
                 <label className="text-xs font-bold text-gray-400 uppercase tracking-wide">Context / Details</label>
                 <textarea 
                    className="w-full bg-gray-50 dark:bg-black/20 rounded-2xl p-4 min-h-[120px] outline-none border border-transparent focus:border-orange-500/50 transition-all text-[#1D1D1F] dark:text-white"
                    placeholder="e.g., 'Leaky roof in master bedroom since last Tuesday' or 'Rent of Rs. 15,000 for 11 months'..."
                    value={contextText}
                    onChange={(e) => setContextText(e.target.value)}
                 />
              </div>

              <ButtonPrimary onClick={handleAnalyze} disabled={loading || (!contextText && !file)} className="w-full">
                 {loading ? t.analyzing : "Generate Document"} <ArrowRight size={18} />
              </ButtonPrimary>
           </GlassCard>
        </div>
      ) : (
        <div className="space-y-6 animate-slide-up">
           <GlassCard className="p-8 bg-white dark:bg-[#1C1C1E]">
              <div className="flex justify-between items-start mb-6">
                 <div>
                    <span className="text-xs font-bold text-orange-500 bg-orange-50 dark:bg-orange-900/20 px-2 py-1 rounded-md mb-2 inline-block">Generated Draft</span>
                    <h3 className="font-bold text-2xl text-[#1D1D1F] dark:text-white">Legal Document</h3>
                 </div>
                 <button onClick={() => setResult(null)} className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full"><X size={20} /></button>
              </div>
              
              <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/10 rounded-xl border border-blue-100 dark:border-blue-900/20">
                 <h4 className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase mb-1">Summary</h4>
                 <p className="text-sm text-blue-900 dark:text-blue-200">{result.summary}</p>
              </div>

              <textarea 
                 readOnly 
                 value={result.draft} 
                 className="w-full h-96 p-4 bg-gray-50 dark:bg-black/30 border border-gray-200 dark:border-white/10 rounded-xl font-mono text-sm leading-relaxed resize-none outline-none mb-6"
              />

              <div className="flex gap-4">
                 <ButtonSecondary icon={Copy} onClick={() => navigator.clipboard.writeText(result.draft)}>Copy Text</ButtonSecondary>
                 <ButtonPrimary icon={Check}>Finalize</ButtonPrimary>
              </div>
           </GlassCard>
        </div>
      )}
    </div>
  );
};

const CommunityTab = ({ lang }: { lang: Language }) => {
  const t = translations[lang];
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [petition, setPetition] = useState<any>(null);
  const [showShareToast, setShowShareToast] = useState(false);
  const [activeView, setActiveView] = useState<'FEED' | 'REPORT' | 'LEADERBOARD'>('FEED');
  const [showVolunteerModal, setShowVolunteerModal] = useState(false);
  const [isRegistered, setIsRegistered] = useState(false);
  const [volunteerName, setVolunteerName] = useState("");
  const [volunteerRole, setVolunteerRole] = useState("");
  const [showConfetti, setShowConfetti] = useState(false);

  const handleReport = async () => {
    if (!file) return;
    setLoading(true);
    try {
      const { title, description } = await GeminiService.analyzeCivicImage(file);
      // Simulate location
      const loc = "Ward 45, Indiranagar, Bangalore"; 
      const letter = await GeminiService.generateCivicLetter(title, 1, loc);
      setPetition({ title, description, letter, location: loc, signatures: 1 });
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleShare = () => {
    setShowShareToast(true);
    setTimeout(() => setShowShareToast(false), 3000);
  };

  const handleRegister = () => {
    if (!volunteerName) return;
    setIsRegistered(true);
    setShowVolunteerModal(false);
    setActiveView('LEADERBOARD');
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 5000);
  };

  const volunteers = [
    { id: 1, name: "Adv. Priya Sharma", role: "Legal Aid", solved: 124, badge: "Gold", color: "from-yellow-400 to-amber-600" },
    { id: 2, name: "Ramesh Gowda", role: "Civic Activist", solved: 89, badge: "Silver", color: "from-slate-300 to-slate-500" },
    { id: 3, name: "Dr. Ali Khan", role: "Social Worker", solved: 45, badge: "Bronze", color: "from-orange-400 to-rose-500" },
  ];

  const allVolunteers = isRegistered 
    ? [...volunteers, { id: 99, name: volunteerName + " (You)", role: volunteerRole || "Volunteer", solved: 0, badge: "New", color: "from-green-400 to-emerald-600" }]
    : volunteers;

  const reports = [
     { id: 1, title: "Large Pothole on Main Road", location: "Koramangala 4th Block", status: "Resolved", time: "2 days ago", image: "https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&q=80&w=200" },
     { id: 2, title: "Streetlight Malfunction", location: "Indiranagar Double Road", status: "Pending", time: "4 hours ago", image: "https://images.unsplash.com/photo-1550478083-d34e9e04874c?auto=format&fit=crop&q=80&w=200" },
     { id: 3, title: "Garbage Dump Not Cleared", location: "Whitefield Main Road", status: "Pending", time: "1 day ago", image: "https://images.unsplash.com/photo-1530587191325-3db32d826c18?auto=format&fit=crop&q=80&w=200" },
  ];

  return (
    <div className="px-6 py-8 pb-32 animate-in fade-in max-w-6xl mx-auto relative">
      {showConfetti && <Confetti />}
      
      {/* Registration Modal - Simple Overlay */}
      {showVolunteerModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-in fade-in">
           <div className="bg-white dark:bg-[#1C1C1E] w-full max-w-md rounded-[2rem] p-8 shadow-2xl relative animate-in zoom-in-95">
              <button 
                onClick={() => setShowVolunteerModal(false)}
                className="absolute top-4 right-4 p-2 bg-gray-100 dark:bg-white/10 rounded-full hover:bg-gray-200"
              >
                <X size={20} />
              </button>
              
              <div className="text-center mb-6">
                 <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                    <UserPlus size={32} />
                 </div>
                 <h3 className="text-2xl font-bold">Join the Force</h3>
                 <p className="text-gray-500 text-sm">Become a verified civic hero today.</p>
              </div>

              <div className="space-y-4">
                 <div>
                    <label className="text-xs font-bold uppercase text-gray-400 ml-1">Full Name</label>
                    <input 
                      className="w-full p-4 bg-gray-50 dark:bg-black/30 rounded-xl outline-none border-2 border-transparent focus:border-indigo-500 transition-all font-bold"
                      placeholder="e.g. Rahul Verma"
                      value={volunteerName}
                      onChange={(e) => setVolunteerName(e.target.value)}
                    />
                 </div>
                 <div>
                    <label className="text-xs font-bold uppercase text-gray-400 ml-1">Role (Optional)</label>
                    <input 
                      className="w-full p-4 bg-gray-50 dark:bg-black/30 rounded-xl outline-none border-2 border-transparent focus:border-indigo-500 transition-all"
                      placeholder="e.g. Student, Lawyer, Engineer"
                      value={volunteerRole}
                      onChange={(e) => setVolunteerRole(e.target.value)}
                    />
                 </div>
                 <button 
                   onClick={handleRegister}
                   disabled={!volunteerName}
                   className="w-full py-4 bg-indigo-600 text-white rounded-xl font-bold text-lg hover:scale-105 active:scale-95 transition-all shadow-lg shadow-indigo-500/30 disabled:opacity-50 disabled:scale-100"
                 >
                    Confirm Registration
                 </button>
              </div>
           </div>
        </div>
      )}

      <div className="flex justify-between items-end mb-8">
         <div>
            <h2 className="text-4xl font-bold mb-2 text-[#1D1D1F] dark:text-white">{t.janTitle}</h2>
            <p className="text-gray-500 dark:text-gray-400">{t.janDesc}</p>
         </div>
         <div className="flex gap-2">
            {!isRegistered ? (
               <button 
                 onClick={() => setShowVolunteerModal(true)} 
                 className="bg-indigo-600 text-white px-4 py-2 rounded-xl font-bold flex items-center gap-2 text-sm hover:scale-105 transition-transform shadow-lg hover:shadow-indigo-500/30"
               >
                  <UserPlus size={16} /> Join Squad
               </button>
            ) : (
               <div className="bg-green-100 text-green-700 px-4 py-2 rounded-xl font-bold flex items-center gap-2 text-sm">
                  <UserCheck size={16} /> Member
               </div>
            )}
            <button onClick={() => setActiveView('REPORT')} className="bg-[#1D1D1F] dark:bg-white text-white dark:text-black px-4 py-2 rounded-xl font-bold flex items-center gap-2 text-sm hover:scale-105 transition-transform shadow-lg">
               <Camera size={16} /> Report Issue
            </button>
         </div>
      </div>

      <div className="flex gap-4 overflow-x-auto no-scrollbar mb-8 pb-2">
         {['FEED', 'LEADERBOARD'].map((view) => (
            <button 
               key={view}
               onClick={() => setActiveView(view as any)}
               className={`px-6 py-2 rounded-full font-bold text-sm whitespace-nowrap transition-all border ${activeView === view ? 'bg-orange-500 border-orange-500 text-white' : 'bg-transparent border-gray-200 dark:border-white/10 text-gray-500'}`}
            >
               {view === 'FEED' ? 'Local Feed' : 'Volunteer Leaderboard'}
            </button>
         ))}
      </div>

      {activeView === 'LEADERBOARD' && (
        <div className="space-y-4 animate-in slide-in-from-right-4">
           {isRegistered && (
              <div className="bg-gradient-to-r from-green-500 to-emerald-600 p-6 rounded-[2rem] text-white mb-6 relative overflow-hidden shadow-xl animate-in zoom-in-95">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-white/20 rounded-full blur-2xl -mr-8 -mt-8"></div>
                 <h3 className="font-bold text-2xl mb-1 flex items-center gap-2"><Trophy size={24}/> Welcome to the Squad!</h3>
                 <p className="opacity-90 text-sm">You are now tracking civic issues in your area.</p>
              </div>
           )}

           {allVolunteers.map((v, i) => (
             <GlassCard key={v.id} className="p-6 flex items-center justify-between relative overflow-hidden group">
                <div className={`absolute top-0 left-0 w-1 h-full bg-gradient-to-b ${v.color}`}></div>
                <div className="flex items-center gap-6">
                   <div className="relative">
                      <div className={`w-16 h-16 bg-gradient-to-br ${v.color} rounded-full flex items-center justify-center text-white font-bold text-2xl shadow-lg`}>
                         {v.name.charAt(0)}
                      </div>
                      <div className="absolute -bottom-2 -right-2 bg-white dark:bg-black px-2 py-0.5 rounded-full text-[10px] font-bold border border-gray-100 dark:border-white/10">
                         #{i+1}
                      </div>
                   </div>
                   <div>
                      <h4 className="font-bold text-xl text-[#1D1D1F] dark:text-white">{v.name}</h4>
                      <div className="flex items-center gap-2 mt-1">
                         <span className="text-sm text-gray-500">{v.role}</span>
                         <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold text-white bg-gradient-to-r ${v.color}`}>{v.badge}</span>
                      </div>
                   </div>
                </div>
                <div className="text-right">
                   <span className="block font-bold text-3xl text-[#1D1D1F] dark:text-white">{v.solved}</span>
                   <span className="text-[10px] text-gray-400 uppercase tracking-wider font-bold">Impact Score</span>
                </div>
             </GlassCard>
           ))}
           {!isRegistered && (
             <div className="mt-12 bg-indigo-600 rounded-[2rem] p-8 text-center text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16"></div>
                <h3 className="text-2xl font-bold mb-2 relative z-10">Become a Changemaker</h3>
                <p className="opacity-80 mb-6 relative z-10">Join 5,000+ volunteers making India better.</p>
                <button onClick={() => setShowVolunteerModal(true)} className="bg-white text-indigo-600 px-8 py-3 rounded-xl font-bold hover:scale-105 transition-transform relative z-10 shadow-lg">Register Now</button>
             </div>
           )}
        </div>
      )}

      {activeView === 'FEED' && (
         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in slide-in-from-bottom-4">
            {reports.map((r) => (
               <GlassCard key={r.id} className="overflow-hidden group hover:shadow-xl transition-all">
                  <div className="h-48 bg-gray-200 relative">
                     <img src={r.image} alt="Report" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                     <div className={`absolute top-4 right-4 px-3 py-1 rounded-full text-xs font-bold backdrop-blur-md ${r.status === 'Resolved' ? 'bg-green-500/80 text-white' : 'bg-yellow-500/80 text-white'}`}>
                        {r.status}
                     </div>
                  </div>
                  <div className="p-6">
                     <h3 className="font-bold text-lg mb-1">{r.title}</h3>
                     <div className="flex items-center gap-1 text-gray-400 text-xs mb-4">
                        <MapPin size={12} /> {r.location}
                     </div>
                     <div className="flex justify-between items-center border-t border-gray-100 dark:border-white/5 pt-4">
                        <span className="text-xs text-gray-400">{r.time}</span>
                        <button className="text-orange-500 font-bold text-xs flex items-center gap-1 hover:underline">View Status <ChevronRight size={12} /></button>
                     </div>
                  </div>
               </GlassCard>
            ))}
         </div>
      )}

      {activeView === 'REPORT' && (
        !petition ? (
          <div className="space-y-6 animate-in zoom-in-95">
             <button onClick={() => setActiveView('FEED')} className="flex items-center gap-2 text-gray-500 hover:text-black dark:hover:text-white mb-4">
                <ArrowLeft size={16} /> Back to Feed
             </button>
             <GlassCard className="p-12 border-dashed border-2 border-gray-300 dark:border-white/20 text-center">
                <input 
                  type="file" 
                  id="civic-upload" 
                  className="hidden" 
                  onChange={(e) => setFile(e.target.files?.[0] || null)} 
                />
                <label htmlFor="civic-upload" className="flex flex-col items-center cursor-pointer gap-6 group">
                   <div className="w-24 h-24 bg-rose-50 dark:bg-rose-900/20 rounded-full flex items-center justify-center text-rose-500 group-hover:scale-110 transition-transform">
                      <Camera size={48} />
                   </div>
                   <div>
                      <span className="font-bold text-2xl text-[#1D1D1F] dark:text-white block mb-2">{file ? file.name : "Capture Issue"}</span>
                      <span className="text-gray-400">Take a photo of the pothole, garbage, or hazard.</span>
                   </div>
                </label>
             </GlassCard>
             <ButtonPrimary onClick={handleReport} disabled={loading || !file} className="w-full">
                {loading ? t.analyzing : "Generate Petition"}
             </ButtonPrimary>
          </div>
        ) : (
          <GlassCard className="p-6 space-y-4 relative animate-in slide-in-from-bottom-8">
             {showShareToast && (
               <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-black text-white px-4 py-2 rounded-full text-xs font-bold animate-in fade-in slide-in-from-top-2 z-20">
                 Petition Link Copied!
               </div>
             )}
             <div className="flex justify-between items-start">
               <div>
                 <h3 className="text-xl font-bold">{petition.title}</h3>
                 <p className="text-sm text-gray-500">{petition.location}</p>
               </div>
               <button onClick={() => setPetition(null)}><X size={20} /></button>
             </div>
             
             <p className="text-gray-700 dark:text-gray-300">{petition.description}</p>
             
             <SignatureCounter current={petition.signatures} target={100} />
             
             <div className="bg-yellow-50 dark:bg-yellow-900/10 p-4 rounded-xl border border-yellow-200 dark:border-yellow-800/30">
                <h4 className="font-bold text-yellow-800 dark:text-yellow-400 text-sm mb-2">Draft Petition Letter</h4>
                <p className="text-xs text-yellow-900 dark:text-yellow-200 whitespace-pre-wrap">{petition.letter}</p>
             </div>
             
             <div className="flex gap-2">
               <ButtonPrimary icon={Users} className="flex-1">Sign Petition</ButtonPrimary>
               <button onClick={handleShare} className="bg-gray-100 dark:bg-white/10 text-[#1D1D1F] dark:text-white p-4 rounded-2xl hover:bg-gray-200 dark:hover:bg-white/20 transition-colors">
                 <Share2 size={20} />
               </button>
             </div>
          </GlassCard>
        )
      )}
    </div>
  );
};

const AssistantTab = ({ lang }: { lang: Language }) => {
  const t = translations[lang];
  const [messages, setMessages] = useState<{role: string, text: string}[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [isVoiceMode, setIsVoiceMode] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [connected, setConnected] = useState(false);
  const [session, setSession] = useState<any>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };
  
  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    const newMsg = { role: 'user', text: input };
    setMessages(prev => [...prev, newMsg]);
    setInput("");
    setLoading(true);
    
    try {
      const history = messages.map(m => ({ role: m.role, parts: [{ text: m.text }] }));
      const response = await GeminiService.chatWithAssistant(history, input, lang);
      setMessages(prev => [...prev, { role: 'model', text: response }]);
    } catch (e) {
      console.error(e);
      setMessages(prev => [...prev, { role: 'model', text: "Error connecting to advisor." }]);
    } finally {
      setLoading(false);
    }
  };

  const toggleVoiceMode = async () => {
    if (isVoiceMode) {
       // Disconnect
       session?.close();
       setSession(null);
       setConnected(false);
       setIsVoiceMode(false);
    } else {
       // Connect Live API
       setIsVoiceMode(true);
       try {
         const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 24000});
         const inputContext = new (window.AudioContext || (window as any).webkitAudioContext)({sampleRate: 16000});
         let nextStartTime = 0;
         const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
         
         const sessionPromise = GeminiService.getLiveSession({
           onopen: () => {
             setConnected(true);
             const source = inputContext.createMediaStreamSource(stream);
             const processor = inputContext.createScriptProcessor(4096, 1, 1);
             processor.onaudioprocess = (e) => {
               const inputData = e.inputBuffer.getChannelData(0);
               const pcmData = new Int16Array(inputData.length);
               for (let i = 0; i < inputData.length; i++) {
                 pcmData[i] = inputData[i] * 32768;
               }
               const uint8 = new Uint8Array(pcmData.buffer);
               const base64 = btoa(String.fromCharCode(...uint8));
               sessionPromise.then((s: any) => s.sendRealtimeInput({
                 media: { mimeType: 'audio/pcm;rate=16000', data: base64 }
               }));
             };
             source.connect(processor);
             processor.connect(inputContext.destination);
           },
           onmessage: async (msg: LiveServerMessage) => {
             const data = msg.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
             if (data) {
                const bin = atob(data);
                const bytes = new Uint8Array(bin.length);
                for(let i=0; i<bin.length; i++) bytes[i] = bin.charCodeAt(i);
                const int16 = new Int16Array(bytes.buffer);
                const float32 = new Float32Array(int16.length);
                for(let i=0; i<int16.length; i++) float32[i] = int16[i] / 32768;
                
                const buffer = audioContext.createBuffer(1, float32.length, 24000);
                buffer.getChannelData(0).set(float32);
                
                const source = audioContext.createBufferSource();
                source.buffer = buffer;
                source.connect(audioContext.destination);
                nextStartTime = Math.max(audioContext.currentTime, nextStartTime);
                source.start(nextStartTime);
                nextStartTime += buffer.duration;
             }
           },
           onclose: () => setConnected(false),
           onerror: (e: any) => console.error(e)
         });
         const newSession = await sessionPromise;
         setSession(newSession);
       } catch (e) {
         console.error(e);
         setIsVoiceMode(false);
       }
    }
  };

  return (
    <div className="px-6 py-8 pb-32 animate-in fade-in max-w-4xl mx-auto h-screen pt-24 flex flex-col">
       <div className="flex items-center justify-between mb-4">
          <h2 className="text-2xl font-bold">{t.tabChat}</h2>
          <button 
            onClick={toggleVoiceMode}
            className={`px-4 py-2 rounded-full font-bold flex items-center gap-2 transition-all ${isVoiceMode ? 'bg-red-500 text-white animate-pulse' : 'bg-gray-100 dark:bg-white/10'}`}
          >
            {isVoiceMode ? <Mic size={16} /> : <MessageSquare size={16} />}
            {isVoiceMode ? "Live Session" : "Voice Mode"}
          </button>
       </div>

       {isVoiceMode ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center">
             <div className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-1000 ${connected ? 'bg-orange-500 shadow-[0_0_100px_rgba(249,115,22,0.4)] animate-pulse' : 'bg-gray-200'}`}>
                <Mic size={48} className="text-white" />
             </div>
             <p className="mt-8 text-xl font-medium">{connected ? "Listening & Thinking..." : "Connecting..."}</p>
             <p className="mt-2 text-gray-500">Gemini Live Audio Streaming</p>
          </div>
       ) : (
         <>
           <div className="flex-1 overflow-y-auto space-y-4 pr-2">
              {messages.length === 0 && (
                <div className="text-center mt-20 text-gray-400">
                   <div className="w-16 h-16 bg-gray-100 dark:bg-white/5 rounded-full mx-auto mb-4 flex items-center justify-center">
                      <Bot size={32} />
                   </div>
                   <p>{t.chatPlaceholder}</p>
                </div>
              )}
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                   <div className={`max-w-[80%] p-4 rounded-2xl ${m.role === 'user' ? 'bg-[#1D1D1F] dark:bg-white text-white dark:text-black rounded-tr-none' : 'bg-gray-100 dark:bg-white/10 text-[#1D1D1F] dark:text-white rounded-tl-none'}`}>
                      <p className="text-sm leading-relaxed whitespace-pre-wrap">{m.text}</p>
                      {m.role === 'model' && (
                        <div className="mt-2 flex items-center justify-end gap-2">
                           <TextReader text={m.text} />
                        </div>
                      )}
                   </div>
                </div>
              ))}
              {loading && (
                 <div className="flex justify-start">
                    <div className="bg-gray-100 dark:bg-white/10 p-4 rounded-2xl rounded-tl-none">
                       <div className="flex gap-1">
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-75"></div>
                          <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce delay-150"></div>
                       </div>
                    </div>
                 </div>
              )}
              <div ref={messagesEndRef}></div>
           </div>
           
           <div className="mt-4 bg-white dark:bg-[#1C1C1E] border border-gray-200 dark:border-white/10 p-2 rounded-[2rem] shadow-lg flex items-center gap-2">
              <input 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder={t.chatPlaceholder}
                className="flex-1 bg-transparent border-none outline-none pl-4 text-[#1D1D1F] dark:text-white"
                disabled={loading}
              />
              <button onClick={handleSend} disabled={loading} className="p-3 bg-[#1D1D1F] dark:bg-white text-white dark:text-black rounded-full hover:scale-105 active:scale-95 transition-transform disabled:opacity-50">
                 <Send size={18} />
              </button>
           </div>
         </>
       )}
    </div>
  );
};

const LoginScreen = ({ onLogin }: { onLogin: () => void }) => {
  return (
    <div className="fixed inset-0 z-50 bg-[#F5F5F7] dark:bg-black flex items-center justify-center p-6 animate-in fade-in">
       <div className="w-full max-w-md bg-white dark:bg-[#1C1C1E] rounded-[2.5rem] p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-indigo-500/20 to-purple-500/20 rounded-full blur-3xl -mr-16 -mt-16"></div>
          
          <div className="relative z-10">
             <div className="w-16 h-16 bg-[#1D1D1F] dark:bg-white rounded-2xl flex items-center justify-center mb-8 shadow-lg">
                <Scale className="text-white dark:text-black" size={32} />
             </div>
             
             <h1 className="text-4xl font-bold text-[#1D1D1F] dark:text-white mb-2">Welcome Back</h1>
             <p className="text-gray-500 mb-8">Sign in to your AI Legal Assistant.</p>
             
             <div className="space-y-4">
                <div className="space-y-2">
                   <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Email</label>
                   <input 
                     type="email" 
                     className="w-full p-4 bg-gray-50 dark:bg-black/20 rounded-2xl border-none outline-none focus:ring-2 focus:ring-indigo-500/50 text-[#1D1D1F] dark:text-white transition-all"
                     placeholder="name@example.com"
                   />
                </div>
                <div className="space-y-2">
                   <label className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-1">Password</label>
                   <input 
                     type="password" 
                     className="w-full p-4 bg-gray-50 dark:bg-black/20 rounded-2xl border-none outline-none focus:ring-2 focus:ring-indigo-500/50 text-[#1D1D1F] dark:text-white transition-all"
                     placeholder="••••••••"
                   />
                </div>
                
                <button 
                  onClick={onLogin}
                  className="w-full py-4 bg-[#1D1D1F] dark:bg-white text-white dark:text-black rounded-2xl font-bold text-lg hover:scale-[1.02] active:scale-[0.98] transition-all shadow-xl shadow-indigo-500/10 mt-4 flex items-center justify-center gap-2"
                >
                   <LogIn size={20} /> Sign In
                </button>
                
                <div className="relative py-4">
                   <div className="absolute inset-0 flex items-center">
                      <div className="w-full border-t border-gray-100 dark:border-white/10"></div>
                   </div>
                   <div className="relative flex justify-center text-sm">
                      <span className="px-2 bg-white dark:bg-[#1C1C1E] text-gray-400">Or continue with</span>
                   </div>
                </div>
                
                <button className="w-full py-4 bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-2xl font-bold text-gray-700 dark:text-white hover:bg-gray-50 dark:hover:bg-white/10 transition-all flex items-center justify-center gap-2" onClick={onLogin}>
                   <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="Google" /> Google
                </button>
             </div>
          </div>
       </div>
    </div>
  )
}

export const App = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.DASHBOARD);
  const [lang, setLang] = useState<Language>(Language.ENGLISH);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [showOnboarding, setShowOnboarding] = useState(false);
  const [showSpecs, setShowSpecs] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [theme]);

  useEffect(() => {
    const visited = localStorage.getItem('samadhan_visited');
    if (!visited) setShowOnboarding(true);
    
    // Simulate auth check
    const auth = localStorage.getItem('civic_auth');
    if (auth) setIsAuthenticated(true);
  }, []);

  const handleOnboardingComplete = () => {
    localStorage.setItem('samadhan_visited', 'true');
    setShowOnboarding(false);
  };

  const handleLogin = () => {
     localStorage.setItem('civic_auth', 'true');
     setIsAuthenticated(true);
  };

  const renderContent = () => {
    switch (activeTab) {
      case Tab.DASHBOARD: return <DashboardTab lang={lang} setTab={setActiveTab} />;
      case Tab.DISPUTES: return <ResolveTab lang={lang} />;
      case Tab.PROPERTY: return <GuardianTab lang={lang} />;
      case Tab.COMMUNITY: return <CommunityTab lang={lang} />;
      case Tab.LIBRARY: return <LibraryTab lang={lang} />;
      case Tab.ASSISTANT: return <AssistantTab lang={lang} />;
      default: return <DashboardTab lang={lang} setTab={setActiveTab} />;
    }
  };

  if (!isAuthenticated) {
     return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className={`min-h-screen transition-colors duration-500 ${theme === 'light' ? 'bg-[#F5F5F7]' : 'bg-black text-white'}`}>
       {showOnboarding && <OnboardingModal lang={lang} onComplete={handleOnboardingComplete} />}
       {showSpecs && <TechModal onClose={() => setShowSpecs(false)} />}
       
       <Header 
         lang={lang} 
         setLang={setLang} 
         reset={() => setActiveTab(Tab.DASHBOARD)} 
         theme={theme}
         toggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')}
         onOpenSpecs={() => setShowSpecs(true)}
       />
       
       <main className="pt-[72px]">
          {renderContent()}
       </main>

       <BottomNav activeTab={activeTab} setTab={setActiveTab} lang={lang} />
    </div>
  );
};
