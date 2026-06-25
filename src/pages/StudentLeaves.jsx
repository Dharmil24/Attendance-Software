import React, { useState } from 'react';
import { Plus, FileText, Calendar, Send, Clock } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { leaveRequests as initialRequests } from '../data/mockData';
import toast from 'react-hot-toast';

const StudentLeaves = () => {
  const [isApplying, setIsApplying] = useState(false);
  const [requests, setRequests] = useState(initialRequests.filter(r => r.role === 'Student'));
  const [formData, setFormData] = useState({ startDate: '', endDate: '', reason: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.reason || !formData.startDate) {
      toast.error('Please fill all fields');
      return;
    }

    const newRequest = {
      id: requests.length + 100, // Unique ID
      name: 'Alex Johnson', // Current User
      role: 'Student',
      reason: formData.reason,
      date: formData.startDate,
      status: 'Pending'
    };

    setRequests([newRequest, ...requests]);
    toast.success('Leave application submitted!');
    setIsApplying(false);
    setFormData({ startDate: '', endDate: '', reason: '' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold dark:text-white">Leave Applications</h1>
          <p className="text-slate-500 dark:text-slate-400">Apply for leave and track your requests.</p>
        </div>
        <Button className="gap-2" onClick={() => setIsApplying(!isApplying)}>
          <Plus className="h-4 w-4" /> {isApplying ? 'View History' : 'Apply for Leave'}
        </Button>
      </div>

      {isApplying ? (
        <Card className="mx-auto max-w-2xl">
          <h2 className="mb-6 text-xl font-bold dark:text-white">New Leave Request</h2>
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Start Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="date" 
                    required
                    value={formData.startDate}
                    onChange={e => setFormData({...formData, startDate: e.target.value})}
                    className="w-full rounded-xl border border-slate-200 bg-white p-3 pl-10 outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-800 dark:bg-slate-900 dark:text-white" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-700 dark:text-slate-300">End Date</label>
                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="date" 
                    required
                    value={formData.endDate}
                    onChange={e => setFormData({...formData, endDate: e.target.value})}
                    className="w-full rounded-xl border border-slate-200 bg-white p-3 pl-10 outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-800 dark:bg-slate-900 dark:text-white" 
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-slate-700 dark:text-slate-300">Reason for Leave</label>
              <textarea 
                rows="4" 
                required
                value={formData.reason}
                onChange={e => setFormData({...formData, reason: e.target.value})}
                placeholder="Briefly explain the reason..." 
                className="w-full rounded-xl border border-slate-200 bg-white p-4 outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-slate-800 dark:bg-slate-900 dark:text-white"
              ></textarea>
            </div>

            <div className="flex justify-end gap-3">
              <Button variant="outline" type="button" onClick={() => setIsApplying(false)}>Cancel</Button>
              <Button type="submit" className="gap-2">
                <Send className="h-4 w-4" /> Submit Request
              </Button>
            </div>
          </form>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {requests.map((req) => (
            <Card key={req.id} className="relative overflow-hidden">
              <div className={`absolute right-0 top-0 h-1 w-full ${
                req.status === 'Approved' ? 'bg-emerald-500' : req.status === 'Rejected' ? 'bg-rose-500' : 'bg-amber-500'
              }`} />
              <div className="mb-4 flex items-center justify-between">
                <div className="rounded-lg bg-slate-100 p-2 dark:bg-slate-800">
                  <FileText className="h-5 w-5 text-slate-600 dark:text-slate-400" />
                </div>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase ${
                  req.status === 'Approved' ? 'bg-emerald-100 text-emerald-600' : req.status === 'Rejected' ? 'bg-rose-100 text-rose-600' : 'bg-amber-100 text-amber-600'
                }`}>
                  {req.status}
                </span>
              </div>
              <p className="mb-1 text-sm font-bold dark:text-white">{req.reason}</p>
              <div className="mb-4 flex items-center gap-2 text-xs text-slate-500">
                <Clock className="h-3 w-3" />
                <span>Requested for: {req.date}</span>
              </div>
              <div className="border-t border-slate-50 pt-4 dark:border-slate-800">
                <p className="text-xs text-slate-400 italic">"The request is under review by the class teacher."</p>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

export default StudentLeaves;
