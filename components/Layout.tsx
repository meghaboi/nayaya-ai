import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Briefcase, Calendar, Settings, FileText, Search } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const navItems = [
    { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
    { icon: Briefcase, label: 'Cases', path: '/cases' },
    { icon: Calendar, label: 'Calendar', path: '/calendar' },
    { icon: Search, label: 'Research', path: '/research' },
    { icon: Settings, label: 'Settings', path: '/settings' },
  ];

  return (
    <div className="flex h-screen bg-paper text-ink overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-64 border-r border-stone-200 flex flex-col bg-[#fdfbf7]">
        <div className="p-8">
          <h1 className="font-serif text-2xl font-semibold tracking-tight italic flex items-center gap-2">
            <span className="w-2 h-8 bg-ink rounded-sm"></span>
            Nyaya.
          </h1>
          <p className="text-xs text-stone-500 mt-2 tracking-widest uppercase">Legal Workspace</p>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 text-sm font-medium rounded-md transition-all duration-200 ${
                  isActive
                    ? 'bg-stone-100 text-ink shadow-sm ring-1 ring-stone-200'
                    : 'text-stone-500 hover:text-ink hover:bg-stone-50'
                }`
              }
            >
              <item.icon size={18} strokeWidth={1.5} />
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-stone-200">
          <div className="flex items-center gap-3 px-4 py-2">
            <div className="w-8 h-8 rounded-full bg-stone-200 flex items-center justify-center text-xs font-serif font-bold text-stone-600">
              AD
            </div>
            <div className="text-xs">
              <p className="font-medium text-ink">Adv. Deshmukh</p>
              <p className="text-stone-400">Senior Counsel</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-auto relative">
        <div className="max-w-7xl mx-auto p-8 md:p-12">
            {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
