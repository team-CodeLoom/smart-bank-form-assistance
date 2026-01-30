
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Camera, Upload, CheckCircle2, Volume2, VolumeX, AlertCircle, FileText, User, Home, Smartphone, RefreshCw, Trash2, X, Image as ImageIcon, Landmark, Calendar, DollarSign, Globe2 } from 'lucide-react';
import Header from './Header';
import AIAssistant from './AIAssistant';

interface KYCUpdateFormProps {
  language: string;
  setLanguage: (lang: string) => void;
  onBack: () => void;
}

const translations: Record<string, any> = {
  en: {
    title: "KYC Update Form",
    uploadTitle: "Upload Documents",
    uploadDesc: "Please upload your mandatory documents to auto-fill your KYC details.",
    formTitle: "Digital KYC Details",
    autoFilled: "Auto-filled",
    submit: "Submit KYC Update",
    camera: "Camera",
    gallery: "Gallery",
    capture: "Capture Photo",
    selectSource: "Select Source",
    ocrScanning: "Scanning Documents...",
    ocrDesc: "Extracting your information using smart technology.",
    mandatory: "Mandatory",
    tagline: "Smart Bank Form Assistant",
    fields: {
      accountNumber: { label: "Account Number", help: "Please enter your 11-digit bank account number." },
      branchName: { label: "Branch Name", help: "Enter the name of your home bank branch." },
      name: { label: "Full Name", help: "Enter your full name as printed on your Aadhaar card." },
      mobile: { label: "Mobile Number", help: "Enter your 10-digit registered mobile number." },
      sex: { label: "Sex", help: "Please select your gender.", options: ["Male", "Female", "Other"] },
      dob: { label: "Date of Birth", help: "Select your date of birth as per government records." },
      occupation: { 
        label: "Occupation", 
        help: "Choose your current occupation from the list.",
        options: ["Salaried", "Self-employed", "Business", "Student", "Retired", "Agriculture", "Others"] 
      },
      nationality: { label: "Nationality", help: "Please select your nationality. Choose Indian or Non-Indian.", options: ["Indian", "Non-Indian"] },
      income: { label: "Annual Income", help: "Please enter your approximate annual income in numbers." },
      address: {
        title: "Address Details",
        houseNo: { label: "House Number", help: "Enter your house or flat number." },
        landmark: { label: "Landmark", help: "Enter a nearby well-known place or landmark." },
        street: { label: "Street", help: "Enter your street or locality name." },
        village: { label: "Village / City", help: "Enter your city or village name." },
        district: { label: "District", help: "Enter your district name." },
        state: { label: "State", help: "Enter your state name." },
        pincode: { label: "Pincode", help: "Enter your 6-digit area pincode." }
      }
    },
    docs: {
      aadhaar: "Aadhaar Card",
      passbook: "Bank Passbook",
      photo: "Passport Photo"
    },
    validation: {
      required: "This field is required.",
      invalidMobile: "Invalid 10-digit mobile number.",
      allDocs: "Please upload all 3 documents first."
    }
  },
  te: {
    title: "KYC అప్‌డేట్ ఫారమ్",
    uploadTitle: "పత్రాలను అప్‌లోడ్ చేయండి",
    uploadDesc: "మీ KYC వివరాలను ఆటో-ఫిల్ చేయడానికి దయచేసి మీ తప్పనిసరి పత్రాలను అప్‌లోడ్ చేయండి.",
    formTitle: "డిజిటల్ KYC వివరాలు",
    autoFilled: "ఆటో-ఫిల్ చేయబడింది",
    submit: "KYC అప్‌డేట్‌ను సమర్పించండి",
    camera: "కెమెరా",
    gallery: "గ్యాలరీ",
    capture: "ఫోటో తీయండి",
    selectSource: "మూలాన్ని ఎంచుకోండి",
    ocrScanning: "పత్రాలను స్కాన్ చేస్తోంది...",
    ocrDesc: "స్మార్ట్ టెక్నాలజీని ఉపయోగించి మీ సమాచారాన్ని సేకరిస్తోంది.",
    mandatory: "తప్పనిసరి",
    tagline: "స్మార్ట్ బ్యాంక్ ఫారమ్ అసిస్టెంట్",
    fields: {
      accountNumber: { label: "ఖాతా సంఖ్య", help: "దయచేసి మీ 11 అంకెల బ్యాంక్ ఖాతా సంఖ్యను నమోదు చేయండి." },
      branchName: { label: "బ్రాంచ్ పేరు", help: "మీ బ్యాంక్ బ్రాంచ్ పేరును నమోదు చేయండి." },
      name: { label: "పూర్తి పేరు", help: "ఆధార్ కార్డులో ఉన్న విధంగా మీ పూర్తి పేరును నమోదు చేయండి." },
      mobile: { label: "మొబైల్ సంఖ్య", help: "మీ 10 అంకెల రిజిస్టర్డ్ మొబైల్ సంఖ్యను నమోదు చేయండి." },
      sex: { label: "లింగం", help: "దయచేసి మీ లింగాన్ని ఎంచుకోండి.", options: ["పురుషుడు", "స్త్రీ", "ఇతరులు"] },
      dob: { label: "పుట్టిన తేదీ", help: "ప్రభుత్వ రికార్డుల ప్రకారం మీ పుట్టిన తేదీని ఎంచుకోండి." },
      occupation: { 
        label: "వృత్తి", 
        help: "జాబితా నుండి మీ ప్రస్తుత వృత్తిని ఎంచుకోండి.",
        options: ["ఉద్యోగి", "స్వయం ఉపాధి", "వ్యాపారం", "విద్యార్థి", "రిటైర్డ్", "వ్యవసాయం", "ఇతరులు"] 
      },
      nationality: { label: "జాతీయత", help: "దయచేసి మీ జాతీయతను ఎంచుకోండి. భారతీయ లేదా భారాతీయేతర ఎంచుకోండి.", options: ["భారతీయ", "భారాతీయేతర"] },
      income: { label: "వార్షిక ఆదాయం", help: "దయచేసి మీ సుమారు వార్షిక ఆదాయాన్ని అంకెలలో నమోదు చేయండి." },
      address: {
        title: "చిరునామా వివరాలు",
        houseNo: { label: "ఇంటి నంబర్", help: "మీ ఇంటి నంబర్‌ను నమోదు చేయండి." },
        landmark: { label: "గుర్తు", help: "దగ్గరలోని ప్రసిద్ధ ప్రదేశాన్ని నమోదు చేయండి." },
        street: { label: "వీధి", help: "మీ వీధి పేరును నమోదు చేయండి." },
        village: { label: "గ్రామం / నగరం", help: "మీ నగరం లేదా గ్రామం పేరును నమోదు చేయండి." },
        district: { label: "జిల్లా", help: "మీ జిల్లా పేరును నమోదు చేయండి." },
        state: { label: "రాష్ట్రం", help: "మీ రాష్ట్రం పేరును నమోదు చేయండి." },
        pincode: { label: "పిన్‌కోడ్", help: "మీ 6 అంకెల పిన్‌కోడ్‌ను నమోదు చేయండి." }
      }
    },
    docs: {
      aadhaar: "ఆధార్ కార్డ్",
      passbook: "బ్యాంక్ పాస్‌బుక్",
      photo: "పాస్‌పోర్ట్ ఫోటో"
    },
    validation: {
      required: "ఈ ఫీల్డ్ తప్పనిసరి.",
      invalidMobile: "సరైన మొబైల్ సంఖ్యను నమోదు చేయండి.",
      allDocs: "ముందుగా అన్ని పత్రాలను అప్‌లోడ్ చేయండి."
    }
  },
  hi: {
    title: "KYC अपडेट फॉर्म",
    uploadTitle: "दस्तावेज़ अपलोड करें",
    uploadDesc: "अपने KYC विवरणों को स्वतः भरने के लिए कृपया अनिवार्य दस्तावेज़ अपलोड करें।",
    formTitle: "डिजिटल KYC विवरण",
    autoFilled: "स्वततः भरा गया",
    submit: "KYC अपडेट जमा करें",
    camera: "कैमरा",
    gallery: "गैलरी",
    capture: "फोटो लें",
    selectSource: "स्रोत चुनें",
    ocrScanning: "स्कैनिंग...",
    ocrDesc: "स्मार्ट तकनीक का उपयोग करके विवरण निकाला जा रहा है।",
    mandatory: "अनिवार्य",
    tagline: "स्मार्ट बैंक फॉर्म असिस्टेंट",
    fields: {
      accountNumber: { label: "खाता संख्या", help: "कृपया अपनी 11 अंकों की बैंक खाता संख्या दर्ज करें।" },
      branchName: { label: "शाखा का नाम", help: "अपनी बैंक शाखा का नाम दर्ज करें।" },
      name: { label: "पूरा नाम", help: "अपना पूरा नाम वैसे ही दर्ज करें जैसा आपके आधार कार्ड पर है।" },
      mobile: { label: "मोबाइल नंबर", help: "अपना 10 अंकों का पंजीकृत मोबाइल नंबर दर्ज करें।" },
      sex: { label: "लिंग", help: "कृपया अपना लिंग चुनें।", options: ["पुरुष", "महिला", "अन्य"] },
      dob: { label: "जन्म तिथि", help: "दस्तावेजों के अनुसार अपनी जन्म तिथि चुनें।" },
      occupation: { 
        label: "व्यवसाय", 
        help: "सूची से अपना वर्तमान व्यवसाय चुनें।",
        options: ["वेतनभोगी", "स्व-नियोजित", "व्यवसाय", "छात्र", "सेवानिवृत्त", "कृषि", "अन्य"] 
      },
      nationality: { label: "राष्ट्रीयता", help: "कृपया अपनी राष्ट्रीयता चुनें। भारतीय या गैर-भारतीय चुनें।", options: ["भारतीय", "गैर-भारतीय"] },
      income: { label: "वार्षिक आय", help: "कृपया अपनी अनुमानित वार्षिक आय अंकों में दर्ज करें।" },
      address: {
        title: "पते का विवरण",
        houseNo: { label: "मकान नंबर", help: "अपना मकान नंबर दर्ज करें।" },
        landmark: { label: "लैंडमार्क", help: "पास की किसी प्रसिद्ध जगह को दर्ज करें।" },
        street: { label: "गली", help: "अपनी गली का नाम दर्ज करें।" },
        village: { label: "गांव / शहर", help: "अपने शहर का नाम दर्ज करें।" },
        district: { label: "जिला", help: "अपने जिले का नाम दर्ज करें।" },
        state: { label: "राज्य", help: "अपने राज्य का नाम दर्ज करें।" },
        pincode: { label: "पिनकोड", help: "अपना 6 अंकों का पिनकोड दर्ज करें।" }
      }
    },
    docs: {
      aadhaar: "आधार कार्ड",
      passbook: "बैंक पासबुक",
      photo: "पासपोर्ट फोटो"
    },
    validation: {
      required: "यह फ़ील्ड अनिवार्य है।",
      invalidMobile: "मान्य मोबाइल नंबर दर्ज करें।",
      allDocs: "कृपया पहले सभी दस्तावेज़ अपलोड करें।"
    }
  }
};

