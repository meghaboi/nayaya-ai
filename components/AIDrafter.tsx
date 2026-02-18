import React, { useState } from 'react';
import { Case } from '../types';
import { DOCUMENT_TYPES } from '../constants';
import { generateLegalDraft } from '../services/geminiService';
import Button from './Button';
import { PenTool, Download, Copy, RefreshCw, FileText } from 'lucide-react';
import ReactMarkdown from 'react-markdown';

interface AIDrafterProps {
  currentCase: Case;
}

const AIDrafter: React.FC<AIDrafterProps> = ({ currentCase }) => {
  const [selectedType, setSelectedType] = useState(DOCUMENT_TYPES[0]);
  const [instructions, setInstructions] = useState('');
  const [generatedDraft, setGeneratedDraft] = useState('');
  const [loading, setLoading] = useState(false);

  const handleDraft = async () => {
    setLoading(true);
    try {
      const draft = await generateLegalDraft(selectedType, currentCase, instructions);
      setGeneratedDraft(draft);
    } catch (error) {
      alert("Failed to generate draft. Please check your API key.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedDraft);
    alert('Copied to clipboard');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full">
      {/* Configuration Panel */}
      <div className="space-y-6">
        <div className="bg-stone-50 p-6 rounded-sm border border-stone-200">
          <h3 className="font-serif text-lg font-semibold mb-4 flex items-center gap-2">
            <PenTool size={18} /> Document Parameters
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-stone-600 mb-1">Document Type</label>
              <select 
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value)}
                className="w-full bg-white border border-stone-300 rounded-sm px-3 py-2 text-sm focus:ring-1 focus:ring-ink focus:border-ink outline-none"
              >
                {DOCUMENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-stone-600 mb-1">Specific Instructions</label>
              <textarea 
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                rows={4}
                placeholder="E.g., Emphasize the medical condition of the applicant for bail..."
                className="w-full bg-white border border-stone-300 rounded-sm px-3 py-2 text-sm focus:ring-1 focus:ring-ink focus:border-ink outline-none resize-none"
              />
            </div>

            <Button onClick={handleDraft} disabled={loading} className="w-full">
              {loading ? <RefreshCw className="animate-spin" size={16} /> : 'Generate Draft'}
            </Button>
          </div>
        </div>
      </div>

      {/* Preview Panel */}
      <div className="flex flex-col h-full bg-white border border-stone-200 rounded-sm shadow-paper min-h-[500px]">
        <div className="flex items-center justify-between p-4 border-b border-stone-100 bg-stone-50">
          <span className="font-serif font-medium text-stone-600">Draft Preview</span>
          {generatedDraft && (
            <div className="flex gap-2">
              <button onClick={copyToClipboard} className="text-stone-500 hover:text-ink p-1">
                <Copy size={16} />
              </button>
              <button className="text-stone-500 hover:text-ink p-1">
                <Download size={16} />
              </button>
            </div>
          )}
        </div>
        
        <div className="flex-1 p-8 overflow-y-auto font-serif text-lg leading-relaxed text-stone-800">
          {loading ? (
            <div className="flex flex-col items-center justify-center h-full text-stone-400 gap-4">
              <div className="w-8 h-8 border-2 border-stone-200 border-t-stone-600 rounded-full animate-spin"></div>
              <p className="text-sm font-sans">Consulting legal precedents...</p>
            </div>
          ) : generatedDraft ? (
            <div className="prose prose-stone max-w-none">
                <ReactMarkdown>{generatedDraft}</ReactMarkdown>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-stone-300">
              <FileText size={48} strokeWidth={1} />
              <p className="mt-4 font-sans text-sm">Select type and generate to view draft</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AIDrafter;