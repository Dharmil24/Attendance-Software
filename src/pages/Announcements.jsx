import React, { useState } from 'react';
import { Megaphone, Users, Plus, Clock, Info, ShieldAlert, Send, Globe, UserCheck } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const AnnouncementsPage = () => {
  const { user } = useAuth();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [announcements, setAnnouncements] = useState([
    { id: 1, title: 'Annual Day Celebration', message: 'Join us for the Annual Day on 25th May at 5:00 PM.', time: '2 hours ago', audience: 'Both', type: 'success' },
    { id: 2, title: 'Staff Meeting - Urgent', message: 'Emergency staff meeting in the conference hall at 3:00 PM.', time: '4 hours ago', audience: 'Teachers Only', type: 'warning' },
    { id: 3, title: 'Exam Schedule Update', message: 'The Final Term exam schedule has been updated in the portal.', time: '1 day ago', audience: 'Both', type: 'info' },
  ]);

  const [formData, setFormData] = useState({ title: '', message: '', audience: 'Both' });

  const handleAdd = (e) => {
    e.preventDefault();
    const newAnnouncement = {
      id: announcements.length + 1,
      ...formData,
      time: 'Just now',
      type: 'info'
    };
    setAnnouncements([newAnnouncement, ...announcements]);
    toast.success(`Announcement sent to ${formData.audience}!`);
    setIsModalOpen(false);
  };

  // Filter announcements based on user role
  const visibleAnnouncements = announcements.filter(a => {
    if (user?.role === 'principal') return true;
    if (user?.role === 'teacher') return true; // Teachers see everything or teacher-only
    if (user?.role === 'student') return a.audience === 'Both';
    return false;
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold dark:text-white md:text-3xl flex items-center gap-3">
            <Megaphone className="h-8 w-8 text-blue-600" />
            {user?.role === 'principal' ? 'School Announcements' : 'Notifications'}
          </h1>
          <p className="text-slate-500 dark:text-slate-400">Official broadcast updates for faculty and students.</p>
        </div>
        {user?.role === 'principal' && (
          <Button className="gap-2 shadow-lg shadow-blue-200 dark:shadow-none" onClick={() => setIsModalOpen(true)}>
            <Plus className="h-4 w-4" /> Create Announcement
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 gap-4">
        {visibleAnnouncements.map((a) => (
          <Card key={a.id} className="relative overflow-hidden group border-slate-100 hover:border-blue-200 transition-all dark:border-slate-800">
             <div className={`absolute left-0 top-0 h-full w-1 ${
               a.audience === 'Both' ? 'bg-blue-500' : 'bg-amber-500'
             }`} />
             <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between p-2">
                <div className="flex gap-4">
                  <div className={`rounded-2xl p-3 h-fit ${
                    a.audience === 'Both' ? 'bg-blue-50 dark:bg-blue-900/20' : 'bg-amber-50 dark:bg-amber-900/20'
                  }`}>
                    {a.audience === 'Both' ? <Globe className="h-6 w-6 text-blue-600" /> : <UserCheck className="h-6 w-6 text-amber-600" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">{a.title}</h3>
                      {user?.role !== 'student' && (
                        <span className={`text-[10px] font-black px-2 py-0.5 rounded-lg uppercase tracking-widest ${
                          a.audience === 'Both' ? 'bg-blue-100 text-blue-600' : 'bg-amber-100 text-amber-600'
                        }`}>
                          {a.audience}
                        </span>
                      )}
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed max-w-2xl">{a.message}</p>
                    <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-slate-400">
                      <Clock className="h-3.5 w-3.5" />
                      Broadcasted {a.time}
                    </div>
                  </div>
                </div>
                {user?.role === 'principal' && (
                  <button onClick={() => setAnnouncements(announcements.filter(item => item.id !== a.id))} className="text-slate-300 hover:text-rose-500 p-2 transition-colors">
                    <ShieldAlert className="h-5 w-5" />
                  </button>
                )}
             </div>
          </Card>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Announcement">
        <form onSubmit={handleAdd} className="space-y-5">
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Topic Title</label>
            <input 
              required
              placeholder="e.g. Summer Vacation Notice"
              className="w-full rounded-2xl border border-slate-200 p-3.5 outline-none focus:ring-4 focus:ring-blue-500/10 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
              value={formData.title}
              onChange={e => setFormData({...formData, title: e.target.value})}
            />
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Target Audience</label>
            <div className="grid grid-cols-2 gap-3">
              <button 
                type="button"
                onClick={() => setFormData({...formData, audience: 'Teachers Only'})}
                className={`p-3 rounded-2xl border flex flex-col items-center gap-2 transition-all ${
                  formData.audience === 'Teachers Only' ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'bg-white border-slate-100 text-slate-500 hover:border-blue-200'
                }`}
              >
                <UserCheck className="h-6 w-6" />
                <span className="text-xs font-bold">Teachers Only</span>
              </button>
              <button 
                type="button"
                onClick={() => setFormData({...formData, audience: 'Both'})}
                className={`p-3 rounded-2xl border flex flex-col items-center gap-2 transition-all ${
                  formData.audience === 'Both' ? 'bg-blue-600 border-blue-600 text-white shadow-lg' : 'bg-white border-slate-100 text-slate-500 hover:border-blue-200'
                }`}
              >
                <Globe className="h-6 w-6" />
                <span className="text-xs font-bold">Both (Faculty & Students)</span>
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-slate-700 dark:text-slate-300">Message Details</label>
            <textarea 
              required
              rows="4"
              placeholder="Write your announcement details here..."
              className="w-full rounded-2xl border border-slate-200 p-3.5 outline-none focus:ring-4 focus:ring-blue-500/10 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
              value={formData.message}
              onChange={e => setFormData({...formData, message: e.target.value})}
            ></textarea>
          </div>

          <div className="flex gap-3 pt-4">
            <Button variant="outline" type="button" className="flex-1 rounded-2xl" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" className="flex-1 rounded-2xl gap-2">
              <Send className="h-4 w-4" /> Send Broadcast
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default AnnouncementsPage;
