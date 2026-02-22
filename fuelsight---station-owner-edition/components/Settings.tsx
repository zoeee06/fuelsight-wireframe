import React from 'react';
import { User as UserIcon, Bell, CreditCard, Users } from 'lucide-react';
import { User } from '../types';

interface SettingsProps {
    user: User;
}

export const Settings: React.FC<SettingsProps> = ({ user }) => {
  return (
    <div className="max-w-2xl mx-auto space-y-6 animate-fade-in">
      <h2 className="text-2xl font-bold text-gray-800">Account Settings</h2>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 divide-y divide-gray-100">
        
        {/* Profile Section */}
        <div className="p-6 flex items-start gap-4">
          <div className="p-2 bg-gray-100 rounded-lg">
            <UserIcon className="text-gray-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-gray-800">Profile Information</h3>
            <p className="text-sm text-gray-500">Update your account details.</p>
            <div className="mt-4 flex items-center gap-4">
                <div className="w-16 h-16 rounded-full overflow-hidden border border-gray-200">
                    <img src={user.avatar} alt="Avatar" className="w-full h-full object-cover" />
                </div>
                <div>
                    <p className="font-bold text-gray-800">{user.name}</p>
                    <p className="text-sm text-brand-blue mb-2">{user.title}</p>
                    <div className="grid grid-cols-1 gap-y-1 mt-2">
                      <p className="text-xs text-gray-500"><span className="font-semibold">Age:</span> {user.age}</p>
                      <p className="text-xs text-gray-500"><span className="font-semibold">Role:</span> {user.roleDescription}</p>
                      <p className="text-xs text-gray-500"><span className="font-semibold">Location:</span> {user.location}</p>
                    </div>
                </div>
            </div>
          </div>
          <button className="text-sm text-brand-blue font-medium">Edit</button>
        </div>

        <div className="p-6 flex items-start gap-4">
          <div className="p-2 bg-gray-100 rounded-lg">
            <Bell className="text-gray-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-bold text-gray-800">Notifications</h3>
            <p className="text-sm text-gray-500">Manage your price alert preferences.</p>
            <div className="mt-3 space-y-2">
              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input type="checkbox" defaultChecked className="rounded text-brand-blue focus:ring-brand-blue" />
                Email me when prices drop by 5%
              </label>
              <label className="flex items-center gap-2 text-sm text-gray-700">
                <input type="checkbox" defaultChecked className="rounded text-brand-blue focus:ring-brand-blue" />
                Daily forecast digest
              </label>
            </div>
          </div>
        </div>
        
        <div className="p-6 flex items-start gap-4">
          <div className="p-2 bg-gray-100 rounded-lg">
             <CreditCard className="text-gray-600" />
          </div>
          <div className="flex-1">
             <h3 className="font-bold text-gray-800">Subscription</h3>
             <p className="text-sm text-gray-500">You are on the <span className="font-semibold text-brand-blue">Pro Plan</span>.</p>
          </div>
           <button className="text-sm text-gray-500 font-medium hover:text-gray-800">Manage</button>
        </div>
      </div>
    </div>
  );
};