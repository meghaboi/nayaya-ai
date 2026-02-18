import React from 'react';
import { MOCK_CASES } from '../constants';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';

const CalendarPage: React.FC = () => {
  const currentDate = new Date();
  const currentMonth = currentDate.toLocaleString('default', { month: 'long' });
  const currentYear = currentDate.getFullYear();

  // Helper to generate calendar grid (simple version)
  const daysInMonth = new Date(currentYear, currentDate.getMonth() + 1, 0).getDate();
  const firstDay = new Date(currentYear, currentDate.getMonth(), 1).getDay();
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const blanks = Array.from({ length: firstDay }, (_, i) => i);

  // Map hearings to dates (Simplified matching for demo purposes)
  const hearings = MOCK_CASES.filter(c => c.nextHearing).map(c => ({
    date: new Date(c.nextHearing!).getDate(),
    month: new Date(c.nextHearing!).getMonth(),
    case: c
  }));

  // For demo, force some hearings into the current view
  const demoHearings = [
    { day: 10, title: 'Sharma v. State', type: 'Final Hearing', time: '10:30 AM' },
    { day: 15, title: 'TechCorp v. Innovate', type: 'Evidence', time: '2:00 PM' },
    { day: 24, title: 'State v. Mehta', type: 'Bail Hearing', time: '11:00 AM' }
  ];

  return (
    <div className="h-full flex flex-col gap-6 animate-in fade-in duration-300">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="font-serif text-3xl font-medium text-ink">Legal Calendar</h2>
          <p className="text-stone-500 mt-1 text-sm">Track hearings, filings, and deadlines.</p>
        </div>
        <div className="flex items-center gap-4 bg-white px-4 py-2 rounded-sm border border-stone-200 shadow-sm">
          <button className="text-stone-400 hover:text-ink"><ChevronLeft size={20} /></button>
          <span className="font-serif text-lg font-medium w-32 text-center">{currentMonth} {currentYear}</span>
          <button className="text-stone-400 hover:text-ink"><ChevronRight size={20} /></button>
        </div>
      </div>

      <div className="flex-1 flex gap-8 overflow-hidden">
        {/* Main Calendar Grid */}
        <div className="flex-1 bg-white border border-stone-200 rounded-sm shadow-paper flex flex-col">
          <div className="grid grid-cols-7 border-b border-stone-100 bg-stone-50">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => (
              <div key={d} className="py-3 text-center text-xs font-bold text-stone-400 uppercase tracking-wider">{d}</div>
            ))}
          </div>
          <div className="flex-1 grid grid-cols-7 grid-rows-5">
            {blanks.map(i => <div key={`blank-${i}`} className="border-b border-r border-stone-50 bg-stone-50/30"></div>)}
            {days.map(d => {
              const event = demoHearings.find(h => h.day === d);
              const isToday = d === currentDate.getDate();
              return (
                <div key={d} className={`border-b border-r border-stone-100 p-2 relative group hover:bg-stone-50 transition-colors ${isToday ? 'bg-stone-50' : ''}`}>
                  <span className={`text-sm font-medium ${isToday ? 'bg-ink text-white w-6 h-6 flex items-center justify-center rounded-full' : 'text-stone-600'}`}>{d}</span>
                  {event && (
                    <div className="mt-2 p-1.5 bg-[#f5f2eb] border-l-2 border-stone-400 rounded-sm cursor-pointer hover:bg-[#efeadd]">
                      <p className="text-[10px] font-bold text-stone-600 truncate">{event.time}</p>
                      <p className="text-xs font-serif truncate text-ink">{event.title}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Side Panel: Agenda */}
        <div className="w-80 bg-white border border-stone-200 rounded-sm shadow-paper p-6 flex flex-col">
          <h3 className="font-serif text-lg font-medium mb-4">Upcoming Schedule</h3>
          <div className="space-y-4 flex-1 overflow-y-auto pr-2">
            {demoHearings.map((h, i) => (
              <div key={i} className="flex gap-4 pb-4 border-b border-stone-100 last:border-0">
                <div className="flex flex-col items-center justify-center min-w-[3rem] h-12 bg-stone-50 rounded-sm border border-stone-200">
                  <span className="text-xs text-stone-500 uppercase font-bold">{currentMonth.substring(0,3)}</span>
                  <span className="text-lg font-serif font-bold text-ink">{h.day}</span>
                </div>
                <div>
                  <h4 className="text-sm font-medium text-ink">{h.title}</h4>
                  <div className="flex items-center gap-1.5 mt-1">
                    <Clock size={12} className="text-stone-400" />
                    <span className="text-xs text-stone-500">{h.time} • {h.type}</span>
                  </div>
                </div>
              </div>
            ))}
            <div className="pt-2 text-center">
               <button className="text-xs text-stone-500 hover:text-ink underline underline-offset-4">View Full Schedule</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CalendarPage;