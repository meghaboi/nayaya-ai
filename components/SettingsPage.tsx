import React from 'react';
import Button from './Button';
import { User, Bell, Lock, Cloud, Moon } from 'lucide-react';

const SettingsPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-300">
       <div>
         <h2 className="font-serif text-3xl font-medium text-ink">Settings</h2>
         <p className="text-stone-500 mt-1 text-sm">Manage preferences and account configuration.</p>
      </div>

      <div className="bg-white border border-stone-200 rounded-sm shadow-paper divide-y divide-stone-100">
        {/* Profile Section */}
        <div className="p-8">
            <div className="flex items-start gap-6">
                <div className="w-20 h-20 bg-stone-200 rounded-full flex items-center justify-center text-xl font-serif font-bold text-stone-500">
                    AD
                </div>
                <div className="flex-1 space-y-4">
                    <div>
                        <h3 className="font-medium text-ink text-lg">Adv. Deshmukh</h3>
                        <p className="text-stone-500 text-sm">Senior Counsel • High Court of Karnataka</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                         <div>
                            <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Email</label>
                            <input disabled type="email" value="adv.deshmukh@law.in" className="w-full bg-stone-50 border border-stone-200 rounded-sm px-3 py-2 text-sm text-stone-600" />
                         </div>
                         <div>
                            <label className="block text-xs font-bold text-stone-500 uppercase mb-1">Bar Council ID</label>
                            <input disabled type="text" value="KAR/1234/2010" className="w-full bg-stone-50 border border-stone-200 rounded-sm px-3 py-2 text-sm text-stone-600" />
                         </div>
                    </div>
                    <Button variant="secondary" className="mt-2">Edit Profile</Button>
                </div>
            </div>
        </div>

        {/* Preferences */}
        <div className="p-8 space-y-6">
            <h4 className="font-serif text-lg font-medium text-ink">Preferences</h4>
            
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-stone-100 rounded-full text-stone-600"><Bell size={18} /></div>
                    <div>
                        <p className="text-sm font-medium text-ink">Hearing Reminders</p>
                        <p className="text-xs text-stone-500">Receive email alerts 24h before hearings</p>
                    </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-stone-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-ink"></div>
                </label>
            </div>

            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-stone-100 rounded-full text-stone-600"><Cloud size={18} /></div>
                    <div>
                        <p className="text-sm font-medium text-ink">Cloud Sync</p>
                        <p className="text-xs text-stone-500">Backup case documents to secure storage</p>
                    </div>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-stone-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-ink"></div>
                </label>
            </div>

             <div className="flex items-center justify-between opacity-50 cursor-not-allowed">
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-stone-100 rounded-full text-stone-600"><Moon size={18} /></div>
                    <div>
                        <p className="text-sm font-medium text-ink">Dark Mode</p>
                        <p className="text-xs text-stone-500">Not available in Paper theme</p>
                    </div>
                </div>
                <label className="relative inline-flex items-center">
                    <input type="checkbox" className="sr-only peer" disabled />
                    <div className="w-11 h-6 bg-stone-200 rounded-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5"></div>
                </label>
            </div>
        </div>

        {/* Security */}
        <div className="p-8">
            <h4 className="font-serif text-lg font-medium text-ink mb-6">Security</h4>
            <div className="flex items-center gap-4">
                <Button variant="secondary" icon={<Lock size={16} />}>Change Password</Button>
                <Button variant="ghost" className="text-red-700 hover:text-red-800 hover:bg-red-50">Log Out</Button>
            </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;