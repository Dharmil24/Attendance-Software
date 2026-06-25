import React from 'react';
import { 
  Users, 
  UserCheck, 
  UserMinus, 
  GraduationCap, 
  Clock, 
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import Card from '../components/common/Card';
import { statsData, attendanceData } from '../data/mockData';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';

const PrincipalDashboard = () => {
  const stats = statsData.principal;
  const navigate = useNavigate();

  const statCards = [
    { label: 'Total Students', value: stats.totalStudents, icon: GraduationCap, color: 'text-blue-600', bg: 'bg-blue-50', trend: '+2.5%', path: '/principal/students' },
    { label: 'Total Teachers', value: stats.totalTeachers, icon: Users, color: 'text-purple-600', bg: 'bg-purple-50', trend: '+1.2%', path: '/principal/teachers' },
    { label: 'Present Today', value: stats.presentStudents, icon: UserCheck, color: 'text-emerald-600', bg: 'bg-emerald-50', trend: '94%', path: '/principal/attendance' },
    { label: 'Absent Today', value: stats.absentStudents, icon: UserMinus, color: 'text-rose-600', bg: 'bg-rose-50', trend: '6%', path: '/principal/attendance' },
    { label: 'Pending Leaves', value: stats.pendingLeaves, icon: Clock, color: 'text-amber-600', bg: 'bg-amber-50', trend: 'High', path: '/principal/leaves' },
    { label: 'Total Classes', value: stats.totalClasses, icon: TrendingUp, color: 'text-indigo-600', bg: 'bg-indigo-50', trend: 'Stable', path: '/principal/timetable' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 dark:text-white md:text-3xl">Principal Overview</h1>
        <p className="text-slate-500 dark:text-slate-400">Welcome back, Dr. Wilson. Here's what's happening today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {statCards.map((card, idx) => (
          <Card key={idx} className="p-5 cursor-pointer hover:shadow-md transition-shadow" onClick={() => navigate(card.path)}>
            <div className="flex items-center justify-between mb-4">
              <div className={ `rounded-xl ${card.bg} p-2 dark:bg-slate-800` }>
                <card.icon className={ `h-6 w-6 ${card.color}` } />
              </div>
              <span className="text-xs font-medium text-slate-400">{card.trend}</span>
            </div>
            <p className="text-2xl font-bold text-slate-900 dark:text-white">{card.value}</p>
            <p className="text-sm font-medium text-slate-500">{card.label}</p>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card className="p-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-bold dark:text-white">Attendance Weekly Analysis</h2>
            <select className="rounded-lg border-none bg-slate-100 px-3 py-1 text-xs outline-none dark:bg-slate-800 dark:text-slate-300">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="present" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={30} />
                <Bar dataKey="absent" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={30} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-bold dark:text-white">Student Performance</h2>
            <button className="text-xs font-semibold text-blue-600">View Details</button>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={attendanceData}>
                <defs>
                  <linearGradient id="colorPresent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                <Tooltip 
                   contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area type="monotone" dataKey="present" stroke="#3b82f6" fillOpacity={1} fill="url(#colorPresent)" strokeWidth={3} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default PrincipalDashboard;
