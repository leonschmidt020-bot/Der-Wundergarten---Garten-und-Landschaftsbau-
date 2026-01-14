import React, { useState, useRef, useEffect } from 'react';
import { chatWithFritzi } from '../services/geminiService';
import { ChatMessage } from '../types';
import { Send, Loader2, AlertCircle } from 'lucide-react';

interface Props {
    compact?: boolean;
}

export const FritziChat: React.FC<Props> = ({ compact = false }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      role: 'model',
      text: "Moin! 👋 Ich bin Fritzi. Ich kenne die Speisekarte in- und auswendig. Was möchtest du wissen?",
      timestamp: Date.now()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      text: input,
      timestamp: Date.now()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));

      const response = await chatWithFritzi(history, userMsg.text);
      let responseText = response.text || "Das habe ich nicht verstanden.";

      const grounding = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      if (grounding) {
         const links = grounding
            .filter((c: any) => c.maps)
            .map((c: any) => c.maps.title)
            .join(', ');
         if(links) responseText += `\n(Siehe: ${links})`;
      }

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        role: 'model',
        text: responseText,
        timestamp: Date.now()
      }]);
    } catch (error: any) {
      console.error("Fritzi Error:", error);
      let errorMsg = "Hoppla, ich habe gerade Verbindungsprobleme.";

      if (error.message && (error.message.includes("API Key") || error.message.includes("key"))) {
         errorMsg = "Ich brauche noch meinen API Key, um zu antworten. Bitte klicke auf den Schlüssel-Button unten links.";
      }

      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'model',
        text: errorMsg,
        timestamp: Date.now()
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className={`flex flex-col h-full bg-white ${compact ? '' : 'rounded-[2rem] border border-gray-100 shadow-sm'}`}>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50" ref={scrollRef}>
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[85%] px-5 py-3 shadow-sm ${
                msg.role === 'user'
                  ? 'bg-gold-500 text-white rounded-[1.5rem] rounded-tr-sm'
                  : 'bg-white text-dark-900 border border-gray-100 rounded-[1.5rem] rounded-tl-sm'
              }`}
            >
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-start">
             <div className="bg-white px-4 py-3 rounded-[1.5rem] rounded-tl-sm border border-gray-100">
                <div className="flex gap-1">
                    <span className="w-2 h-2 bg-gold-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-gold-400 rounded-full animate-bounce delay-100"></span>
                    <span className="w-2 h-2 bg-gold-400 rounded-full animate-bounce delay-200"></span>
                </div>
             </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="p-3 bg-white border-t border-gray-50">
        <div className="flex items-center gap-2 bg-gray-100 rounded-full px-2 py-2 border border-transparent focus-within:border-gold-300 transition-colors">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Frag Fritzi..."
            className="flex-1 bg-transparent px-4 text-sm focus:outline-none text-dark-900 placeholder-gray-400"
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !input}
            className="w-10 h-10 bg-dark-900 text-white rounded-full flex items-center justify-center hover:bg-gold-500 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};