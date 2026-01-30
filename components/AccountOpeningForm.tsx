
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Camera, Upload, CheckCircle2, Volume2, VolumeX, AlertCircle, FileText, User, Home, Smartphone, Briefcase, Calendar, Trash2, X, RefreshCw, ChevronLeft, Image as ImageIcon } from 'lucide-react';
import Header from './Header';
import AIAssistant from './AIAssistant';

interface AccountOpeningFormProps {
  language: string;
  setLanguage: (lang: string) => void;
  onBack: () => void;
}

const translations: Record<string, any> = {
  en: {
    title: "Account Opening Form",
    uploadTitle: "Upload Documents",
    uploadDesc: "You can upload documents to auto-fill your form using our smart assistant.",
    formTitle: "Digital Account Opening",
    autoFilled: "Auto-filled",
    submit: "Submit Application",
    camera: "Camera",
    gallery: "Photo Library",
    cancel: "Cancel",
    capture: "Capture Photo",
    selectSource: "Select Image Source",
    ocrScanning: "Scanning Documents...",
    ocrDesc: "Extracting details using smart OCR technology.",
    optional: "Optional",
    fields: {
      name: { label: "Full Name", help: "Please enter your full name as printed on your Aadhaar card." },
      guardian: { label: "Father / Husband / Guardian Name", help: "Please enter the name of your father, husband, or legal guardian." },
      address: {
        title: "Address Details",
        houseNo: { label: "House Number", help: "Enter your house or flat number." },
        landmark: { label: "Landmark", help: "Enter a nearby famous place or landmark." },
        street: { label: "Street / Area", help: "Enter your street name or locality." },
        village: { label: "Village / City", help: "Enter the name of your village or city." },
        district: { label: "District", help: "Enter your district name." },
        state: { label: "State", help: "Enter your state name." },
        pincode: { label: "Pincode", help: "Enter your 6-digit area pincode." }
      },
      mobile: { label: "Mobile Number", help: "Enter your 10-digit mobile number for bank alerts." },
      sex: { label: "Sex", help: "Select your gender: Male, Female, or Other.", options: ["Male", "Female", "Other"] },
      dob: { label: "Date of Birth", help: "Select your date of birth as per your documents." },
      occupation: { 
        label: "Occupation", 
        help: "Select your current occupation from the list.",
        options: ["Salaried", "Self-employed", "Business", "Student", "Retired", "Agriculture", "Others"] 
      },
      atm: { label: "ATM Card Request", help: "Do you want an ATM or Debit card for this account?", options: ["Yes", "No"] },
      sms: { label: "SMS Alert", help: "Do you want to receive SMS alerts for all transactions?", options: ["Yes", "No"] }
    },
    docs: {
      aadhaar: "Aadhaar Card",
      pan: "PAN Card",
      photo: "Passport Photo"
    },
    validation: {
      required: "This field is required.",
      invalidMobile: "Please enter a valid 10-digit mobile number."
    }
  },
  te: {
    title: "ఖాతా ప్రారంభ ఫారమ్",
    uploadTitle: "పత్రాలను అప్‌లోడ్ చేయండి",
    uploadDesc: "మా స్మార్ట్ అసిస్టెంట్‌ని ఉపయోగించి మీ ఫారమ్‌ను ఆటో-ఫిల్ చేయడానికి పత్రాలను అప్‌లోడ్ చేయవచ్చు.",
    formTitle: "డిజిటల్ ఖాతా ప్రారంభం",
    autoFilled: "ఆటో-ఫిల్ చేయబడింది",
    submit: "దరఖాస్తును సమర్పించండి",
    camera: "కెమెరా",
    gallery: "ఫోటో లైబ్రరీ",
    cancel: "రద్దు చేయండి",
    capture: "ఫోటో తీయండి",
    selectSource: "చిత్ర మూలాన్ని ఎంచుకోండి",
    ocrScanning: "పత్రాలను స్కాన్ చేస్తోంది...",
    ocrDesc: "స్మార్ట్ OCR టెక్నాలజీని ఉపయోగించి వివరాలను సేకరిస్తోంది.",
    optional: "ఐచ్ఛికం",
    fields: {
      name: { label: "పూర్తి పేరు", help: "మీ ఆధార్ కార్డులో ఉన్న విధంగా మీ పూర్తి పేరును నమోదు చేయండి." },
      guardian: { label: "తండ్రి / భర్త / సంరక్షకుని పేరు", help: "మీ తండ్రి, భర్త లేదా చట్టపరమైన సంరక్షకుని పేరును నమోదు చేయండి." },
      address: {
        title: "చిరునామా వివరాలు",
        houseNo: { label: "ఇంటి నంబర్", help: "మీ ఇంటి లేదా ఫ్లాట్ నంబర్ నమోదు చేయండి." },
        landmark: { label: "గుర్తు (Landmark)", help: "దగ్గరలోని ప్రసిద్ధ ప్రదేశం లేదా గుర్తును నమోదు చేయండి." },
        street: { label: "వీధి / ప్రాంతం", help: "మీ వీధి పేరు లేదా ప్రాంతాన్ని నమోదు చేయండి." },
        village: { label: "గ్రామం / నగరం", help: "మీ గ్రామం లేదా నగరం పేరును నమోదు చేయండి." },
        district: { label: "జిల్లా", help: "మీ జిల్లా పేరును నమోదు చేయండి." },
        state: { label: "రాష్ట్రం", help: "మీ రాష్ట్రం పేరును నమోదు చేయండి." },
        pincode: { label: "పిన్‌కోడ్", help: "మీ 6 అంకెల పిన్‌కోడ్‌ను నమోదు చేయండి." }
      },
      mobile: { label: "మొబైల్ నంబర్", help: "బ్యాంక్ అలర్ట్‌ల కోసం మీ 10 అంకెల మొబైల్ నంబర్‌ను నమోదు చేయండి." },
      sex: { label: "లింగం", help: "మీ లింగాన్ని ఎంచుకోండి: పురుషుడు, స్త్రీ, లేదా ఇతరులు.", options: ["పురుషుడు", "స్త్రీ", "ఇతరులు"] },
      dob: { label: "పుట్టిన తేదీ", help: "పత్రాల ప్రకారం మీ పుట్టిన తేదీని ఎంచుకోండి." },
      occupation: { 
        label: "వృత్తి", 
        help: "జాబితా నుండి మీ ప్రస్తుత వృత్తిని ఎంచుకోండి.",
        options: ["ఉద్యోగి", "స్వయం ఉపాధి", "వ్యాపారం", "విద్యార్థి", "రిటైర్డ్", "వ్యవసాయం", "ఇతరులు"] 
      },
      atm: { label: "ATM కార్డ్ అభ్యర్థన", help: "ఈ ఖాతా కోసం మీకు ATM లేదా డెబిట్ కార్డ్ కావాలా?", options: ["అవును", "వద్దు"] },
      sms: { label: "SMS అలర్ట్", help: "లావాదేవీల కోసం మీరు SMS అలర్ట్‌లను పొందాలనుకుంటున్నారా?", options: ["అవును", "వద్దు"] }
    },
    docs: {
      aadhaar: "ఆధార్ కార్డ్",
      pan: "పాన్ కార్డ్",
      photo: "పాస్‌పోర్ట్ ఫోటో"
    },
    validation: {
      required: "ఈ ఫీల్డ్ తప్పనిసరి.",
      invalidMobile: "దయచేసి సరైన 10 అంకెల మొబైల్ నంబర్‌ను నమోదు చేయండి."
    }
  },
  hi: {
    title: "खाता खोलने का फॉर्म",
    uploadTitle: "दस्तावेज़ अपलोड करें",
    uploadDesc: "आप हमारे स्मार्ट असिस्टेंट का उपयोग करके अपने फॉर्म को स्वचालित रूप से भरने के लिए दस्तावेज़ अपलोड कर सकते हैं।",
    formTitle: "डिजिटल खाता खोलना",
    autoFilled: "स्वततः भरा गया",
    submit: "आवेदन जमा करें",
    camera: "कैमरा",
    gallery: "फोटो लाइब्रेरी",
    cancel: "रद्द करें",
    capture: "फोटो लें",
    selectSource: "छवि स्रोत चुनें",
    ocrScanning: "दस्तावेज़ स्कैन किए जा रहे हैं...",
    ocrDesc: "स्मार्ट OCR तकनीक का उपयोग करके विवरण निकाला जा रहा है।",
    optional: "ऐच्छिक",
    fields: {
      name: { label: "पूरा नाम", help: "कृपया अपना पूरा नाम वैसे ही दर्ज करें जैसा आपके आधार कार्ड पर छपा है।" },
      guardian: { label: "पिता / पति / अभिभावक का नाम", help: "कृपया अपने पिता, पति या कानूनी अभिभावक का नाम दर्ज करें।" },
      address: {
        title: "पते का विवरण",
        houseNo: { label: "मकान नंबर", help: "अपना घर या फ्लैट नंबर दर्ज करें।" },
        landmark: { label: "लैंडमार्क", help: "पास की किसी प्रसिद्ध जगह या लैंडमार्क को दर्ज करें।" },
        street: { label: "गली / क्षेत्र", help: "अपनी गली का नाम या इलाका दर्ज करें।" },
        village: { label: "गांव / शहर", help: "अपने गांव या शहर का नाम दर्ज करें।" },
        district: { label: "जिला", help: "अपने जिले का नाम दर्ज करें।" },
        state: { label: "राज्य", help: "अपने राज्य का नाम दर्ज करें।" },
        pincode: { label: "पिनकोड", help: "अपना 6 अंकों का पिनकोड दर्ज करें।" }
      },
      mobile: { label: "मोबाइल नंबर", help: "बैंक अलर्ट के लिए अपना 10 अंकों का मोबाइल नंबर दर्ज करें।" },
      sex: { label: "लिंग", help: "अपना लिंग चुनें: पुरुष, महिला, या अन्य।", options: ["पुरुष", "महिला", "अन्य"] },
      dob: { label: "जन्म तिथि", help: "दस्तावेजों के अनुसार अपनी जन्म तिथि चुनें।" },
      occupation: { 
        label: "व्यवसाय", 
        help: "सूची से अपना वर्तमान व्यवसाय चुनें।",
        options: ["वेतनभोगी", "स्व-नियोजित", "व्यवसाय", "छात्र", "सेवानिवृत्त", "कृषि", "अन्य"] 
      },
      atm: { label: "ATM कार्ड अनुरोध", help: "क्या आप इस खाते के लिए ATM या डेबिट कार्ड चाहते हैं?", options: ["हाँ", "नहीं"] },
      sms: { label: "SMS अलर्ट", help: "क्या आप लेनदेन के लिए SMS अलर्ट प्राप्त करना चाहते हैं?", options: ["हाँ", "नहीं"] }
    },
    docs: {
      aadhaar: "आधार कार्ड",
      pan: "पैन कार्ड",
      photo: "पासपोर्ट फोटो"
    },
    validation: {
      required: "यह फ़ील्ड अनिवार्य है।",
      invalidMobile: "कृपया एक मान्य 10 अंकों का मोबाइल नंबर दर्ज करें।"
    }
  }
};

