import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Calendar, Shield, Edit3, Camera } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const CommonProfile = () => {
  const { user } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '+1 (555) 000-0000',
    location: 'San Francisco, CA',
    address: user?.address || '123 Main St, Apartment 4B, Springfield, IL 62701'
  });

  const handleUpdate = (e) => {
    e.preventDefault();
    toast.success('Profile updated successfully!');
    setIsModalOpen(false);
  };

  return (
    <div className="space-y-8">
      <div className="relative h-48 w-full rounded-3xl bg-gradient-to-r from-blue-600 to-indigo-700 shadow-lg">
        <div className="absolute -bottom-16 left-8 flex items-end gap-6">
          <div className="relative">
            <img 
              src={user?.avatar} 
              alt="Profile" 
              className="h-32 w-32 rounded-3xl border-4 border-white bg-white shadow-xl object-cover dark:border-slate-900" 
            />
            <button className="absolute -bottom-2 -right-2 rounded-xl bg-white p-2 shadow-lg text-blue-600 hover:scale-110 transition-transform">
              <Camera className="h-4 w-4" />
            </button>
          </div>
          <div className="pb-4">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{user?.name}</h1>
            <p className="font-medium text-slate-500 capitalize">{user?.role} • School ID: 2024-XP-00{user?.id?.charAt(1)}</p>
          </div>
        </div>
      </div>

      <div className="mt-20 grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-1">
          <Card className="p-6">
            <h2 className="mb-6 text-lg font-bold dark:text-white">Contact Information</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-blue-50 p-2 dark:bg-slate-800"><Mail className="h-5 w-5 text-blue-600" /></div>
                <div><p className="text-xs text-slate-400">Email Address</p><p className="text-sm font-semibold dark:text-slate-100">{user?.email}</p></div>
              </div>
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-purple-50 p-2 dark:bg-slate-800"><Phone className="h-5 w-5 text-purple-600" /></div>
                <div><p className="text-xs text-slate-400">Phone Number</p><p className="text-sm font-semibold dark:text-slate-100">+1 (555) 000-0000</p></div>
              </div>
              <div className="flex items-center gap-4">
                <div className="rounded-xl bg-emerald-50 p-2 dark:bg-slate-800"><MapPin className="h-5 w-5 text-emerald-600" /></div>
                <div><p className="text-xs text-slate-400">Location</p><p className="text-sm font-semibold dark:text-slate-100">San Francisco, CA</p></div>
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="mb-6 text-lg font-bold dark:text-white">Account Status</h2>
            <div className="flex items-center justify-between rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/50">
              <div className="flex items-center gap-3">
                <Shield className="h-5 w-5 text-emerald-500" />
                <span className="text-sm font-bold dark:text-slate-100">Verified Account</span>
              </div>
              <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
            </div>
          </Card>
        </div>

        <div className="space-y-8 lg:col-span-2">
          <Card className="p-6">
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-lg font-bold dark:text-white">Personal Details</h2>
              <Button variant="outline" size="sm" className="gap-2" onClick={() => setIsModalOpen(true)}><Edit3 className="h-4 w-4" /> Edit Profile</Button>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
              <div className="space-y-1">
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Full Name</p>
                <p className="text-base font-semibold dark:text-slate-100">{profileData.name}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Email</p>
                <p className="text-base font-semibold dark:text-slate-100">{profileData.email}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Phone</p>
                <p className="text-base font-semibold dark:text-slate-100">{profileData.phone}</p>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Join Date</p>
                <p className="text-base font-semibold dark:text-slate-100">Aug 20, 2020</p>
              </div>
              {user?.role === 'student' && (
                <>
                  <div className="space-y-1">
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Standard / Class</p>
                    <p className="text-base font-semibold dark:text-slate-100">{user?.class || 'N/A'}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Parent Name</p>
                    <p className="text-base font-semibold dark:text-slate-100">{user?.parentName || 'N/A'}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Parent Contact</p>
                    <p className="text-base font-semibold dark:text-slate-100">{user?.contactNo || 'N/A'}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Home Address</p>
                    <p className="text-base font-semibold dark:text-slate-100">{profileData.address || 'N/A'}</p>
                  </div>
                </>
              )}
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="mb-6 text-lg font-bold dark:text-white">Security & Settings</h2>
            <div className="space-y-4">
              <button className="flex w-full items-center justify-between p-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="rounded-xl bg-slate-100 p-2 dark:bg-slate-700"><Shield className="h-5 w-5 text-slate-600 dark:text-slate-300" /></div>
                  <div className="text-left"><p className="text-sm font-bold dark:text-slate-100">Two-Factor Authentication</p><p className="text-xs text-slate-500">Add an extra layer of security to your account.</p></div>
                </div>
                <div className="h-6 w-10 rounded-full bg-slate-200 dark:bg-slate-700 p-1"><div className="h-4 w-4 rounded-full bg-white shadow-sm"></div></div>
              </button>
            </div>
          </Card>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Edit Profile Details">
        <form onSubmit={handleUpdate} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Full Name</label>
            <input 
              className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
              value={profileData.name}
              onChange={e => setProfileData({...profileData, name: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Email Address</label>
            <input 
              className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
              value={profileData.email}
              onChange={e => setProfileData({...profileData, email: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Phone Number</label>
            <input 
              className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
              value={profileData.phone}
              onChange={e => setProfileData({...profileData, phone: e.target.value})}
            />
          </div>
          {user?.role === 'student' && (
            <div className="space-y-2">
              <label className="text-sm font-medium">Home Address</label>
              <textarea 
                className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:border-slate-700 dark:text-white resize-none h-24"
                value={profileData.address}
                onChange={e => setProfileData({...profileData, address: e.target.value})}
              />
            </div>
          )}
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Update Profile</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default CommonProfile;
