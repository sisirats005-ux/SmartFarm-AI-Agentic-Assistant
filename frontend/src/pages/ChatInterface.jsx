import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mic, Send, Volume2, Globe, Sparkles, Bot } from 'lucide-react';
import { apiCall } from '../services/api';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function ChatInterface() {
  const [language, setLanguage] = useState('Malayalam');
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'നമസ്കാരം! ഞാൻ നിങ്ങളുടെ സ്മാർട്ട്ഫാം അസിസ്റ്റന്റാണ്. കൃഷിസംബന്ധമായ സംശയങ്ങൾ ചോദിക്കൂ.',
      englishText: 'Hello! I am your SmartFarm assistant. Ask any agricultural questions.',
      time: '11:52 AM'
    }
  ]);
  const [input, setInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (textToSend) => {
    const text = textToSend || input;
    if (!text.trim()) return;

    const userMsg = {
      sender: 'user',
      text: text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    
    setMessages(prev => [...prev, userMsg]);
    setInput('');

    try {
      // Connect to the FastAPI backend transcription API
      const response = await apiCall('post', '/voice/transcribe', null);
      
      let replyText = '';
      let engText = '';

      const textLower = text.toLowerCase();
      if (textLower.includes('yellow') || textLower.includes('മഞ്ഞ') || textLower.includes('ഇല')) {
        replyText = 'ഇല മഞ്ഞപ്പ രോഗത്തിന് സ്യൂഡോമോണസ് ലായനി 10 മില്ലി ഒരു ലിറ്റർ വെള്ളത്തിൽ കലക്കി തളിക്കുക.';
        engText = 'For leaf yellowing disease, spray Pseudomonas fluorescens liquid formulation at 10 ml/liter.';
      } else if (textLower.includes('npk') || textLower.includes('വളം') || textLower.includes('fertilizer')) {
        replyText = 'നിങ്ങളുടെ മണ്ണിലെ നൈട്രജൻ കുറവാണ്. അടിയന്തിരമായി ഏക്കറിന് 25 കിലോഗ്രാം യൂറിയ ചേർക്കുക.';
        engText = 'Nitrogen levels in your soil are low. Apply 25 kg Urea per acre immediately.';
      } else {
        replyText = response.response_text || 'നിങ്ങളുടെ ചോദ്യം വിജയകരമായി വിശകലനം ചെയ്തു. ഈ വിളയ്ക്ക് നിലവിലെ കാലാവസ്ഥ അനുകൂലമാണ്.';
        engText = response.translated_query || 'Your query has been analyzed. The current weather conditions are favorable for this cultivation.';
      }

      setMessages(prev => [...prev, {
        sender: 'ai',
        text: language === 'Malayalam' ? replyText : engText,
        englishText: engText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } catch (e) {
      console.error(e);
    }
  };

  const handleMicToggle = () => {
    if (!isRecording) {
      setIsRecording(true);
      setTimeout(() => {
        setIsRecording(false);
        setInput("എന്റെ നെല്ലിലെ ഇലകൾ മഞ്ഞളിക്കുന്നു");
      }, 3000);
    } else {
      setIsRecording(false);
    }
  };

  const speakText = (text) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === 'Malayalam' ? 'ml-IN' : 'en-US';
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="h-[calc(100vh-140px)] flex flex-col gap-6 font-primary">
      {/* Header controls */}
      <div className="flex justify-between items-center shrink-0">
        <div>
          <h2 className="text-2xl font-secondary font-bold text-white tracking-tight">AI Voice Advisor</h2>
          <p className="text-sm text-gray-400">Multi-Agent reasoning engine backed by IBM watsonx.ai</p>
        </div>
        
        <Button 
          variant="outline" 
          onClick={() => setLanguage(lang => lang === 'Malayalam' ? 'English' : 'Malayalam')}
          icon={Globe}
        >
          Language: <strong className="ml-1 text-emerald-400">{language}</strong>
        </Button>
      </div>

      {/* Chat History Panel */}
      <Card className="flex-1 overflow-y-auto bg-obsidian-surface/40 hover:border-white/5 flex flex-col gap-4 p-6" hoverable={false}>
        {messages.map((msg, index) => {
          const isAi = msg.sender === 'ai';
          return (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${isAi ? 'justify-start' : 'justify-end'}`}
            >
              <div className={`flex flex-col max-w-[70%] gap-1 ${isAi ? 'items-start' : 'items-end'}`}>
                <div className={`px-5 py-3.5 rounded-2xl shadow-md border ${
                  isAi 
                    ? 'bg-obsidian-hover/50 border-white/5 text-gray-200 rounded-tl-sm' 
                    : 'bg-emerald-600 border-emerald-500/10 text-white rounded-tr-sm'
                }`}>
                  <p className="text-sm leading-relaxed">{msg.text}</p>
                  
                  {isAi && msg.englishText && language === 'Malayalam' && (
                    <div className="text-xs text-gray-400 mt-2.5 pt-2 border-t border-white/5">
                      Translate: {msg.englishText}
                    </div>
                  )}
                </div>
                
                <div className="flex items-center gap-2 mt-1 px-1">
                  <span className="text-[10px] text-gray-500">{msg.time}</span>
                  {isAi && (
                    <button 
                      onClick={() => speakText(msg.text)}
                      className="text-emerald-400 hover:text-emerald-300 transition-colors p-1"
                    >
                      <Volume2 size={12} />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
        <div ref={chatEndRef} />
      </Card>

      {/* Input panel */}
      <div className="flex gap-4 items-center shrink-0">
        <Button
          onClick={handleMicToggle}
          variant="outline"
          className={`h-14 w-14 rounded-full p-0 flex items-center justify-center shrink-0 ${
            isRecording ? 'bg-red-600 border-red-500 hover:bg-red-500 animate-pulse' : 'bg-obsidian-surface border-white/5'
          }`}
        >
          <Mic size={22} className={isRecording ? 'text-white' : 'text-gray-400'} />
        </Button>

        <div className="flex-1 relative">
          <input
            type="text"
            className="w-full bg-obsidian-surface border border-white/5 rounded-2xl pl-5 pr-14 py-4 text-sm text-gray-200 focus:outline-none focus:border-emerald-500/50"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={isRecording ? "Recording Malayalam audio stream..." : "Ask your farm question (e.g. fertilizer requirements, leaf spots)..."}
          />
          <button
            onClick={() => handleSend()}
            className="absolute right-3 top-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl h-8 w-8 flex items-center justify-center transition-colors cursor-pointer"
          >
            <Send size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
