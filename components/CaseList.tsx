import React from 'react';
import { Case, CaseStatus } from '../types';
import { ChevronRight, Clock, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface CaseListProps {
  cases: Case[];
}

const CaseList: React.FC<CaseListProps> = ({ cases }) => {
  const navigate = useNavigate();

  const getStatusColor = (status: CaseStatus) => {
    switch(status) {
      case CaseStatus.ACTIVE: return 'text-green-700 bg-green-50 border-green-100';
      case CaseStatus.PENDING: return 'text-amber-700 bg-amber-50 border-amber-100';
      case CaseStatus.CLOSED: return 'text-stone-500 bg-stone-100 border-stone-200';
      default: return 'text-stone-500';
    }
  };

  return (
    <div className="overflow-hidden bg-white border border-stone-200 rounded-sm shadow-paper">
      <table className="min-w-full divide-y divide-stone-100">
        <thead className="bg-stone-50">
          <tr>
            <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-stone-500 uppercase tracking-wider font-sans">Case Details</th>
            <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-stone-500 uppercase tracking-wider font-sans">Client</th>
            <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-stone-500 uppercase tracking-wider font-sans">Next Hearing</th>
            <th scope="col" className="px-6 py-4 text-left text-xs font-semibold text-stone-500 uppercase tracking-wider font-sans">Status</th>
            <th scope="col" className="relative px-6 py-4"><span className="sr-only">View</span></th>
          </tr>
        </thead>
        <tbody className="divide-y divide-stone-100 bg-white">
          {cases.map((c) => (
            <tr 
              key={c.id} 
              onClick={() => navigate(`/cases/${c.id}`)}
              className="hover:bg-stone-50 transition-colors cursor-pointer group"
            >
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex flex-col">
                  <span className="text-sm font-medium text-ink font-serif text-lg">{c.title}</span>
                  <span className="text-xs text-stone-500 font-mono mt-1">{c.caseNumber}</span>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center text-sm text-stone-600">
                  <User size={14} className="mr-2 opacity-50" />
                  {c.client.name}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                 <div className="flex items-center text-sm text-stone-600">
                  <Clock size={14} className="mr-2 opacity-50" />
                  {c.nextHearing || 'Not Scheduled'}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`px-3 py-1 inline-flex text-xs leading-5 font-medium rounded-full border ${getStatusColor(c.status)}`}>
                  {c.status}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <ChevronRight size={18} className="text-stone-300 group-hover:text-ink transition-colors" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CaseList;
