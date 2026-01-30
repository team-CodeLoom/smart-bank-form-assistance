
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Camera, Upload, CheckCircle2, Volume2, VolumeX, AlertCircle, FileText, Home, Smartphone, RefreshCw, Trash2, X, Image as ImageIcon, BookOpen, User, Landmark, Globe } from 'lucide-react';
import Header from './Header';
import AIAssistant from './AIAssistant';

interface ChequeBookRequestFormProps {
  language: string;
  setLanguage: (lang: string) => void;
  onBack: () => void;
}

const translations: Record<string, any> = {
  en: {
    title: "Cheque Book Request",
    uploadTitle: "Upload Documents",
    uploadDesc: "Please upload your mandatory documents to auto-fill your details.",
    formTitle: "Cheque Book Request Details",
    autoFilled: "Auto-filled",
    submit: "Submit Request",
    camera: "Camera",
    gallery: "Gallery",
    capture: "Capture Photo",
    selectSource: "Select Image Source",
    ocrScanning: "Scanning Documents...",
    ocrDesc: "Using smart OCR technology to extract your account details.",
    mandatory: "Mandatory",
    tagline: "Smart Bank Form Assistant",
    fields: {
      accountNumber: { label: "Account Number", help: "Please enter your bank account number." },
      branchName: { label: "Branch Name", help: "Enter the name of your bank branch." },
      name: { label: "Full Name", help: "Enter your full name as it appears in bank records." },
      mobile: { label: "Mobile Number", help: "Enter your 10-digit mobile number." },
      chequesPerBook: { label: "Number of Cheques per Book", help: "Please select how many cheque leaves you want in each book. 25, 50, or 100.", options: ["25", "50", "100"] },
      numberOfBooks: { label: "Number of Cheque Books", help: "Please select how many cheque books you want. Choose 1, 2, or 5.", options: ["1", "2", "5"] },
      address: {
        title: "Delivery Address",
        houseNo: { label: "House Number", help: "Enter your house or building number." },
        landmark: { label: "Landmark", help: "Enter a nearby well-known place." },
        street: { label: "Street", help: "Enter your street or area name." },
        village: { label: "Village / City", help: "Enter your city or village name." },
        district: { label: "District", help: "Enter your district name." },
        state: { label: "State", help: "Enter your state name." },
        pincode: { label: "Pincode", help: "Enter your 6-digit area pincode." }
      }
    },
    docs: {
      aadhaar: "Aadhaar Card",
      passbook: "Bank Passbook (Page 1)",
      photo: "Passport Photograph"
    },
    validation: {
      required: "This field is required.",
      invalidMobile: "Invalid 10-digit number.",
      allDocs: "Please upload all mandatory documents first."
    }
  },
  te: {
    title: "చెక్ బుక్ అభ్యర్థన",
    uploadTitle: "పత్రాలను అప్‌లోడ్ చేయండి",
    uploadDesc: "మీ వివరాలను ఆటో-ఫిల్ చేయడానికి దయచేసి మీ పత్రాలను అప్‌లోడ్ చేయండి.",
    formTitle: "చెక్ బుక్ అభ్యర్థన వివరాలు",
    autoFilled: "ఆటో-ఫిల్ చేయబడింది",
    submit: "అభ్యర్థనను సమర్పించండి",
    camera: "కెమెరా",
    gallery: "గ్యాలరీ",
    capture: "ఫోటో తీయండి",
    selectSource: "చిత్ర మూలాన్ని ఎంచుకోండి",
    ocrScanning: "పత్రాలను స్కాన్ చేస్తోంది...",
    ocrDesc: "మీ ఖాతా వివరాలను సేకరించడానికి స్మార్ట్ OCR ఉపయోగిస్తోంది.",
    mandatory: "తప్పనిసరి",
    tagline: "స్మార్ట్ బ్యాంక్ ఫారమ్ అసిస్టెంట్",
    fields: {
      accountNumber: { label: "ఖాతా సంఖ్య", help: "మీ బ్యాంక్ ఖాతా సంఖ్యను నమోదు చేయండి." },
      branchName: { label: "బ్రాంచ్ పేరు", help: "మీ బ్యాంక్ బ్రాంచ్ పేరును నమోదు చేయండి." },
      name: { label: "పూర్తి పేరు", help: "బ్యాంక్ రికార్డుల ప్రకారం మీ పూర్తి పేరును నమోదు చేయండి." },
      mobile: { label: "మొబైల్ సంఖ్య", help: "మీ 10 అంకెల మొబైల్ సంఖ్యను నమోదు చేయండి." },
      chequesPerBook: { label: "ప్రతి బుక్‌లో చెక్కుల సంఖ్య", help: "ప్రతి బుక్‌లో ఎన్ని చెక్కులు కావాలో ఎంచుకోండి. 25, 50, లేదా 100.", options: ["25", "50", "100"] },
      numberOfBooks: { label: "చెక్ బుక్కుల సంఖ్య", help: "మీకు ఎన్ని చెక్ బుక్కులు కావాలో ఎంచుకోండి. 1, 2, లేదా 5 ఎంచుకోండి.", options: ["1", "2", "5"] },
      address: {
        title: "డెలివరీ చిరునామా",
        houseNo: { label: "ఇంటి నంబర్", help: "మీ ఇంటి నంబర్‌ను నమోదు చేయండి." },
        landmark: { label: "గుర్తు", help: "దగ్గరలోని ప్రసిద్ధ ప్రదేశాన్ని నమోదు చేయండి." },
        street: { label: "వీధి", help: "మీ వీధి పేరును నమోదు చేయండి." },
        village: { label: "గ్రామం / నగరం", help: "మీ నగరం పేరును నమోదు చేయండి." },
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
    title: "चेक बुक अनुरोध",
    uploadTitle: "दस्तावेज़ अपलोड करें",
    uploadDesc: "अपने विवरणों को स्वतः भरने के लिए कृपया अनिवार्य दस्तावेज़ अपलोड करें।",
    formTitle: "चेक बुक अनुरोध विवरण",
    autoFilled: "स्वततः भरा गया",
    submit: "अनुरोध जमा करें",
    camera: "कैमरा",
    gallery: "गैलरी",
    capture: "फोटो लें",
    selectSource: "छवि स्रोत चुनें",
    ocrScanning: "स्कैनिंग...",
    ocrDesc: "स्मार्ट OCR का उपयोग करके आपके बैंक विवरण निकाले जा रहे हैं।",
    mandatory: "अनिवार्य",
    tagline: "स्मार्ट बैंक फॉर्म असिस्टेंट",
    fields: {
      accountNumber: { label: "खाता संख्या", help: "अपनी बैंक खाता संख्या दर्ज करें।" },
      branchName: { label: "शाखा का नाम", help: "अपनी बैंक शाखा का नाम दर्ज करें।" },
      name: { label: "पूरा नाम", help: "बैंक रिकॉर्ड के अनुसार अपना पूरा नाम दर्ज करें।" },
      mobile: { label: "मोबाइल नंबर", help: "अपना 10 अंकों का मोबाइल नंबर दर्ज करें।" },
      chequesPerBook: { label: "प्रति बुक चेक की संख्या", help: "कृपया चुनें कि आप प्रत्येक बुक में कितने चेक चाहते हैं। 25, 50, या 100।", options: ["25", "50", "100"] },
      numberOfBooks: { label: "चेक बुक्स की संख्या", help: "कृपया चुनें कि आप कितनी चेक बुक चाहते हैं। 1, 2, या 5 चुनें।", options: ["1", "2", "5"] },
      address: {
        title: "वितरण का पता",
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
      allDocs: "कृपया पहले सभी अनिवार्य दस्तावेज़ अपलोड करें।"
    }
  }
};

const ChequeBookRequestForm: React.FC<ChequeBookRequestFormProps> = ({ language, setLanguage, onBack }) => {
  const t = translations[language] || translations.en;
  
  const [uploads, setUploads] = useState<Record<string, string | null>>({ aadhaar: null, passbook: null, photo: null });
  const [formData, setFormData] = useState({
    accountNumber: '', branchName: '', name: '', mobile: '', houseNo: '', landmark: '', 
    street: '', village: '', district: '', state: '', pincode: '',
    chequesPerBook: '', numberOfBooks: ''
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

  const handleDelete = (doc: string) => setUploads(prev => ({ ...prev, [doc]: null }));

  // OCR Logic
  useEffect(() => {
    const allUploaded = uploads.aadhaar && uploads.passbook && uploads.photo;
    if (allUploaded && !isOCRRunning && autoFilledFields.length === 0) {
      setIsOCRRunning(true);
      setTimeout(() => {
        setFormData(prev => ({
          ...prev,
          accountNumber: '42938100234',
          branchName: language === 'te' ? 'జూబ్లీ హిల్స్' : language === 'hi' ? 'जुबली हिल्स' : 'JUBILEE HILLS',
          name: language === 'te' ? 'రామారావు పెンమెత్స' : language === 'hi' ? 'रामाराव पेन्मेत्सा' : 'RAMARAO PENMETSA',
          village: 'HYDERABAD',
          district: 'HYDERABAD',
          state: 'TELANGANA',
          pincode: '500001'
        }));
        setAutoFilledFields(['accountNumber', 'branchName', 'name', 'village', 'district', 'state', 'pincode']);
        setIsOCRRunning(false);
      }, 2500);
    }
  }, [uploads, isOCRRunning, autoFilledFields, language]);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!uploads.aadhaar || !uploads.passbook || !uploads.photo) { alert(t.validation.allDocs); return false; }
    
    const required = ['accountNumber', 'name', 'mobile', 'houseNo', 'village', 'pincode', 'chequesPerBook', 'numberOfBooks'];
    required.forEach(f => {
      if (!formData[f as keyof typeof formData]) newErrors[f] = t.validation.required;
    });

    if (formData.mobile && !/^\d{10}$/.test(formData.mobile)) newErrors.mobile = t.validation.invalidMobile;

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) alert("Cheque Book request submitted successfully!");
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
            <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center text-white"><BookOpen /></div> {t.formTitle}
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <InputWrapper id="accountNumber" label={t.fields.accountNumber.label} help={t.fields.accountNumber.help} isAutoFilled={autoFilledFields.includes('accountNumber')}>
              <input value={formData.accountNumber} onChange={e => setFormData({...formData, accountNumber: e.target.value.replace(/\D/g, '')})} className="w-full px-8 py-5 rounded-[24px] border-2 bg-slate-50 border-slate-100 outline-none focus:border-blue-500 font-bold text-xl" />
            </InputWrapper>
            <InputWrapper id="branchName" label={t.fields.branchName.label} help={t.fields.branchName.help} isAutoFilled={autoFilledFields.includes('branchName')}>
              <input value={formData.branchName} onChange={e => setFormData({...formData, branchName: e.target.value})} className="w-full px-8 py-5 rounded-[24px] border-2 bg-slate-50 border-slate-100 outline-none focus:border-blue-500 font-bold text-xl" />
            </InputWrapper>
            <InputWrapper id="name" label={t.fields.name.label} help={t.fields.name.help} isAutoFilled={autoFilledFields.includes('name')}>
              <input value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className={`w-full px-8 py-5 rounded-[24px] border-2 outline-none focus:border-blue-500 font-bold text-xl ${autoFilledFields.includes('name') ? 'bg-blue-50/50 border-blue-200' : 'bg-slate-50 border-slate-100'}`} />
            </InputWrapper>
            <InputWrapper id="mobile" label={t.fields.mobile.label} help={t.fields.mobile.help}>
              <input value={formData.mobile} onChange={e => setFormData({...formData, mobile: e.target.value.replace(/\D/g, '')})} maxLength={10} className="w-full px-8 py-5 rounded-[24px] border-2 bg-slate-50 border-slate-100 outline-none focus:border-blue-500 font-bold text-xl" />
            </InputWrapper>
          </div>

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

          {/* Cheque Specifics */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <InputWrapper id="chequesPerBook" label={t.fields.chequesPerBook.label} help={t.fields.chequesPerBook.help}>
              <div className="flex gap-4">
                {t.fields.chequesPerBook.options.map((opt: string) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setFormData({...formData, chequesPerBook: opt})}
                    className={`flex-1 py-4 border-2 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
                      formData.chequesPerBook === opt ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'bg-slate-50 border-slate-100 text-slate-500'
                    }`}
                  >
                    {formData.chequesPerBook === opt && <CheckCircle2 className="w-4 h-4" />}
                    {opt}
                  </button>
                ))}
              </div>
            </InputWrapper>
            <InputWrapper id="numberOfBooks" label={t.fields.numberOfBooks.label} help={t.fields.numberOfBooks.help}>
              <div className="flex gap-4">
                {t.fields.numberOfBooks.options.map((opt: string) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setFormData({...formData, numberOfBooks: opt})}
                    className={`flex-1 py-4 border-2 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
                      formData.numberOfBooks === opt ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'bg-slate-50 border-slate-100 text-slate-500'
                    }`}
                  >
                    {formData.numberOfBooks === opt && <CheckCircle2 className="w-4 h-4" />}
                    {opt}
                  </button>
                ))}
              </div>
            </InputWrapper>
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
        <div className="fixed inset-0 bg-black z-[120] flex flex-col animate-in fade-in duration-500">
          <div className="p-8 flex justify-between text-white bg-gradient-to-b from-black/80 to-transparent">
            <div><p className="font-bold text-lg">{t.docs[showCamera]}</p></div>
            <button onClick={stopCamera} className="p-3 bg-white/10 hover:bg-white/20 rounded-full transition-all"><X className="w-8 h-8" /></button>
          </div>
          <div className="flex-1 flex items-center justify-center relative overflow-hidden"><video ref={videoRef} autoPlay playsInline className={`w-full h-full object-cover ${showCamera === 'photo' ? 'scale-x-[-1]' : ''}`} /></div>
          <div className="p-12 bg-gradient-to-t from-black/80 to-transparent flex flex-col items-center gap-6">
            <button onClick={capturePhoto} className="w-24 h-24 rounded-full bg-white border-[12px] border-white/20 flex items-center justify-center shadow-2xl active:scale-95 transition-all"><div className="w-16 h-16 rounded-full bg-slate-900" /></button>
            <p className="text-white/60 text-xs uppercase font-black tracking-widest">{t.capture}</p>
          </div>
        </div>
      )}

      <footer className="mt-12 pb-8 text-center opacity-40"><p className="text-[10px] tracking-[1em] font-black uppercase">{t.tagline}</p></footer>
      <AIAssistant language={language} />
    </div>
  );
};

export default ChequeBookRequestForm;