const AccountOpeningForm: React.FC<AccountOpeningFormProps> = ({ language, setLanguage, onBack }) => {
  const t = translations[language] || translations.en;
  
  const [uploads, setUploads] = useState<Record<string, string | null>>({ aadhaar: null, pan: null, photo: null });
  const [formData, setFormData] = useState({
    name: '', guardian: '', houseNo: '', landmark: '', street: '', village: '',
    district: '', state: '', pincode: '', mobile: '', sex: '', dob: '',
    occupation: '', atm: '', sms: ''
  });
  const [autoFilledFields, setAutoFilledFields] = useState<string[]>([]);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [isOCRRunning, setIsOCRRunning] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  
  const [showSourceSelector, setShowSourceSelector] = useState<string | null>(null);
  const [showCamera, setShowCamera] = useState<string | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const stopSpeech = useCallback(() => {
    window.speechSynthesis.cancel();
    setSpeakingId(null);
  }, []);

  const handleSpeak = useCallback((text: string, id: string) => {
    if (speakingId === id) {
      stopSpeech();
      return;
    }
    stopSpeech();
    const voiceMap: Record<string, string> = { en: 'en-US', te: 'te-IN', hi: 'hi-IN' };
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = voiceMap[language] || 'en-US';
    utterance.onstart = () => setSpeakingId(id);
    utterance.onend = () => setSpeakingId(null);
    utterance.onerror = () => setSpeakingId(null);
    window.speechSynthesis.speak(utterance);
  }, [language, speakingId, stopSpeech]);

  const handleDelete = (doc: string) => {
    setUploads(prev => ({ ...prev, [doc]: null }));
  };

  const startCamera = async (docType: string) => {
    setShowCamera(docType);
    setShowSourceSelector(null);
    
    try {
      const facingMode = docType === 'photo' ? 'user' : 'environment';
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: facingMode, width: { ideal: 1280 }, height: { ideal: 720 } } 
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera error:", err);
      alert("Could not access camera. Please check permissions.");
      setShowCamera(null);
    }
  };

  const stopCamera = () => {
    if (videoRef.current && videoRef.current.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach(track => track.stop());
    }
    setShowCamera(null);
  };

  const capturePhoto = () => {
    if (videoRef.current && showCamera) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        if (showCamera === 'photo') {
           ctx.translate(canvas.width, 0);
           ctx.scale(-1, 1);
        }
        ctx.drawImage(videoRef.current, 0, 0);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        setUploads(prev => ({ ...prev, [showCamera]: dataUrl }));
        stopCamera();
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0] && showSourceSelector) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploads(prev => ({ ...prev, [showSourceSelector as string]: event.target?.result as string }));
        setShowSourceSelector(null);
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  // OCR Auto-fill Simulation - Triggers if at least one doc is present
  useEffect(() => {
    const hasAnyUpload = uploads.aadhaar || uploads.pan || uploads.photo;
    if (hasAnyUpload && !isOCRRunning && autoFilledFields.length === 0) {
      setIsOCRRunning(true);
      setTimeout(() => {
        setFormData(prev => ({
          ...prev,
          name: language === 'te' ? 'రామారావు పెన్మెత్స' : language === 'hi' ? 'रामाराव पेन्मेत्सा' : 'RAMARAO PENMETSA',
          guardian: language === 'te' ? 'వెంకటేశ్వర్లు' : language === 'hi' ? 'वेंकटेश्वरलू' : 'VENKATESHWARLU',
          village: language === 'te' ? 'హైదరాబాద్' : language === 'hi' ? 'हैदराबाद' : 'HYDERABAD',
          district: language === 'te' ? 'హైదరాబాద్' : language === 'hi' ? 'हैदराबाद' : 'HYDERABAD',
          state: language === 'te' ? 'తెలంగాణ' : language === 'hi' ? 'तेलंगाना' : 'TELANGANA',
          pincode: '500001',
          sex: language === 'te' ? 'పురుషుడు' : language === 'hi' ? 'पुरुष' : 'Male',
          dob: '1985-06-15'
        }));
        setAutoFilledFields(['name', 'guardian', 'village', 'district', 'state', 'pincode', 'sex', 'dob']);
        setIsOCRRunning(false);
      }, 2500);
    }
  }, [uploads, isOCRRunning, autoFilledFields, language]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = t.validation.required;
    if (!formData.mobile) newErrors.mobile = t.validation.required;
    else if (!/^\d{10}$/.test(formData.mobile)) newErrors.mobile = t.validation.invalidMobile;
    
    const mandatory = ['guardian', 'houseNo', 'street', 'village', 'district', 'state', 'pincode', 'sex', 'dob', 'occupation', 'atm', 'sms'];
    mandatory.forEach(field => {
        if (!formData[field as keyof typeof formData]) {
            newErrors[field] = t.validation.required;
        }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      alert("Application successfully submitted for processing!");
    } else {
        const firstErrorId = Object.keys(errors)[0];
        if (firstErrorId) {
            document.getElementById(firstErrorId)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }
  };

  const InputWrapper = ({ id, label, help, children, isAutoFilled }: any) => (
    <div className="relative group animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-2">
        <label htmlFor={id} className="text-base font-bold text-slate-700 flex items-center gap-2">
          {label}
          {isAutoFilled && <span className="text-[10px] bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full uppercase tracking-tighter font-black ring-1 ring-blue-200">{t.autoFilled}</span>}
        </label>
        <button 
          type="button"
          onClick={() => handleSpeak(help, id)}
          className={`p-2 rounded-xl transition-all shadow-sm ${speakingId === id ? 'bg-red-500 text-white ring-4 ring-red-100' : 'bg-slate-50 text-slate-400 hover:bg-blue-50 hover:text-blue-600 hover:ring-4 hover:ring-blue-100'}`}
          aria-label="Play voice guidance"
        >
          {speakingId === id ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>
      </div>
      {children}
      {errors[id] && (
        <p className="mt-2 text-sm text-red-500 font-bold flex items-center gap-2 animate-pulse bg-red-50 p-2 rounded-lg">
          <AlertCircle className="w-4 h-4" /> {errors[id]}
        </p>
      )}
    </div>
  );

  return (
    <div className="min-h-screen welcome-bg flex flex-col pt-20 overflow-y-auto relative pb-24">
      <Header onBack={onBack} currentLanguage={language} setLanguage={setLanguage} />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-8 z-10">
        <div className="mb-10 text-center animate-in fade-in slide-in-from-top-4 duration-700">
          <h1 className="text-3xl md:text-5xl font-black text-slate-800 tracking-tight shimmer-text mb-4 px-4">{t.title}</h1>
          <p className="text-lg text-slate-500 font-semibold px-6">{t.uploadDesc}</p>
        </div>

        {/* Upload Section */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {Object.entries(t.docs).map(([key, label]: any) => (
            <div 
              key={key} 
              className={`relative p-6 rounded-[32px] border-2 transition-all flex flex-col items-center justify-center gap-4 group overflow-hidden h-64 ${
                uploads[key] ? 'bg-white border-green-500 shadow-xl shadow-green-100' : 'bg-white border-dashed border-slate-200 hover:border-blue-400'
              }`}
            >
              {uploads[key] ? (
                <>
                  <img src={uploads[key] as string} alt={label} className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity z-10 flex flex-col items-center justify-center gap-3">
                    <button 
                      onClick={() => setShowSourceSelector(key)}
                      className="w-40 py-3 bg-white text-slate-900 rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-all"
                    >
                      <RefreshCw className="w-4 h-4" /> {language === 'en' ? 'Retake' : 'మళ్ళీ తీయండి'}
                    </button>
                    <button 
                      onClick={() => handleDelete(key)}
                      className="w-40 py-3 bg-red-500 text-white rounded-2xl font-bold flex items-center justify-center gap-2 hover:scale-105 active:scale-95 transition-all"
                    >
                      <Trash2 className="w-4 h-4" /> {language === 'en' ? 'Delete' : 'తొలగించు'}
                    </button>
                  </div>
                  <div className="absolute top-4 right-4 bg-green-500 text-white p-2 rounded-full shadow-lg z-20">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-md p-2 rounded-xl text-center z-20">
                    <p className="font-bold text-xs text-slate-800 uppercase tracking-wider">{label}</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all flex items-center justify-center shadow-inner">
                    {key === 'photo' ? <Camera className="w-8 h-8" /> : <FileText className="w-8 h-8" />}
                  </div>
                  <div className="text-center">
                    <p className="font-bold text-base mb-1 text-slate-800">{label}</p>
                    <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">{t.optional}</p>
                  </div>
                  <button 
                    onClick={() => setShowSourceSelector(key)}
                    className="w-full mt-2 py-3 bg-slate-900 text-white rounded-2xl font-bold text-xs transition-all flex items-center justify-center gap-2 hover:bg-blue-600 active:scale-95 shadow-lg shadow-slate-200"
                  >
                    <Upload className="w-4 h-4" /> {t.gallery.split(' ')[0]}
                  </button>
                </>
              )}
            </div>
          ))}
        </section>

        {isOCRRunning && (
          <div className="mb-12 p-10 bg-blue-600 text-white rounded-[40px] shadow-[0_32px_64px_-16px_rgba(37,99,235,0.3)] flex flex-col md:flex-row items-center gap-8 animate-in zoom-in-95 duration-500">
            <div className="w-20 h-20 border-[6px] border-white/20 border-t-white rounded-full animate-spin"></div>
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-black mb-2">{t.ocrScanning}</h3>
              <p className="text-white/80 text-lg font-medium">{t.ocrDesc}</p>
              <div className="mt-4 flex gap-1">
                {[...Array(5)].map((_, i) => (
                    <div key={i} className="h-1.5 w-8 bg-white/20 rounded-full overflow-hidden">
                        <div className="h-full bg-white animate-[shimmer_1s_infinite_linear]" style={{animationDelay: `${i*0.2}s`}}></div>
                    </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Form Section */}
        <form onSubmit={handleSubmit} className="bg-white/90 backdrop-blur-2xl border-2 border-slate-100 rounded-[48px] p-6 md:p-12 shadow-2xl shadow-blue-500/5 transition-all">
          <h2 className="text-2xl md:text-3xl font-black text-slate-800 mb-10 flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-blue-200"><User className="w-6 h-6" /></div>
            {t.formTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <InputWrapper id="name" label={t.fields.name.label} help={t.fields.name.help} isAutoFilled={autoFilledFields.includes('name')}>
              <input 
                id="name"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
                className={`w-full px-8 py-5 rounded-[24px] border-2 transition-all font-bold text-xl text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 ${autoFilledFields.includes('name') ? 'bg-blue-50/50 border-blue-200' : 'bg-slate-50 border-slate-100'}`}
                placeholder="Ex: RAMA RAO"
              />
            </InputWrapper>

            <InputWrapper id="guardian" label={t.fields.guardian.label} help={t.fields.guardian.help} isAutoFilled={autoFilledFields.includes('guardian')}>
              <input 
                id="guardian"
                value={formData.guardian}
                onChange={e => setFormData({...formData, guardian: e.target.value})}
                className={`w-full px-8 py-5 rounded-[24px] border-2 transition-all font-bold text-xl text-slate-700 outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-50 ${autoFilledFields.includes('guardian') ? 'bg-blue-50/50 border-blue-200' : 'bg-slate-50 border-slate-100'}`}
                placeholder="Father/Guardian Name"
              />
            </InputWrapper>
          </div>

          <div className="flex items-center gap-3 mb-8 border-b border-slate-100 pb-4">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600"><Home className="w-5 h-5" /></div>
            <h3 className="text-xl font-black text-slate-600">{t.fields.address.title}</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <InputWrapper id="houseNo" label={t.fields.address.houseNo.label} help={t.fields.address.houseNo.help}>
              <input 
                id="houseNo"
                value={formData.houseNo}
                onChange={e => setFormData({...formData, houseNo: e.target.value})}
                className="w-full px-8 py-5 rounded-[24px] border-2 bg-slate-50 border-slate-100 outline-none focus:border-blue-500 font-bold text-xl"
              />
            </InputWrapper>
            <InputWrapper id="landmark" label={t.fields.address.landmark.label} help={t.fields.address.landmark.help}>
              <input 
                id="landmark"
                value={formData.landmark}
                onChange={e => setFormData({...formData, landmark: e.target.value})}
                className="w-full px-8 py-5 rounded-[24px] border-2 bg-slate-50 border-slate-100 outline-none focus:border-blue-500 font-bold text-xl"
              />
            </InputWrapper>
            <InputWrapper id="street" label={t.fields.address.street.label} help={t.fields.address.street.help}>
              <input 
                id="street"
                value={formData.street}
                onChange={e => setFormData({...formData, street: e.target.value})}
                className="w-full px-8 py-5 rounded-[24px] border-2 bg-slate-50 border-slate-100 outline-none focus:border-blue-500 font-bold text-xl"
              />
            </InputWrapper>
            <InputWrapper id="village" label={t.fields.address.village.label} help={t.fields.address.village.help} isAutoFilled={autoFilledFields.includes('village')}>
              <input 
                id="village"
                value={formData.village}
                onChange={e => setFormData({...formData, village: e.target.value})}
                className={`w-full px-8 py-5 rounded-[24px] border-2 transition-all font-bold text-xl text-slate-700 outline-none focus:border-blue-500 ${autoFilledFields.includes('village') ? 'bg-blue-50/50 border-blue-200' : 'bg-slate-50 border-slate-100'}`}
              />
            </InputWrapper>
            <InputWrapper id="district" label={t.fields.address.district.label} help={t.fields.address.district.help} isAutoFilled={autoFilledFields.includes('district')}>
              <input 
                id="district"
                value={formData.district}
                onChange={e => setFormData({...formData, district: e.target.value})}
                className={`w-full px-8 py-5 rounded-[24px] border-2 transition-all font-bold text-xl text-slate-700 outline-none focus:border-blue-500 ${autoFilledFields.includes('district') ? 'bg-blue-50/50 border-blue-200' : 'bg-slate-50 border-slate-100'}`}
              />
            </InputWrapper>
            <div className="grid grid-cols-2 gap-4">
              <InputWrapper id="state" label={t.fields.address.state.label} help={t.fields.address.state.help} isAutoFilled={autoFilledFields.includes('state')}>
                <input 
                  id="state"
                  value={formData.state}
                  onChange={e => setFormData({...formData, state: e.target.value})}
                  className={`w-full px-4 py-5 rounded-[24px] border-2 transition-all font-bold text-xl text-slate-700 outline-none focus:border-blue-500 ${autoFilledFields.includes('state') ? 'bg-blue-50/50 border-blue-200' : 'bg-slate-50 border-slate-100'}`}
                />
              </InputWrapper>
              <InputWrapper id="pincode" label={t.fields.address.pincode.label} help={t.fields.address.pincode.help} isAutoFilled={autoFilledFields.includes('pincode')}>
                <input 
                  id="pincode"
                  value={formData.pincode}
                  maxLength={6}
                  onChange={e => setFormData({...formData, pincode: e.target.value.replace(/\D/g, '')})}
                  className={`w-full px-4 py-5 rounded-[24px] border-2 transition-all font-bold text-xl text-slate-700 outline-none focus:border-blue-500 ${autoFilledFields.includes('pincode') ? 'bg-blue-50/50 border-blue-200' : 'bg-slate-50 border-slate-100'}`}
                />
              </InputWrapper>
            </div>
          </div>

          <div className="flex items-center gap-3 mb-8 border-b border-slate-100 pb-4">
            <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600"><Smartphone className="w-5 h-5" /></div>
            <h3 className="text-xl font-black text-slate-600">Personal & Request Details</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <InputWrapper id="mobile" label={t.fields.mobile.label} help={t.fields.mobile.help}>
              <input 
                id="mobile"
                type="tel"
                maxLength={10}
                value={formData.mobile}
                onChange={e => setFormData({...formData, mobile: e.target.value.replace(/\D/g, '')})}
                className="w-full px-8 py-5 rounded-[24px] border-2 bg-slate-50 border-slate-100 outline-none focus:border-blue-500 font-bold text-xl"
                placeholder="10-digit number"
              />
            </InputWrapper>

            <InputWrapper id="dob" label={t.fields.dob.label} help={t.fields.dob.help} isAutoFilled={autoFilledFields.includes('dob')}>
              <div className="relative">
                <input 
                  id="dob"
                  type="date"
                  value={formData.dob}
                  onChange={e => setFormData({...formData, dob: e.target.value})}
                  className={`w-full px-8 py-5 rounded-[24px] border-2 transition-all font-bold text-xl text-slate-700 outline-none focus:border-blue-500 appearance-none ${autoFilledFields.includes('dob') ? 'bg-blue-50/50 border-blue-200' : 'bg-slate-50 border-slate-100'}`}
                />
                <Calendar className="absolute right-6 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400 pointer-events-none" />
              </div>
            </InputWrapper>

            <InputWrapper id="sex" label={t.fields.sex.label} help={t.fields.sex.help} isAutoFilled={autoFilledFields.includes('sex')}>
              <div className="flex gap-3">
                {t.fields.sex.options.map((option: string) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFormData({...formData, sex: option})}
                    className={`flex-1 py-4 rounded-2xl border-2 font-bold transition-all ${
                      formData.sex === option ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-lg shadow-blue-100' : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-slate-200'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </InputWrapper>

            <InputWrapper id="occupation" label={t.fields.occupation.label} help={t.fields.occupation.help}>
              <div className="relative">
                <select 
                  id="occupation"
                  value={formData.occupation}
                  onChange={e => setFormData({...formData, occupation: e.target.value})}
                  className="w-full px-8 py-5 rounded-[24px] border-2 bg-slate-50 border-slate-100 outline-none focus:border-blue-500 font-bold text-xl text-slate-700 appearance-none"
                >
                  <option value="">Select Occupation</option>
                  {t.fields.occupation.options.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
                </select>
                <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none border-l pl-4 border-slate-200">
                  <Briefcase className="w-6 h-6 text-slate-400" />
                </div>
              </div>
            </InputWrapper>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            <InputWrapper id="atm" label={t.fields.atm.label} help={t.fields.atm.help}>
               <div className="flex gap-3">
                {t.fields.atm.options.map((option: string) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFormData({...formData, atm: option})}
                    className={`flex-1 py-4 rounded-2xl border-2 font-bold transition-all ${
                      formData.atm === option ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-lg shadow-blue-100' : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-slate-200'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </InputWrapper>
            <InputWrapper id="sms" label={t.fields.sms.label} help={t.fields.sms.help}>
               <div className="flex gap-3">
                {t.fields.sms.options.map((option: string) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setFormData({...formData, sms: option})}
                    className={`flex-1 py-4 rounded-2xl border-2 font-bold transition-all ${
                      formData.sms === option ? 'border-blue-600 bg-blue-50 text-blue-700 shadow-lg shadow-blue-100' : 'border-slate-100 bg-slate-50 text-slate-500 hover:border-slate-200'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </InputWrapper>
          </div>

          <button 
            type="submit"
            className="w-full py-8 bg-slate-900 text-white rounded-[32px] font-black text-2xl shadow-[0_24px_48px_rgba(15,23,42,0.3)] hover:bg-blue-600 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-4 group"
          >
            {t.submit}
            <CheckCircle2 className="w-8 h-8 group-hover:rotate-12 transition-transform" />
          </button>
        </form>
      </main>

      <input 
        type="file" 
        ref={fileInputRef} 
        className="hidden" 
        accept="image/*" 
        onChange={handleFileChange}
      />

      {/* Source Selection Modal */}
      {showSourceSelector && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-end sm:items-center justify-center z-[110] p-4 animate-in fade-in duration-300">
          <div className="w-full max-w-sm bg-white rounded-[48px] p-10 shadow-2xl animate-in slide-in-from-bottom-20 sm:slide-in-from-bottom-0 sm:zoom-in-95 duration-500 relative">
            <button onClick={() => setShowSourceSelector(null)} className="absolute top-8 right-8 p-2 bg-slate-50 rounded-full text-slate-400 hover:text-slate-800 transition-all"><X className="w-6 h-6" /></button>
            <h3 className="text-2xl font-black text-slate-800 mb-8 text-center">{t.selectSource}</h3>
            <div className="grid grid-cols-1 gap-4">
              <button 
                onClick={() => startCamera(showSourceSelector)}
                className="flex items-center gap-6 p-6 rounded-[32px] bg-blue-50 text-blue-600 border-2 border-transparent hover:border-blue-500 transition-all active:scale-95 group"
              >
                <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition-all">
                  <Camera className="w-8 h-8" />
                </div>
                <div className="text-left">
                    <span className="block font-black text-xl leading-tight">{t.camera}</span>
                    <span className="text-blue-400 font-bold text-sm">Take a new photo</span>
                </div>
              </button>
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-6 p-6 rounded-[32px] bg-slate-50 text-slate-600 border-2 border-transparent hover:border-slate-400 transition-all active:scale-95 group"
              >
                <div className="w-16 h-16 bg-white rounded-2xl shadow-md flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all">
                  <ImageIcon className="w-8 h-8" />
                </div>
                <div className="text-left">
                    <span className="block font-black text-xl leading-tight">{t.gallery}</span>
                    <span className="text-slate-400 font-bold text-sm">Choose from gallery</span>
                </div>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Custom Camera Experience */}
      {showCamera && (
        <div className="fixed inset-0 bg-black z-[120] flex flex-col animate-in fade-in duration-500">
          <div className="p-8 flex items-center justify-between text-white bg-gradient-to-b from-black/80 to-transparent">
            <div>
                <h4 className="font-black tracking-widest uppercase text-[10px] opacity-60 mb-1">Scanning Device Active</h4>
                <p className="font-bold text-lg">{showCamera === 'photo' ? 'Selfie Alignment' : t.docs[showCamera]}</p>
            </div>
            <button onClick={stopCamera} className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all">
              <X className="w-8 h-8" />
            </button>
          </div>
          
          <div className="flex-1 relative overflow-hidden flex items-center justify-center">
            <video 
              ref={videoRef} 
              autoPlay 
              playsInline 
              className={`w-full h-full object-cover ${showCamera === 'photo' ? 'scale-x-[-1]' : ''}`}
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className={`border-[3px] border-white/40 border-dashed transition-all duration-700 ${
                showCamera === 'photo' ? 'w-64 h-80 rounded-[120px] shadow-[0_0_0_1000px_rgba(0,0,0,0.5)]' : 'w-[85%] aspect-[3/2] rounded-[40px] shadow-[0_0_0_1000px_rgba(0,0,0,0.5)]'
              }`}>
                <div className="absolute -top-4 -left-4 w-8 h-8 border-t-4 border-l-4 border-white"></div>
                <div className="absolute -top-4 -right-4 w-8 h-8 border-t-4 border-r-4 border-white"></div>
                <div className="absolute -bottom-4 -left-4 w-8 h-8 border-b-4 border-l-4 border-white"></div>
                <div className="absolute -bottom-4 -right-4 w-8 h-8 border-b-4 border-r-4 border-white"></div>
              </div>
              <p className="mt-12 text-white font-black text-lg drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] px-8 text-center bg-black/30 backdrop-blur-md py-3 rounded-2xl border border-white/20">
                {showCamera === 'photo' ? 'Center your face' : 'Align card edges with frame'}
              </p>
            </div>
          </div>
          
          <div className="p-12 bg-gradient-to-t from-black/80 to-transparent flex flex-col items-center gap-6">
            <button 
              onClick={capturePhoto}
              className="w-24 h-24 rounded-full bg-white border-[12px] border-white/20 flex items-center justify-center transition-all active:scale-90 hover:scale-110 shadow-2xl shadow-white/20"
            >
              <div className="w-16 h-16 rounded-full bg-slate-900 flex items-center justify-center">
                <Camera className="w-8 h-8 text-white" />
              </div>
            </button>
            <p className="text-white/60 text-xs uppercase font-black tracking-[0.2em]">{t.capture}</p>
          </div>
        </div>
      )}

      <footer className="mt-12 pb-8 text-center opacity-40">
        <p className="text-[10px] font-black text-slate-900 uppercase tracking-[1em]">Smart Bank Form Assistant</p>
      </footer>

      <AIAssistant language={language} />
    </div>
  );
};

export default AccountOpeningForm;
