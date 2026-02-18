import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MOCK_CASES } from '../constants';
import { Case } from '../types';
import Button from './Button';
import AIDrafter from './AIDrafter';
import AIRag from './AIRag';
import { ArrowLeft, FileText, Activity, ShieldAlert, FolderOpen } from 'lucide-react';

const CaseDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'overview' | 'draft' | 'analyze'>('overview');
  const [caseData, setCaseData] = useState<Case | null>(null);

  useEffect(() => {
    const found = MOCK_CASES.find(c => c.id === id);
    if (found) setCaseData(found);
  }, [id]);

  if (!caseData) return <div className="p-8 font-serif text-lg text-stone-400">Loading case details...</div>;

  return (
    <div className="flex flex-col h-[calc(100vh-100px)]">
      {/* Header */}
      <div className="mb-6 flex-none">
        <button onClick={() => navigate('/cases')} className="text-stone-500 hover:text-ink flex items-center gap-1 text-sm mb-4 transition-colors">
            <ArrowLeft size={14} /> Back to Registry
        </button>
        <div className="flex justify-between items-start">
            <div>
                <span className="px-2 py-0.5 border border-stone-300 rounded-sm text-xs text-stone-500 uppercase tracking-wide bg-stone-50">{caseData.type}</span>
                <h1 className="font-serif text-3xl mt-2 text-ink">{caseData.title}</h1>
                <p className="font-mono text-sm text-stone-500 mt-1">Ref: {caseData.caseNumber} • {caseData.court}</p>
            </div>
            <div className="flex gap-2">
                <Button variant={activeTab === 'analyze' ? 'primary' : 'secondary'} onClick={() => setActiveTab('analyze')}>Research & Analyze</Button>
                <Button variant={activeTab === 'draft' ? 'primary' : 'secondary'} onClick={() => setActiveTab('draft')}>Draft Document</Button>
            </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-stone-200 mb-6 flex-none">
        {[
            { id: 'overview', label: 'Overview', icon: FolderOpen },
            { id: 'draft', label: 'AI Drafter', icon: FileText },
            { id: 'analyze', label: 'Evidence Analysis', icon: Activity },
        ].map(tab => (
            <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === tab.id 
                    ? 'border-ink text-ink' 
                    : 'border-transparent text-stone-400 hover:text-stone-600'
                }`}
            >
                <tab.icon size={16} />
                {tab.label}
            </button>
        ))}
      </div>

      {/* Content */}
      <div className="flex-1 overflow-auto pr-2 pb-4">
        {activeTab === 'overview' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white border border-stone-200 p-6 rounded-sm shadow-paper">
                        <h3 className="font-serif text-lg mb-4 text-stone-800">Case Description</h3>
                        <p className="text-stone-600 leading-relaxed text-sm">{caseData.description}</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-white border border-stone-200 p-6 rounded-sm shadow-paper">
                            <h4 className="text-xs font-bold text-stone-400 uppercase mb-3">Client Details</h4>
                            <p className="font-medium text-ink">{caseData.client.name}</p>
                            <p className="text-stone-500 text-sm mt-1">{caseData.client.contact}</p>
                            <p className="text-stone-500 text-sm">{caseData.client.email}</p>
                        </div>
                        <div className="bg-white border border-stone-200 p-6 rounded-sm shadow-paper">
                             <h4 className="text-xs font-bold text-stone-400 uppercase mb-3">Opposing Party</h4>
                             <p className="font-medium text-ink">{caseData.opposingParty}</p>
                             <div className="mt-2 inline-block px-2 py-1 bg-red-50 text-red-800 text-xs rounded-sm border border-red-100">
                                Contest
                             </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-6">
                    <div className="bg-[#fcfaf5] border border-stone-200 p-6 rounded-sm">
                        <h3 className="font-serif text-lg mb-4 text-ink flex items-center gap-2">
                            <ShieldAlert size={18} /> Important Notes
                        </h3>
                        <p className="text-sm font-serif italic text-stone-700 leading-relaxed">
                            "{caseData.notes}"
                        </p>
                    </div>
                    
                    <div className="border-l-2 border-stone-200 pl-4 py-2 space-y-4">
                        <h4 className="text-xs font-bold text-stone-400 uppercase">Timeline</h4>
                        {[
                            { date: '2024-01-15', event: 'Case Filed' },
                            { date: '2024-02-10', event: 'First Hearing - Adjourned' },
                            { date: '2024-03-05', event: 'Notice Served' },
                        ].map((t, i) => (
                            <div key={i} className="relative">
                                <div className="absolute -left-[21px] top-1.5 w-2.5 h-2.5 rounded-full bg-stone-300 border-2 border-white"></div>
                                <p className="text-xs text-stone-500">{t.date}</p>
                                <p className="text-sm text-stone-800">{t.event}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        )}

        {activeTab === 'draft' && <AIDrafter currentCase={caseData} />}
        {activeTab === 'analyze' && <AIRag currentCase={caseData} />}
      </div>
    </div>
  );
};

export default CaseDetail;