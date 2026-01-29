import React, { useState, useRef, useEffect } from 'react';
import { useLanguage } from '../App';
import { translations } from '../data/i18n';
import { generateBeautyImage, chatWithConsultant } from '../services/geminiService';
import { AIModule } from '../types';
import { SERVICES } from '../data/services';

const MODULES = [
  { id: AIModule.MAKEUP, label: "Makeup", icon: "💄" },
  { id: AIModule.NAILS, label: "Nails", icon: "💅" },
  { id: AIModule.HAIRSTYLE, label: "Hair Style", icon: "💇‍♀️" },
  { id: AIModule.HAIRCOLOR, label: "Hair Color", icon: "🎨" },
  { id: AIModule.LASHES, label: "Lashes", icon: "👁️" },
  { id: AIModule.BRIDAL, label: "Bridal", icon: "👰" },
  { id: AIModule.SKIN, label: "Skin Glow", icon: "✨" },
];

const AIStudio: React.FC = () => {
  const { lang } = useLanguage();
  const t = translations[lang];
  
  const [selectedModule, setSelectedModule] = useState<AIModule>(AIModule.MAKEUP);
  const [image, setImage] = useState<string | null>(null);
  const [refImage, setRefImage] = useState<string | null>(null);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [promptInput, setPromptInput] = useState("");
  const [isPro, setIsPro] = useState(true);

  // Chat state
  const [chatMessage, setChatMessage] = useState("");
  const [chatHistory, setChatHistory] = useState<{role: 'user'|'model', parts: {text: string}[]}[]>([]);
  const [chatLoading, setChatLoading] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const refInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, isRef = false) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (isRef) setRefImage(reader.result as string);
        else setImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleGenerate = async () => {
    if (!image) return;
    setLoading(true);
    setError(null);
    setResultImage(null);

    // Build module specific prompt prefix
    let moduleInstruction = "";
    switch (selectedModule) {
        case AIModule.MAKEUP: moduleInstruction = "Apply a professional makeup look. Style: "; break;
        case AIModule.NAILS: moduleInstruction = "Change the nail design to a professional salon look. Style: "; break;
        case AIModule.HAIRSTYLE: moduleInstruction = "Change the hairstyle while keeping the face exactly the same. Style: "; break;
        case AIModule.HAIRCOLOR: moduleInstruction = "Dye the hair with high quality salon color. Color: "; break;
        case AIModule.LASHES: moduleInstruction = "Add eyelash extensions (volume or classic). Style: "; break;
        case AIModule.BRIDAL: moduleInstruction = "Create a full bridal makeover including hair and makeup. Style: "; break;
        case AIModule.SKIN: moduleInstruction = "Smooth the skin texture, add a healthy glow, remove blemishes. Keep it natural."; break;
    }

    const fullPrompt = `${moduleInstruction} ${promptInput || 'Glamorous and elegant'}.`;

    try {
        const result = await generateBeautyImage(image, fullPrompt, selectedModule, isPro, refImage || undefined);
        setResultImage(result);
    } catch (err: any) {
        setError("Failed to generate image. " + (err.message || "Please try again."));
    } finally {
        setLoading(false);
    }
  };

  const handleChat = async () => {
      if(!chatMessage.trim()) return;
      setChatLoading(true);
      const newHistory = [...chatHistory, {role: 'user' as const, parts: [{text: chatMessage}]}];
      setChatHistory(newHistory);
      setChatMessage("");
      
      try {
          const response = await chatWithConsultant(newHistory, chatMessage);
          setChatHistory([...newHistory, {role: 'model' as const, parts: [{text: response}]}]);
      } catch (e) {
          console.error(e);
      } finally {
          setChatLoading(false);
      }
  };

  return (
    <div className="min-h-screen bg-stone-50 pb-20">
      <div className="bg-queen-pink text-white py-12 text-center">
        <h1 className="text-4xl font-bold mb-2">{t.aiStudio} ✨</h1>
        <p className="opacity-90">Experience your new look before you commit</p>
      </div>

      <div className="container mx-auto px-4 mt-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Controls Panel */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
                <h3 className="font-bold text-lg mb-4 text-queen-dark">1. Upload Photo</h3>
                <div 
                    onClick={() => fileInputRef.current?.click()}
                    className="border-2 border-dashed border-queen-pink/30 rounded-xl p-8 text-center cursor-pointer hover:bg-pink-50 transition-colors"
                >
                    {image ? (
                        <img src={image} alt="Upload" className="w-full h-48 object-cover rounded-lg" />
                    ) : (
                        <div className="text-gray-400">
                            <span className="text-2xl block mb-2">📸</span>
                            <span className="text-sm font-medium">{t.uploadSelfie}</span>
                        </div>
                    )}
                    <input type="file" ref={fileInputRef} onChange={(e) => handleImageUpload(e)} className="hidden" accept="image/*" />
                </div>
                
                <div className="mt-4">
                     <p className="text-xs text-gray-500 mb-2">Optional: Reference Image</p>
                     <div 
                        onClick={() => refInputRef.current?.click()}
                        className="border border-dashed border-gray-300 rounded-lg p-2 text-center cursor-pointer hover:bg-gray-50 flex items-center justify-center gap-2"
                     >
                        {refImage ? <img src={refImage} className="h-10 w-10 rounded object-cover" /> : <span>🖼️ Add Style Ref</span>}
                        <input type="file" ref={refInputRef} onChange={(e) => handleImageUpload(e, true)} className="hidden" accept="image/*" />
                     </div>
                </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
                <h3 className="font-bold text-lg mb-4 text-queen-dark">2. Choose Transformation</h3>
                <div className="grid grid-cols-3 gap-2">
                    {MODULES.map((m) => (
                        <button
                            key={m.id}
                            onClick={() => setSelectedModule(m.id)}
                            className={`p-3 rounded-xl flex flex-col items-center gap-1 transition-all ${selectedModule === m.id ? 'bg-queen-pink text-white shadow-md' : 'bg-stone-50 text-stone-600 hover:bg-stone-100'}`}
                        >
                            <span className="text-xl">{m.icon}</span>
                            <span className="text-xs font-medium">{m.label}</span>
                        </button>
                    ))}
                </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100">
                <h3 className="font-bold text-lg mb-4 text-queen-dark">3. Customize</h3>
                <textarea
                    className="w-full border border-gray-200 rounded-xl p-3 text-sm focus:ring-2 focus:ring-queen-pink outline-none resize-none"
                    rows={3}
                    placeholder="Describe your desired look (e.g., 'Long blonde waves', 'Red matte nails')..."
                    value={promptInput}
                    onChange={(e) => setPromptInput(e.target.value)}
                />
                
                <div className="flex items-center justify-between mt-4">
                     <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                         <input type="checkbox" checked={isPro} onChange={(e) => setIsPro(e.target.checked)} className="rounded text-queen-pink focus:ring-queen-pink" />
                         High Quality Mode (Slower)
                     </label>
                </div>

                <button
                    onClick={handleGenerate}
                    disabled={!image || loading}
                    className={`w-full mt-6 py-4 rounded-full font-bold text-lg shadow-lg transition-all ${
                        !image || loading 
                        ? 'bg-gray-200 text-gray-400 cursor-not-allowed' 
                        : 'bg-gradient-to-r from-queen-pink to-queen-dark text-white hover:shadow-xl hover:-translate-y-1'
                    }`}
                >
                    {loading ? (
                        <div className="flex items-center justify-center gap-2">
                            <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                            {t.loading}
                        </div>
                    ) : (
                        t.generate
                    )}
                </button>
                {error && <p className="text-red-500 text-xs mt-2 text-center">{error}</p>}
            </div>
          </div>

          {/* Results Area */}
          <div className="lg:col-span-8 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 min-h-[500px] flex flex-col items-center justify-center relative overflow-hidden">
                {resultImage ? (
                    <div className="w-full h-full flex flex-col items-center animate-fade-in">
                        <div className="relative w-full max-w-2xl aspect-[4/5] md:aspect-video bg-gray-900 rounded-xl overflow-hidden shadow-2xl">
                             <img src={resultImage} alt="Result" className="w-full h-full object-contain" />
                             <div className="absolute top-4 left-4 bg-queen-pink text-white text-xs px-2 py-1 rounded shadow">AFTER</div>
                        </div>
                        <div className="mt-6 flex gap-4">
                            <a href={resultImage} download="queen-beauty-makeover.jpg" className="px-6 py-2 bg-stone-900 text-white rounded-full text-sm font-medium hover:bg-black transition-colors">
                                {t.download}
                            </a>
                            <button onClick={() => setResultImage(null)} className="px-6 py-2 border border-gray-300 text-gray-600 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors">
                                Try Another
                            </button>
                        </div>

                        {/* Service Match */}
                        <div className="mt-8 w-full max-w-2xl bg-pink-50 border border-pink-100 rounded-xl p-4">
                             <h4 className="text-queen-dark font-bold mb-3 flex items-center gap-2">
                                🛍️ {t.serviceMatch}
                             </h4>
                             <div className="flex gap-4 overflow-x-auto pb-2 scrollbar-hide">
                                 {SERVICES.slice(0, 3).map(s => (
                                     <div key={s.id} className="min-w-[160px] bg-white p-3 rounded-lg shadow-sm">
                                         <div className="h-20 bg-gray-200 rounded-md mb-2 overflow-hidden">
                                             <img src={s.image} className="w-full h-full object-cover" />
                                         </div>
                                         <p className="font-bold text-xs truncate">{lang === 'en' ? s.nameEn : s.nameAr}</p>
                                         <button className="mt-2 w-full bg-queen-gold text-white text-xs py-1 rounded">Book Now</button>
                                     </div>
                                 ))}
                             </div>
                        </div>
                    </div>
                ) : (
                    <div className="text-center text-gray-400">
                        <div className="text-6xl mb-4 grayscale opacity-30">✨</div>
                        <p>Your royal transformation awaits.</p>
                        <p className="text-sm">Select a photo and settings to begin.</p>
                    </div>
                )}
            </div>

            {/* Consultant Chat */}
            <div className="bg-white rounded-2xl shadow-sm border border-stone-100 overflow-hidden">
                <div className="bg-queen-gold/10 p-4 border-b border-queen-gold/20 flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-queen-gold text-white flex items-center justify-center font-bold text-sm">AI</div>
                    <h3 className="font-bold text-stone-800">{t.consultation}</h3>
                </div>
                <div className="h-64 p-4 overflow-y-auto space-y-3 bg-stone-50">
                    {chatHistory.map((msg, i) => (
                        <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${msg.role === 'user' ? 'bg-queen-pink text-white rounded-br-none' : 'bg-white text-gray-800 border border-gray-200 rounded-bl-none shadow-sm'}`}>
                                {msg.parts[0].text}
                            </div>
                        </div>
                    ))}
                    {chatLoading && <div className="text-xs text-gray-400 italic ml-4">Typing...</div>}
                </div>
                <div className="p-3 border-t border-gray-100 flex gap-2 bg-white">
                    <input 
                        type="text" 
                        className="flex-grow bg-gray-100 rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-queen-gold"
                        placeholder={t.chatPlaceholder}
                        value={chatMessage}
                        onChange={(e) => setChatMessage(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleChat()}
                    />
                    <button onClick={handleChat} className="bg-queen-gold hover:bg-yellow-600 text-white p-2 rounded-full transition-colors">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>
                    </button>
                </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AIStudio;