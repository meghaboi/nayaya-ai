import React, { useState } from 'react';
import { MOCK_CASES } from '../constants';
import CaseList from './CaseList';
import Button from './Button';
import NewCaseModal from './NewCaseModal';
import { Plus, Search, Filter } from 'lucide-react';
import { Case, CaseStatus } from '../types';

const CasesPage: React.FC = () => {
  const [cases, setCases] = useState<Case[]>(MOCK_CASES);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const handleCreateCase = (data: any) => {
    const newCase: Case = {
      id: Math.random().toString(36).substr(2, 9),
      caseNumber: data.caseNumber,
      title: data.title,
      client: { id: 'new', name: data.clientName, contact: '', email: '' },
      type: data.type,
      court: data.court,
      filingDate: new Date().toISOString().split('T')[0],
      status: CaseStatus.ACTIVE,
      opposingParty: 'To be added',
      description: data.description,
      documents: [],
      notes: ''
    };
    setCases([newCase, ...cases]);
  };

  const filteredCases = cases.filter(c => 
    c.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    c.caseNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.client.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 h-full flex flex-col animate-in fade-in duration-300">
      <div className="flex justify-between items-center">
        <div>
           <h2 className="font-serif text-3xl font-medium text-ink">Case Registry</h2>
           <p className="text-stone-500 mt-1 text-sm">Manage active litigations and archives.</p>
        </div>
        <Button onClick={() => setIsModalOpen(true)} icon={<Plus size={18} />}>
          New Case
        </Button>
      </div>

      {/* Toolbar */}
      <div className="flex gap-4 items-center bg-white p-2 rounded-sm border border-stone-200 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 text-stone-400" size={16} />
          <input 
            type="text" 
            placeholder="Search cases by title, number, or client..." 
            className="w-full pl-10 pr-4 py-2 text-sm outline-none text-ink placeholder:text-stone-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="w-px h-6 bg-stone-200"></div>
        <button className="flex items-center gap-2 px-3 py-2 text-sm text-stone-600 hover:text-ink font-medium">
          <Filter size={16} /> Filter
        </button>
      </div>

      <div className="flex-1 overflow-auto">
        <CaseList cases={filteredCases} />
        {filteredCases.length === 0 && (
          <div className="text-center py-20 text-stone-400">
            <p>No cases found matching your search.</p>
          </div>
        )}
      </div>

      <NewCaseModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSubmit={handleCreateCase} 
      />
    </div>
  );
};

export default CasesPage;