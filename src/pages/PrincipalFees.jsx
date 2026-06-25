import React from 'react';
import { CreditCard, TrendingUp, AlertCircle, CheckCircle2, Search, Download } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { studentsList } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import toast from 'react-hot-toast';

const PrincipalFees = () => {
  const feesStats = [
    { label: 'Total Collection', value: '$125,400', icon: CreditCard, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Monthly Growth', value: '+12.5%', icon: TrendingUp, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Pending Dues', value: '$14,200', icon: AlertCircle, color: 'text-rose-600', bg: 'bg-rose-50' },
    { label: 'Payment Rate', value: '88.5%', icon: CheckCircle2, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  ];

  const chartData = [
    { month: 'Jan', amount: 45000 },
    { month: 'Feb', amount: 52000 },
    { month: 'Mar', amount: 48000 },
    { month: 'Apr', amount: 61000 },
    { month: 'May', amount: 55000 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold dark:text-white md:text-3xl">Fees Management</h1>
          <p className="text-slate-500 dark:text-slate-400">Financial overview and student payments.</p>
        </div>
        <Button className="gap-2" onClick={() => toast.success('Report generated!')}>
          <Download className="h-4 w-4" /> Export Report
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {feesStats.map((stat, i) => (
          <Card key={i} className="flex items-center gap-4">
            <div className={`rounded-2xl ${stat.bg} p-3 dark:bg-slate-800`}>
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <Card className="lg:col-span-2 p-6">
          <h2 className="mb-6 text-lg font-bold dark:text-white">Monthly Fee Collection</h2>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData}>
                <XAxis dataKey="month" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} hide />
                <Tooltip cursor={{ fill: 'transparent' }} />
                <Bar dataKey="amount" radius={[8, 8, 0, 0]} barSize={40}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index === 3 ? '#3b82f6' : '#cbd5e1'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-0 overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800">
            <h2 className="font-bold dark:text-white">Recent Transactions</h2>
          </div>
          <div className="divide-y divide-slate-50 dark:divide-slate-800">
            {studentsList.slice(0, 5).map((student) => (
              <div key={student.id} className="flex items-center justify-between p-4">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded-lg bg-slate-100 flex items-center justify-center text-xs font-bold dark:bg-slate-800 dark:text-slate-400">
                    {student.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold dark:text-slate-100">{student.name}</p>
                    <p className="text-xs text-slate-500">Class {student.class}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">$1,200</p>
                  <p className={`text-[10px] font-bold uppercase ${student.fees === 'Paid' ? 'text-emerald-500' : 'text-rose-500'}`}>
                    {student.fees}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <button className="w-full py-3 text-sm font-semibold text-blue-600 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors">
            View All Payments
          </button>
        </Card>
      </div>
    </div>
  );
};

export default PrincipalFees;
