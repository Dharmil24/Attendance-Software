import React from 'react';
import { Bell, Info, AlertTriangle, CheckCircle, Clock } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import toast from 'react-hot-toast';

const NotificationsPage = () => {
  const notifications = [
    { id: 1, title: 'New Leave Request', message: 'Sophia Moore (Teacher) has requested leave for tomorrow.', time: '2 mins ago', type: 'info', icon: Info, color: 'text-blue-500', bg: 'bg-blue-50' },
    { id: 2, title: 'Fees Payment Due', message: 'Reminder: 15 students have pending fee payments for May.', time: '1 hour ago', type: 'warning', icon: AlertTriangle, color: 'text-amber-500', bg: 'bg-amber-50' },
    { id: 3, title: 'Attendance Report Generated', message: 'Weekly attendance report for Class 10-A is ready.', time: '3 hours ago', type: 'success', icon: CheckCircle, color: 'text-emerald-500', bg: 'bg-emerald-50' },
    { id: 4, title: 'System Maintenance', message: 'The ERP system will be under maintenance on Sunday.', time: '5 hours ago', type: 'info', icon: Bell, color: 'text-purple-500', bg: 'bg-purple-50' },
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold dark:text-white">Notifications</h1>
          <p className="text-slate-500 dark:text-slate-400">Stay updated with the latest school activities.</p>
        </div>
        <Button variant="outline" onClick={() => toast.success('All marked as read')}>Mark all as read</Button>
      </div>

      <div className="space-y-4">
        {notifications.map((n) => (
          <Card key={n.id} className="p-4 transition-all hover:scale-[1.01] cursor-pointer">
            <div className="flex gap-4">
              <div className={`rounded-2xl ${n.bg} p-3 h-fit dark:bg-slate-800`}>
                <n.icon className={`h-6 w-6 ${n.color}`} />
              </div>
              <div className="flex-1">
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-slate-900 dark:text-white">{n.title}</h3>
                  <span className="flex items-center gap-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                    <Clock className="h-3 w-3" />
                    {n.time}
                  </span>
                </div>
                <p className="text-sm text-slate-500 mt-1">{n.message}</p>
                <div className="mt-4 flex gap-2">
                  <Button size="sm" variant="outline">Dismiss</Button>
                  <Button size="sm">View Details</Button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default NotificationsPage;
