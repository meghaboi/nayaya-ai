import React, { useState, useRef } from 'react';
import { Case, ChatMessage } from '../types';
import { analyzeDocuments } from '../services/geminiService';
import Button from './Button';
import { Send, Upload, FileText, Search, Loader2 } from 'lucide-react';

interface AIRagProps {
  currentCase: Case;
}

const AIRag: React.FC<AIRagProps> = ({ currentCase }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [documents, setDocuments] = useState<{name: string, content: string}[]>([]);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files) return;

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const reader = new FileReader();
      
      reader.onload = (event) => {
        const text = event.target?.result as string;
        setDocuments(prev => [...prev, { name: file.name, content: text }]);
      };
      
      reader.readAsText(file);
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: ChatMessage = { id: Date.now().toString(), role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    // Collect all document content
    const docsContent = documents.map(d => `Document: ${d.name}\nContent: ${d.content}`);
    
    // Add case description as a base document if no files uploaded, or in addition
    const contextDocs = [
        `Case Title: ${currentCase.title}\nDescription: ${currentCase.description}\nNotes: ${currentCase.notes}`, 
        ...docsContent
    ];

    const responseText = await analyzeDocuments(userMsg.text, contextDocs);
    
    const aiMsg: ChatMessage = { id: (Date.now()+1).toString(), role: 'model', text: responseText, timestamp: Date.now() };
    setMessages(prev => [...prev, aiMsg]);
    setLoading(false);
  };

  return (
    <div className="flex h-[calc(100vh-200px)] gap-6">
        {/* Document Sidebar */}
        <div className="w-1/4 bg-stone-50 border border-stone-200 rounded-sm p-4 flex flex-col">
            <h3 className="font-serif font-semibold mb-4 text-stone-700 flex items-center gap-2">
                <Search size={16} /> Case Context
            </h3>
            
            <div className="flex-1 overflow-y-auto space-y-2 mb-4">
                {documents.length === 0 ? (
                    <p className="text-xs text-stone-400 italic text-center mt-10">
                        Upload documents (txt/md) to enable deep analysis.
                    </p>
                ) : (
                    documents.map((doc, idx) => (
                        <div key={idx} className="flex items-center gap-2 p-2 bg-white border border-stone-200 rounded-sm text-sm">
                            <FileText size={14} className="text-stone-400" />
                            <span className="truncate flex-1 font-medium text-stone-600">{doc.name}</span>
                        </div>
                    ))
                )}
            </div>

            <input 
                type="file" 
                multiple 
                accept=".txt,.md,.json" 
                className="hidden" 
                ref={fileInputRef} 
                onChange={handleFileUpload}
            />
            <Button variant="secondary" onClick={() => fileInputRef.current?.click()} className="w-full text-xs">
                <Upload size={14} className="mr-2" /> Upload Evidence
            </Button>
        </div>

        {/* Chat Area */}
        <div className="flex-1 bg-white border border-stone-200 rounded-sm shadow-paper flex flex-col">
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {messages.length === 0 && (
                    <div className="h-full flex flex-col items-center justify-center opacity-40">
                        <div className="w-16 h-16 bg-stone-100 rounded-full flex items-center justify-center mb-4">
                            <Search size={32} className="text-stone-400" />
                        </div>
                        <p className="text-sm font-serif">Ask questions about the case or uploaded documents.</p>
                    </div>
                )}
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[80%] p-4 rounded-sm text-sm leading-relaxed ${
                            msg.role === 'user' 
                                ? 'bg-ink text-white' 
                                : 'bg-stone-50 border border-stone-100 text-stone-800 font-serif'
                        }`}>
                            <p className="whitespace-pre-wrap">{msg.text}</p>
                        </div>
                    </div>
                ))}
                {loading && (
                     <div className="flex justify-start">
                        <div className="bg-stone-50 border border-stone-100 p-4 rounded-sm flex items-center gap-2">
                             <Loader2 className="animate-spin text-stone-400" size={16} />
                             <span className="text-xs text-stone-500">Analyzing documents...</span>
                        </div>
                    </div>
                )}
            </div>

            <div className="p-4 border-t border-stone-100 bg-stone-50">
                <div className="flex gap-2">
                    <input 
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                        placeholder="Ask a question about the facts, contradictions, or legal points..."
                        className="flex-1 bg-white border border-stone-300 rounded-sm px-4 py-2 text-sm outline-none focus:border-ink transition-colors"
                    />
                    <Button onClick={handleSend} disabled={loading || !input.trim()}>
                        <Send size={16} />
                    </Button>
                </div>
            </div>
        </div>
    </div>
  );
};

export default AIRag;