const KYCUpdateForm: React.FC<KYCUpdateFormProps> = ({ language, setLanguage, onBack }) => {
  const t = translations[language] || translations.en;
  
  const [uploads, setUploads] = useState<Record<string, string | null>>({ aadhaar: null, passbook: null, photo: null });
  const [formData, setFormData] = useState({
    accountNumber: '', branchName: '', name: '', mobile: '', sex: '', dob: '', 
    occupation: '', nationality: '', income: '', houseNo: '', landmark: '', 
    street: '', village: '', district: '', state: '', pincode: ''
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

  const startCamera = async (docType: string) => {
    setShowCamera(docType);
    setShowSourceSelector(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: docType === 'photo' ? 'user' : 'environment', width: { ideal: 1280 } } 
      });
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch (err) {
      alert("Camera access failed.");
      setShowCamera(null);
    }
  };

  const stopCamera = () => {
    if (videoRef.current?.srcObject) (videoRef.current.srcObject as MediaStream).getTracks().forEach(t => t.stop());
    setShowCamera(null);
  };

  const capturePhoto = () => {
    if (videoRef.current && showCamera) {
      const canvas = document.createElement('canvas');
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        if (showCamera === 'photo') { ctx.translate(canvas.width, 0); ctx.scale(-1, 1); }
        ctx.drawImage(videoRef.current, 0, 0);
        setUploads(prev => ({ ...prev, [showCamera]: canvas.toDataURL('image/jpeg', 0.8) }));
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

  const handleDelete = (doc: string) => setUploads(prev => ({ ...prev, [doc]: null }));

  useEffect(() => {
    const allUploaded = uploads.aadhaar && uploads.passbook && uploads.photo;
    if (allUploaded && !isOCRRunning && autoFilledFields.length === 0) {
      setIsOCRRunning(true);
      setTimeout(() => {
        setFormData(prev => ({
          ...prev,
          name: language === 'te' ? 'రామారావు పెన్మెత్స' : language === 'hi' ? 'रामाराव पेन्मेत्सा' : 'RAMARAO PENMETSA',
          dob: '1985-06-15',
          sex: language === 'te' ? 'పురుషుడు' : language === 'hi' ? 'पुरुष' : 'Male',
          village: 'HYDERABAD',
          district: 'HYDERABAD',
          state: 'TELANGANA',
          pincode: '500001',
          nationality: language === 'te' ? 'భారతీయ' : language === 'hi' ? 'भारतीय' : 'Indian'
        }));
        setAutoFilledFields(['name', 'dob', 'sex', 'village', 'district', 'state', 'pincode', 'nationality']);
        setIsOCRRunning(false);
      }, 2500);
    }
  }, [uploads, isOCRRunning, autoFilledFields, language]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!uploads.aadhaar || !uploads.passbook || !uploads.photo) { alert(t.validation.allDocs); return false; }
    
    const requiredFields = ['accountNumber', 'branchName', 'name', 'mobile', 'sex', 'dob', 'occupation', 'nationality', 'income', 'houseNo', 'village', 'pincode'];
    requiredFields.forEach(f => {
      if (!formData[f as keyof typeof formData]) newErrors[f] = t.validation.required;
    });

    if (formData.mobile && !/^\d{10}$/.test(formData.mobile)) newErrors.mobile = t.validation.invalidMobile;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) alert("KYC Update submitted successfully!");
  };

  const InputWrapper = ({ id, label, help, children, isAutoFilled }: any) => (
    <div className="relative animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-2">
        <label htmlFor={id} className="text-base font-bold text-slate-700 flex items-center gap-2">
          {label}
          {isAutoFilled && <span className="text-[10px] bg-blue-100 text-blue-600 px-2 py-0.5 rounded-full uppercase tracking-tighter font-black ring-1 ring-blue-200">{t.autoFilled}</span>}
        </label>
        <button type="button" onClick={() => handleSpeak(help, id)} className={`p-2 rounded-xl transition-all shadow-sm ${speakingId === id ? 'bg-red-500 text-white' : 'bg-slate-50 text-slate-400 hover:bg-blue-50 hover:text-blue-600'}`}>
          {speakingId === id ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
        </button>
      </div>
      {children}
      {errors[id] && <p className="mt-2 text-sm text-red-500 font-bold flex items-center gap-2 animate-pulse"><AlertCircle className="w-4 h-4" /> {errors[id]}</p>}
    </div>
  );

  return (
    <div className="min-h-screen welcome-bg flex flex-col pt-20 overflow-y-auto relative pb-24">
      <Header onBack={onBack} currentLanguage={language} setLanguage={setLanguage} />
      
      <main className="flex-1 max-w-4xl mx-auto w-full px-4 py-8 z-10">
        <div className="mb-10 text-center">
          <h1 className="text-3xl md:text-5xl font-black text-slate-800 tracking-tight shimmer-text mb-4">{t.title}</h1>
          <p className="text-lg text-slate-500 font-semibold">{t.uploadDesc}</p>
        </div>

        {/* Uploads */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-12">
          {Object.entries(t.docs).map(([key, label]: any) => (
            <div key={key} className={`relative p-6 rounded-[32px] border-2 transition-all flex flex-col items-center justify-center gap-4 group overflow-hidden h-64 ${uploads[key] ? 'bg-white border-green-500 shadow-xl' : 'bg-white border-dashed border-slate-200 hover:border-blue-400'}`}>
              {uploads[key] ? (
                <>
                  <img src={uploads[key] as string} alt={label} className="absolute inset-0 w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex flex-col items-center justify-center gap-3">
                    <button onClick={() => setShowSourceSelector(key)} className="w-40 py-3 bg-white text-slate-900 rounded-2xl font-bold flex items-center justify-center gap-2"><RefreshCw className="w-4 h-4" /> Retake</button>
                    <button onClick={() => handleDelete(key)} className="w-40 py-3 bg-red-500 text-white rounded-2xl font-bold flex items-center justify-center gap-2"><Trash2 className="w-4 h-4" /> Delete</button>
                  </div>
                  <div className="absolute top-4 right-4 bg-green-500 text-white p-2 rounded-full z-20"><CheckCircle2 className="w-5 h-5" /></div>
                </>
              ) : (
                <>
                  <div className="w-16 h-16 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center">{key === 'photo' ? <Camera /> : <FileText />}</div>
                  <div className="text-center"><p className="font-bold text-slate-800">{label}</p><p className="text-[10px] text-slate-400 font-black uppercase">{t.mandatory}</p></div>
                  <button onClick={() => setShowSourceSelector(key)} className="w-full mt-2 py-3 bg-slate-900 text-white rounded-2xl font-bold text-xs"><Upload className="w-4 h-4 inline mr-2" /> {t.gallery}</button>
                </>
              )}
            </div>
          ))}
        </section>

        {isOCRRunning && (
          <div className="mb-12 p-10 bg-blue-600 text-white rounded-[40px] flex items-center gap-8 animate-in zoom-in-95">
            <div className="w-12 h-12 border-4 border-white/20 border-t-white rounded-full animate-spin" />
            <div><h3 className="text-2xl font-black">{t.ocrScanning}</h3><p className="opacity-80">{t.ocrDesc}</p></div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white/90 backdrop-blur-2xl border-2 border-slate-100 rounded-[48px] p-6 md:p-12 shadow-2xl">
          <h2 className="text-2xl md:text-3xl font-black text-slate-800 mb-10 flex items-center gap-4">
            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white"><Landmark /></div> {t.formTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <InputWrapper id="accountNumber" label={t.fields.accountNumber.label} help={t.fields.accountNumber.help}>
              <input value={formData.accountNumber} onChange={e => setFormData({...formData, accountNumber: e.target.value.replace(/\D/g, '')})} className="w-full px-8 py-5 rounded-[24px] border-2 bg-slate-50 border-slate-100 outline-none focus:border-blue-500 font-bold text-xl" />
            </InputWrapper>
            <InputWrapper id="branchName" label={t.fields.branchName.label} help={t.fields.branchName.help}>
              <input value={formData.branchName} onChange={e => setFormData({...formData, branchName: e.target.value})} className="w-full px-8 py-5 rounded-[24px] border-2 bg-slate-50 border-slate-100 outline-none focus:border-blue-500 font-bold text-xl" />
            </InputWrapper>
            <InputWrapper id="name" label={t.fields.name.label} help={t.fields.name.help} isAutoFilled={autoFilledFields.includes('name')}>
              <input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className={`w-full px-8 py-5 rounded-[24px] border-2 outline-none focus:border-blue-500 font-bold text-xl ${autoFilledFields.includes('name') ? 'bg-blue-50/50 border-blue-200' : 'bg-slate-50 border-slate-100'}`} />
            </InputWrapper>
            <InputWrapper id="mobile" label={t.fields.mobile.label} help={t.fields.mobile.help}>
              <input value={formData.mobile} onChange={e => setFormData({...formData, mobile: e.target.value.replace(/\D/g, '')})} maxLength={10} className="w-full px-8 py-5 rounded-[24px] border-2 bg-slate-50 border-slate-100 outline-none focus:border-blue-500 font-bold text-xl" />
            </InputWrapper>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <InputWrapper id="sex" label={t.fields.sex.label} help={t.fields.sex.help} isAutoFilled={autoFilledFields.includes('sex')}>
              <select value={formData.sex} onChange={e => setFormData({...formData, sex: e.target.value})} className={`w-full px-8 py-5 rounded-[24px] border-2 outline-none focus:border-blue-500 font-bold text-xl appearance-none ${autoFilledFields.includes('sex') ? 'bg-blue-50/50 border-blue-200' : 'bg-slate-50 border-slate-100'}`}>
                <option value="">Select</option>
                {t.fields.sex.options.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </InputWrapper>
            <InputWrapper id="dob" label={t.fields.dob.label} help={t.fields.dob.help} isAutoFilled={autoFilledFields.includes('dob')}>
              <div className="relative">
                <input type="date" value={formData.dob} onChange={e => setFormData({...formData, dob: e.target.value})} className={`w-full px-8 py-5 rounded-[24px] border-2 outline-none focus:border-blue-500 font-bold text-xl appearance-none ${autoFilledFields.includes('dob') ? 'bg-blue-50/50 border-blue-200' : 'bg-slate-50 border-slate-100'}`} />
                <Calendar className="absolute right-6 top-1/2 -translate-y-1/2 w-6 h-6 text-slate-400 pointer-events-none" />
              </div>
            </InputWrapper>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <InputWrapper id="occupation" label={t.fields.occupation.label} help={t.fields.occupation.help}>
              <select value={formData.occupation} onChange={e => setFormData({...formData, occupation: e.target.value})} className="w-full px-8 py-5 rounded-[24px] border-2 bg-slate-50 border-slate-100 outline-none focus:border-blue-500 font-bold text-xl appearance-none">
                <option value="">Select Occupation</option>
                {t.fields.occupation.options.map((opt: string) => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </InputWrapper>
            <InputWrapper id="income" label={t.fields.income.label} help={t.fields.income.help}>
              <div className="relative">
                <input value={formData.income} onChange={e => setFormData({...formData, income: e.target.value.replace(/\D/g, '')})} className="w-full px-12 py-5 rounded-[24px] border-2 bg-slate-50 border-slate-100 outline-none focus:border-blue-500 font-bold text-xl" />
                <DollarSign className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              </div>
            </InputWrapper>
          </div>

          <InputWrapper id="nationality" label={t.fields.nationality.label} help={t.fields.nationality.help} isAutoFilled={autoFilledFields.includes('nationality')}>
            <div className="flex gap-4">
              {t.fields.nationality.options.map((opt: string) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => setFormData({...formData, nationality: opt})}
                  className={`flex-1 py-4 px-6 rounded-2xl border-2 font-bold flex items-center justify-between transition-all ${
                    formData.nationality === opt ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-slate-100 bg-slate-50 text-slate-500'
                  }`}
                >
                  {opt}
                  <div className={`w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all ${formData.nationality === opt ? 'bg-blue-600 border-blue-600' : 'bg-white border-slate-200'}`}>
                    {formData.nationality === opt && <CheckCircle2 className="w-4 h-4 text-white" />}
                  </div>
                </button>
              ))}
            </div>
          </InputWrapper>

          <div className="mt-12 mb-10 border-t-2 border-slate-100 pt-10">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center text-blue-600"><Home /></div>
              <h3 className="text-xl font-black text-slate-700">{t.fields.address.title}</h3>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <InputWrapper id="houseNo" label={t.fields.address.houseNo.label} help={t.fields.address.houseNo.help}>
                <input value={formData.houseNo} onChange={e => setFormData({...formData, houseNo: e.target.value})} className="w-full px-8 py-5 rounded-[24px] border-2 bg-slate-50 border-slate-100 outline-none focus:border-blue-500 font-bold text-xl" />
              </InputWrapper>
              <InputWrapper id="landmark" label={t.fields.address.landmark.label} help={t.fields.address.landmark.help}>
                <input value={formData.landmark} onChange={e => setFormData({...formData, landmark: e.target.value})} className="w-full px-8 py-5 rounded-[24px] border-2 bg-slate-50 border-slate-100 outline-none focus:border-blue-500 font-bold text-xl" />
              </InputWrapper>
              <InputWrapper id="street" label={t.fields.address.street.label} help={t.fields.address.street.help}>
                <input value={formData.street} onChange={e => setFormData({...formData, street: e.target.value})} className="w-full px-8 py-5 rounded-[24px] border-2 bg-slate-50 border-slate-100 outline-none focus:border-blue-500 font-bold text-xl" />
              </InputWrapper>
              <InputWrapper id="village" label={t.fields.address.village.label} help={t.fields.address.village.help} isAutoFilled={autoFilledFields.includes('village')}>
                <input value={formData.village} onChange={e => setFormData({...formData, village: e.target.value})} className={`w-full px-8 py-5 rounded-[24px] border-2 outline-none focus:border-blue-500 font-bold text-xl ${autoFilledFields.includes('village') ? 'bg-blue-50/50 border-blue-200' : 'bg-slate-50 border-slate-100'}`} />
              </InputWrapper>
              <InputWrapper id="district" label={t.fields.address.district.label} help={t.fields.address.district.help} isAutoFilled={autoFilledFields.includes('district')}>
                <input value={formData.district} onChange={e => setFormData({...formData, district: e.target.value})} className={`w-full px-8 py-5 rounded-[24px] border-2 outline-none focus:border-blue-500 font-bold text-xl ${autoFilledFields.includes('district') ? 'bg-blue-50/50 border-blue-200' : 'bg-slate-50 border-slate-100'}`} />
              </InputWrapper>
              <div className="grid grid-cols-2 gap-4">
                <InputWrapper id="state" label={t.fields.address.state.label} help={t.fields.address.state.help} isAutoFilled={autoFilledFields.includes('state')}>
                  <input value={formData.state} onChange={e => setFormData({...formData, state: e.target.value})} className={`w-full px-4 py-5 rounded-[24px] border-2 outline-none focus:border-blue-500 font-bold text-xl ${autoFilledFields.includes('state') ? 'bg-blue-50/50 border-blue-200' : 'bg-slate-50 border-slate-100'}`} />
                </InputWrapper>
                <InputWrapper id="pincode" label={t.fields.address.pincode.label} help={t.fields.address.pincode.help} isAutoFilled={autoFilledFields.includes('pincode')}>
                  <input value={formData.pincode} onChange={e => setFormData({...formData, pincode: e.target.value.replace(/\D/g, '')})} maxLength={6} className={`w-full px-4 py-5 rounded-[24px] border-2 outline-none focus:border-blue-500 font-bold text-xl ${autoFilledFields.includes('pincode') ? 'bg-blue-50/50 border-blue-200' : 'bg-slate-50 border-slate-100'}`} />
                </InputWrapper>
              </div>
            </div>
          </div>

          <button type="submit" className="w-full py-8 bg-slate-900 text-white rounded-[32px] font-black text-2xl shadow-xl hover:bg-blue-600 transition-all">{t.submit}</button>
        </form>
      </main>

      <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileChange} />
      
      {showSourceSelector && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-md flex items-center justify-center z-[110] p-4">
          <div className="w-full max-w-sm bg-white rounded-[48px] p-10 relative">
            <button onClick={() => setShowSourceSelector(null)} className="absolute top-8 right-8 text-slate-400"><X /></button>
            <h3 className="text-2xl font-black mb-8 text-center">{t.selectSource}</h3>
            <div className="flex flex-col gap-4">
              <button onClick={() => startCamera(showSourceSelector)} className="flex items-center gap-4 p-6 bg-blue-50 rounded-3xl font-bold"><Camera /> {t.camera}</button>
              <button onClick={() => fileInputRef.current?.click()} className="flex items-center gap-4 p-6 bg-slate-50 rounded-3xl font-bold"><ImageIcon /> {t.gallery}</button>
            </div>
          </div>
        </div>
      )}

      {showCamera && (
        <div className="fixed inset-0 bg-black z-[120] flex flex-col">
          <div className="p-8 flex justify-between text-white bg-gradient-to-b from-black/80 to-transparent">
            <div><p className="font-bold text-lg">{t.docs[showCamera]}</p></div>
            <button onClick={stopCamera} className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all"><X className="w-8 h-8" /></button>
          </div>
          <div className="flex-1 flex items-center justify-center relative"><video ref={videoRef} autoPlay playsInline className={`w-full h-full object-cover ${showCamera === 'photo' ? 'scale-x-[-1]' : ''}`} /></div>
          <div className="p-12 bg-gradient-to-t from-black/80 to-transparent flex flex-col items-center gap-6">
            <button onClick={capturePhoto} className="w-24 h-24 rounded-full bg-white border-[12px] border-white/20 flex items-center justify-center shadow-2xl"><div className="w-16 h-16 rounded-full bg-slate-900" /></button>
            <p className="text-white/60 text-xs uppercase font-black tracking-widest">{t.capture}</p>
          </div>
        </div>
      )}

      <footer className="mt-12 pb-8 text-center opacity-40"><p className="text-[10px] tracking-[1em] font-black uppercase">{t.tagline}</p></footer>
      <AIAssistant language={language} />
    </div>
  );
};

export default KYCUpdateForm;
