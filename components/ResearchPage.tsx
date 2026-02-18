import React, { useState } from 'react';
import { performLegalResearch } from '../services/geminiService';
import Button from './Button';
import ReactMarkdown from 'react-markdown';
import { Search, Sparkles, BookOpen, Send, Loader2 } from 'lucide-react';

interface ResearchMessage {
  id: string;
  role: 'user' | 'model';
  content: string;
}

const ResearchPage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [history, setHistory] = useState<ResearchMessage[]>([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!query.trim()) return;
    
    const userMsg: ResearchMessage = { id: Date.now().toString(), role: 'user', content: query };
    setHistory(prev => [...prev, userMsg]);
    setQuery('');
    setLoading(true);

    try {
      const result = await performLegalResearch(userMsg.content);
      const aiMsg: ResearchMessage = { id: (Date.now() + 1).toString(), role: 'model', content: result };
      setHistory(prev => [...prev, aiMsg]);
    } catch (e) {
      // Error handling
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col gap-6 animate-in fade-in duration-300">
      <div>
         <h2 className="font-serif text-3xl font-medium text-ink flex items-center gap-3">
            Legal Research <span className="text-sm font-sans font-normal text-stone-500 bg-stone-100 px-2 py-1 rounded-full border border-stone-200">AI Powered</span>
         </h2>
         <p className="text-stone-500 mt-1 text-sm">Query Indian case law, Acts, and legal precedents.</p>
      </div>

      <div className="flex-1 flex flex-col bg-white border border-stone-200 rounded-sm shadow-paper overflow-hidden">
        {/* Chat History */}
        <div className="flex-1 overflow-y-auto p-8 space-y-8">
            {history.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-stone-400 opacity-60">
                    <BookOpen size={48} strokeWidth={1} />
                    <p className="mt-4 font-serif text-lg text-stone-600">Start your research</p>
                    <p className="text-sm text-stone-400">Try asking about "Section 138 NI Act precedents" or "Latest SC judgment on bail"</p>
                </div>
            )}
            
            {history.map((msg) => (
                <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[85%] ${msg.role === 'user' ? 'bg-ink text-white p-4 rounded-sm' : 'w-full'}`}>
                        {msg.role === 'model' ? (
                            <div className="flex gap-4">
                                <div className="w-8 h-8 flex-shrink-0 bg-[#fcfaf5] border border-stone-200 rounded-full flex items-center justify-center text-stone-600">
                                    <Sparkles size={16} />
                                </div>
                                <div className="prose prose-stone prose-sm max-w-none font-serif leading-relaxed">
                                    <ReactMarkdown>{msg.content}</ReactMarkdown>
                                </div>
                            </div>
                        ) : (
                            <p className="text-sm">{msg.content}</p>
                        )}
                    </div>
                </div>
            ))}
            
            {loading && (
                <div className="flex items-center gap-3 text-stone-500 pl-12">
                    <Loader2 className="animate-spin" size={16} />
                    <span className="text-xs animate-pulse">Searching legal databases and compiling precedents...</span>
                </div>
            )}
        </div>

        {/* Input Area */}
        <div className="p-6 bg-stone-50 border-t border-stone-100">
            <div className="flex gap-3 bg-white p-2 rounded-sm border border-stone-300 shadow-sm focus-within:border-ink focus-within:ring-1 focus-within:ring-ink transition-all">
                <input 
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                    placeholder="Ask a legal question..."
                    className="flex-1 px-3 py-2 outline-none text-ink placeholder:text-stone-400"
                />
                <Button onClick={handleSearch} disabled={loading || !query.trim()} className="h-auto py-1 px-4">
                    <Send size={16} />
                </Button>
            </div>
            <p className="text-[10px] text-stone-400 mt-2 text-center">
                AI can make mistakes. Please verify important citations with official gazettes or case reporters.
            </p>
        </div>
      </div>
    </div>
  );
};

export default ResearchPage;