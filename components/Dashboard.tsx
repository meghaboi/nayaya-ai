import React, { useEffect, useState } from 'react';
import { MOCK_CASES } from '../constants';
import CaseList from './CaseList';
import Card from './Card';
import { Briefcase, Calendar, CheckCircle, AlertCircle } from 'lucide-react';
import { suggestNextSteps } from '../services/geminiService';

const Dashboard: React.FC = () => {
    // Simulated "AI Insight" for the dashboard
    const [insight, setInsight] = useState<string>('Analyzing case load...');

    useEffect(() => {
        // Quick AI call to summarize a random active case
        const activeCase = MOCK_CASES[0];
        suggestNextSteps(activeCase.description).then(res => {
            if (res) setInsight(res);
            else setInsight("Review pending dates for upcoming hearings.");
        });
    }, []);

  const stats = [
    { label: 'Active Cases', value: MOCK_CASES.filter(c => c.status === 'Active').length, icon: Briefcase, color: 'text-ink' },
    { label: 'Upcoming Hearings', value: 2, icon: Calendar, color: 'text-stone-600' },
    { label: 'Pending Tasks', value: 12, icon: AlertCircle, color: 'text-amber-700' },
    { label: 'Closed This Month', value: 4, icon: CheckCircle, color: 'text-green-700' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="font-serif text-3xl font-medium text-ink">Dashboard</h2>
          <p className="text-stone-500 mt-1 font-sans text-sm">Welcome back, Adv. Deshmukh.</p>
        </div>
        <div className="text-right">
            <p className="text-xs font-mono text-stone-400">{new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <Card key={idx} className="flex items-center justify-between">
            <div>
              <p className="text-xs font-medium text-stone-500 uppercase tracking-wider">{stat.label}</p>
              <p className="text-3xl font-serif font-medium mt-2 text-ink">{stat.value}</p>
            </div>
            <stat.icon className={`${stat.color} opacity-80`} size={24} strokeWidth={1.5} />
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
                 <h3 className="font-serif text-xl text-ink">Recent Cases</h3>
            </div>
            <CaseList cases={MOCK_CASES} />
        </div>

        <div className="space-y-6">
            <h3 className="font-serif text-xl text-ink">AI Strategy Note</h3>
            <Card className="bg-[#fcfaf5] border-stone-200">
                <div className="flex items-start gap-3">
                    <div className="p-2 bg-white rounded-full border border-stone-200 shadow-sm">
                        <svg className="w-5 h-5 text-ink" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/><path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </div>
                    <div>
                        <p className="text-xs font-bold text-stone-500 mb-1 uppercase">Suggestion for: {MOCK_CASES[0].caseNumber}</p>
                        <p className="text-sm font-serif leading-relaxed text-stone-800 italic">
                            "{insight}"
                        </p>
                    </div>
                </div>
            </Card>

            <Card className="h-64 flex flex-col">
                 <h4 className="font-sans text-xs font-bold text-stone-400 uppercase mb-4">Hearing Schedule</h4>
                 {/* Simple visual calendar mock */}
                 <div className="space-y-4 flex-1 overflow-y-auto">
                    {[
                        { date: '12', month: 'JUN', title: 'Sharma v. State', type: 'Final Hearing' },
                        { date: '15', month: 'JUN', title: 'TechCorp v. Innovate', type: 'Case Mgmt' },
                        { date: '28', month: 'JUN', title: 'State v. Mehta', type: 'Bail Hearing' },
                    ].map((evt, i) => (
                        <div key={i} className="flex gap-4 items-center">
                            <div className="flex flex-col items-center min-w-[3rem] bg-stone-50 border border-stone-200 rounded-sm p-1">
                                <span className="text-xs text-stone-500 font-bold">{evt.month}</span>
                                <span className="text-lg font-serif font-medium">{evt.date}</span>
                            </div>
                            <div>
                                <p className="text-sm font-medium text-ink">{evt.title}</p>
                                <p className="text-xs text-stone-500">{evt.type}</p>
                            </div>
                        </div>
                    ))}
                 </div>
            </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
