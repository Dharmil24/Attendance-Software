import React, { useState } from 'react';
import { CheckCircle, XCircle, Clock, Search, Filter, User } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { leaveRequests as initialRequests } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const PrincipalLeaves = () => {
  const { user } = useAuth();
  const [requests, setRequests] = useState(() => {
    if (user?.role === 'teacher') {
      return initialRequests.filter(r => r.role === 'Student');
    }
    if (user?.role === 'principal') {
      return initialRequests.filter(r => r.role === 'Teacher');
    }
    return initialRequests;
  });
  const [filter, setFilter] = useState('All');

  const handleStatus = (id, status) => {
    setRequests(requests.map(r => r.id === id ? { ...r, status } : r));
    if (status === 'Approved') toast.success('Request approved');
    else toast.error('Request rejected');
  };

  const filtered = requests.filter(r => filter === 'All' || r.status === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold dark:text-white">Leave Management</h1>
          <p className="text-slate-500 dark:text-slate-400">
            {user?.role === 'teacher' ? 'Review and manage student leave requests.' : 'Review and manage teacher leave requests.'}
          </p>
        </div>
        <div className="flex gap-2 bg-white p-1 rounded-xl shadow-sm border border-slate-100 dark:bg-slate-900 dark:border-slate-800">
          {['All', 'Pending', 'Approved', 'Rejected'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-1.5 text-xs font-bold rounded-lg transition-all ${
                filter === f 
                  ? 'bg-blue-600 text-white shadow-md' 
                  : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {filtered.map((req) => (
          <Card key={req.id} className="relative overflow-hidden group">
            <div className={`absolute left-0 top-0 h-full w-1.5 ${
              req.status === 'Approved' ? 'bg-emerald-500' : req.status === 'Rejected' ? 'bg-rose-500' : 'bg-amber-500'
            }`} />
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-slate-100 flex items-center justify-center dark:bg-slate-800">
                  <User className="h-6 w-6 text-slate-500" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-slate-900 dark:text-white">{req.name}</h3>
                    <span className="text-[10px] font-bold uppercase px-2 py-0.5 bg-slate-100 text-slate-500 rounded dark:bg-slate-800">{req.role}</span>
                  </div>
                  <p className="text-sm text-slate-500 mt-0.5">{req.reason}</p>
                </div>
              </div>

              <div className="flex items-center gap-8">
                <div className="flex flex-col items-end">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-400">
                    <Clock className="h-3.5 w-3.5" />
                    Requested: {req.date}
                  </div>
                  <span className={`mt-1 text-xs font-bold uppercase ${
                    req.status === 'Approved' ? 'text-emerald-500' : req.status === 'Rejected' ? 'text-rose-500' : 'text-amber-500'
                  }`}>
                    {req.status}
                  </span>
                </div>

                {req.status === 'Pending' && (
                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="border-rose-200 text-rose-600 hover:bg-rose-50 dark:border-rose-900/30 dark:hover:bg-rose-900/20"
                      onClick={() => handleStatus(req.id, 'Rejected')}
                    >
                      <XCircle className="h-4 w-4 mr-1" /> Reject
                    </Button>
                    <Button 
                      size="sm" 
                      className="bg-emerald-600 hover:bg-emerald-700"
                      onClick={() => handleStatus(req.id, 'Approved')}
                    >
                      <CheckCircle className="h-4 w-4 mr-1" /> Approve
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default PrincipalLeaves;
