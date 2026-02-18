import React, { useState } from 'react';
import { CaseType } from '../types';
import Button from './Button';
import { X } from 'lucide-react';

interface NewCaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (caseData: any) => void;
}

const NewCaseModal: React.FC<NewCaseModalProps> = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: '',
    caseNumber: '',
    type: CaseType.CIVIL,
    clientName: '',
    court: '',
    description: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
    onClose();
    // Reset form
    setFormData({
        title: '',
        caseNumber: '',
        type: CaseType.CIVIL,
        clientName: '',
        court: '',
        description: ''
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/20 backdrop-blur-sm">
      <div className="bg-white w-full max-w-lg rounded-sm shadow-float border border-stone-200 animate-in fade-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-6 border-b border-stone-100 bg-stone-50 rounded-t-sm">
          <h2 className="font-serif text-xl font-medium text-ink">Initialize New Case</h2>
          <button onClick={onClose} className="text-stone-400 hover:text-ink">
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Case Title</label>
              <input 
                required
                type="text" 
                placeholder="e.g. Sharma v. State"
                className="w-full border border-stone-300 rounded-sm px-3 py-2 text-sm focus:border-ink outline-none"
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Case Number</label>
              <input 
                required
                type="text" 
                placeholder="e.g. WP(C) 123/2024"
                className="w-full border border-stone-300 rounded-sm px-3 py-2 text-sm focus:border-ink outline-none"
                value={formData.caseNumber}
                onChange={e => setFormData({...formData, caseNumber: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
              <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Case Type</label>
              <select 
                className="w-full border border-stone-300 rounded-sm px-3 py-2 text-sm focus:border-ink outline-none bg-white"
                value={formData.type}
                onChange={e => setFormData({...formData, type: e.target.value as CaseType})}
              >
                {Object.values(CaseType).map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Court</label>
              <input 
                required
                type="text" 
                placeholder="Court Name"
                className="w-full border border-stone-300 rounded-sm px-3 py-2 text-sm focus:border-ink outline-none"
                value={formData.court}
                onChange={e => setFormData({...formData, court: e.target.value})}
              />
            </div>
          </div>

          <div>
             <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Client Name</label>
              <input 
                required
                type="text" 
                placeholder="Full Name"
                className="w-full border border-stone-300 rounded-sm px-3 py-2 text-sm focus:border-ink outline-none"
                value={formData.clientName}
                onChange={e => setFormData({...formData, clientName: e.target.value})}
              />
          </div>

          <div>
            <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Brief Description</label>
            <textarea 
              rows={3}
              className="w-full border border-stone-300 rounded-sm px-3 py-2 text-sm focus:border-ink outline-none resize-none"
              placeholder="Key facts and legal questions..."
              value={formData.description}
              onChange={e => setFormData({...formData, description: e.target.value})}
            />
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <Button type="button" variant="secondary" onClick={onClose}>Cancel</Button>
            <Button type="submit">Create Case</Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewCaseModal;