import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Mic, Send, X, Bot, Sparkles, Volume2, Image } from 'lucide-react';
import { apiCall } from '../services/api';

export default function Copilot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'ai',
      text: 'Hello! I am your SmartFarm Copilot. How can I help you today?',
      time: 'Just now'
    }
  ]);
  const [input, setInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [isOpen, messages]);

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

    // Call backend API or simulate response
    try {
      const data = await apiCall('post', '/voice/transcribe', null); // Calls backend mock/real transcription
      
      let replyText = "I have analyzed your request. I recommend reviewing your weekly soil moisture logs and checking mandi market trends before planning your harvest.";
      if (text.toLowerCase().includes('yellow') || text.toLowerCase().includes('pest')) {
        replyText = "Fungal infection risk identified. Please capture a leaf photo and submit it to the Pest Diagnostic tab.";
      } else if (text.toLowerCase().includes('water') || text.toLowerCase().includes('irrigation')) {
        replyText = "Monsoon rain has saturated your soil (78% moisture). Hold pump operation to prevent overflow.";
      }

      setMessages(prev => [...prev, {
        sender: 'ai',
        text: replyText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }]);
    } catch (e) {
      console.error(e);
    }
  };

  const handleVoice = () => {
    setIsRecording(true);
    setTimeout(() => {
      setIsRecording(false);
      setInput("Check disease threat level for Paddy");
    }, 2500);
  };

  const speakText = (text) => {
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'en-US';
    window.speechSynthesis.speak(utter);
  };

  const prompts = [
    "Should I irrigate today?",
    "Check Paddy leaf spots",
    "Current Alathur price"
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3 font-primary">
      {/* Copilot Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 20 }}
            className="w-[360px] h-[500px] rounded-2xl border border-white/10 glass-card bg-obsidian-surface/95 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-white/5 bg-white/2 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-emerald-500/10 text-emerald-400">
                  <Bot size={18} />
                </div>
                <div>
                  <h4 className="text-sm font-secondary font-bold text-white flex items-center gap-1">
                    SmartFarm Copilot <Sparkles size={12} className="text-emerald-400" />
                  </h4>
                  <span className="text-[10px] text-gray-500 font-semibold tracking-wider uppercase">Granite AI Agent</span>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white transition-colors p-1 hover:bg-white/5 rounded-lg"
              >
                <X size={16} />
              </button>
            </div>

            {/* Chat History */}
            <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-3.5">
              {messages.map((m, i) => {
                const isAi = m.sender === 'ai';
                return (
                  <div key={i} className={`flex ${isAi ? 'justify-start' : 'justify-end'}`}>
                    <div className="flex flex-col max-w-[80%] gap-1">
                      <div className={`px-4 py-2.5 rounded-2xl text-xs font-medium leading-relaxed ${
                        isAi 
                          ? 'bg-white/5 border border-white/5 text-gray-200 rounded-tl-sm' 
                          : 'bg-emerald-600 text-white rounded-tr-sm'
                      }`}>
                        {m.text}
                      </div>
                      <div className="flex items-center gap-1.5 mt-0.5 justify-end">
                        <span className="text-[9px] text-gray-500">{m.time}</span>
                        {isAi && (
                          <button onClick={() => speakText(m.text)} className="text-emerald-400 hover:text-emerald-300">
                            <Volume2 size={10} />
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={chatEndRef} />
            </div>

            {/* Suggested prompts list */}
            {messages.length === 1 && (
              <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                {prompts.map((p, i) => (
                  <button
                    key={i}
                    onClick={() => handleSend(p)}
                    className="text-[10px] font-semibold text-gray-400 hover:text-white border border-white/5 hover:border-emerald-500/20 bg-white/2 rounded-full px-2.5 py-1 transition-all cursor-pointer"
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}

            {/* Footer Input */}
            <div className="p-3 border-t border-white/5 bg-white/2 flex gap-2 items-center">
              <button 
                onClick={handleVoice}
                className={`p-2.5 rounded-full text-white transition-all cursor-pointer ${
                  isRecording ? 'bg-red-600 animate-pulse' : 'bg-white/5 border border-white/5 hover:bg-white/10'
                }`}
              >
                <Mic size={14} />
              </button>
              
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder={isRecording ? "Listening..." : "Ask Copilot..."}
                  className="w-full bg-obsidian border border-white/5 rounded-full pl-3 pr-8 py-2 text-xs text-gray-200 focus:outline-none focus:border-emerald-500"
                />
                <button 
                  onClick={() => handleSend()}
                  className="absolute right-2 top-2 text-emerald-400 hover:text-emerald-300 cursor-pointer"
                >
                  <Send size={12} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Action Button */}
      <motion.button
        whileHover={{ scale: 1.05, y: -2 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-12 h-12 bg-emerald-600 text-white rounded-full flex items-center justify-center shadow-xl shadow-emerald-950/20 border border-emerald-500/20 cursor-pointer hover:bg-emerald-500 transition-colors duration-150"
      >
        {isOpen ? <X size={20} /> : <MessageSquare size={20} />}
      </motion.button>
    </div>
  );
}
