import React, { useState } from 'react';
import { useAttendance } from '../context/AttendanceContext';
import { 
  Users, 
  CheckCircle, 
  XCircle, 
  Clock, 
  TrendingUp, 
  AlertTriangle, 
  Download, 
  Search, 
  Bell, 
  SlidersHorizontal,
  Mail,
  ChevronRight,
  ShieldCheck
} from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { motion } from 'framer-motion';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, PieChart, Pie, Cell, Tooltip } from 'recharts';
import toast from 'react-hot-toast';

const PrincipalAttendance = () => {
  const { students } = useAttendance();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('All');

  // Stats calculation
  const totalStudents = students.length;
  const presentCount = students.filter(s => s.lastAttendance === 'Present').length;
  const absentCount = students.filter(s => s.lastAttendance === 'Absent').length;
  const lateCount = students.filter(s => s.lastAttendance === 'Late').length;
  const schoolPercentage = ((presentCount + lateCount * 0.7) / totalStudents * 100).toFixed(1);

  // Filters
  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || s.rollNo.includes(searchTerm);
    const matchesClass = selectedClass === 'All' || s.class === selectedClass;
    return matchesSearch && matchesClass;
  });

  const pieData = [
    { name: 'Present', value: presentCount, color: '#10b981' },
    { name: 'Absent', value: absentCount, color: '#f43f5e' },
    { name: 'Late', value: lateCount, color: '#f59e0b' },
  ];

  const trendData = [
    { name: 'Mon', rate: 92 },
    { name: 'Tue', rate: 94 },
    { name: 'Wed', rate: 91 },
    { name: 'Thu', rate: 95 },
    { name: 'Fri', rate: 93 },
  ];

  // Leaders / Weak Lists
  const topPerformers = [
    { className: 'Class 11-A', average: '96.2%', strength: '30 Students' },
    { className: 'Class 10-A', average: '92.5%', strength: '25 Students' },
  ];

  const criticalAbsentees = [
    { className: 'Class 12-C', average: '75.4%', warning: 'Action Needed', teacher: 'Sophia Moore' },
    { className: 'Class 10-B', average: '83.2%', warning: 'Warning Level', teacher: 'Ethan Taylor' },
  ];

  const handleSendWarning = (studentName) => {
    toast.success(`Absence alert sent successfully to ${studentName}'s parents!`);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold dark:text-white md:text-3xl">School Attendance Master Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400">Principal's panel for tracking overall school attendance and absentee alerts.</p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2" onClick={() => toast.success('CSV Report successfully synchronized and downloaded!')}>
            <Download className="h-4 w-4" /> Export Master Log
          </Button>
        </div>
      </div>

      {/* Analytics Summary */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
        <Card className="flex items-center gap-4">
          <div className="rounded-2xl bg-blue-50 p-3 dark:bg-slate-800"><Users className="h-6 w-6 text-blue-600" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Total Tracked</p>
            <p className="text-xl font-bold dark:text-white">{totalStudents * 40} Students</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="rounded-2xl bg-emerald-50 p-3 dark:bg-slate-800"><CheckCircle className="h-6 w-6 text-emerald-500" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">School Ratio</p>
            <p className="text-xl font-bold text-emerald-500">{schoolPercentage}%</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="rounded-2xl bg-indigo-50 p-3 dark:bg-slate-800"><TrendingUp className="h-6 w-6 text-indigo-600" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Weekly Trend</p>
            <p className="text-xl font-bold text-indigo-600 dark:text-indigo-400">+1.2% Up</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="rounded-2xl bg-rose-50 p-3 dark:bg-slate-800"><XCircle className="h-6 w-6 text-rose-500" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Absent Today</p>
            <p className="text-xl font-bold text-rose-500">{absentCount * 12} Students</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="rounded-2xl bg-amber-50 p-3 dark:bg-slate-800"><AlertTriangle className="h-6 w-6 text-amber-500" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Critical Classes</p>
            <p className="text-xl font-bold text-amber-500">2 Grades</p>
          </div>
        </Card>
      </div>

      {/* Main Content Layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left Side: Master Student Ratios Table */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-4 md:p-6 space-y-6">
            <h3 className="text-base font-bold dark:text-white">Active Student Logs</h3>

            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-t border-slate-50 pt-4 dark:border-slate-800">
              <div className="relative flex-1 max-w-xs">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search students..." 
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 py-2 pl-10 pr-4 text-xs outline-none focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:text-slate-200"
                />
              </div>

              <select 
                value={selectedClass} 
                onChange={e => setSelectedClass(e.target.value)}
                className="rounded-xl border border-slate-100 bg-white p-2 text-xs outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
              >
                <option value="All">All Classes</option>
                <option value="10-A">Class 10-A</option>
                <option value="10-B">Class 10-B</option>
              </select>
            </div>

            <div className="overflow-x-auto pt-2">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:bg-slate-800/40">
                  <tr>
                    <th className="px-4 py-3">Roll No</th>
                    <th className="px-4 py-3">Student Name</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3">Ratio</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {filteredStudents.map(student => (
                    <tr key={student.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors">
                      <td className="px-4 py-4 text-xs font-bold text-slate-400">{student.rollNo}</td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-3">
                          <img src={student.avatar} alt="avatar" className="h-7 w-7 rounded-full bg-slate-100" />
                          <div>
                            <p className="text-xs font-bold text-slate-800 dark:text-slate-100">{student.name}</p>
                            <p className="text-[10px] text-slate-400">Class {student.class}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4">
                        <span className={`rounded-full px-2 py-0.5 text-[10px] font-black uppercase ${
                          student.lastAttendance === 'Present' ? 'bg-emerald-50 text-emerald-600'
                          : student.lastAttendance === 'Late' ? 'bg-amber-50 text-amber-600'
                          : 'bg-rose-50 text-rose-600'
                        }`}>
                          {student.lastAttendance}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 w-16 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                            <div className="h-full bg-indigo-500" style={{ width: `${student.attendancePercentage}%` }} />
                          </div>
                          <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{student.attendancePercentage}%</span>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-right">
                        {student.lastAttendance === 'Absent' ? (
                          <Button variant="outline" size="sm" className="gap-1 bg-rose-50 hover:bg-rose-100 border-rose-100 text-rose-600 text-[10px] py-1" onClick={() => handleSendWarning(student.name)}>
                            <Mail className="h-3 w-3" /> Send Parent Alert
                          </Button>
                        ) : (
                          <span className="text-xs text-slate-400 italic">No action</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        </div>

        {/* Right Side: School Attendance Trend Area Chart & Warnings */}
        <div className="space-y-6">
          {/* Daily Attendance Ratio Area Chart */}
          <Card className="p-6 space-y-4">
            <h3 className="text-sm font-bold dark:text-white">Daily school Performance</h3>
            <div className="h-32 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trendData}>
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 9 }} />
                  <YAxis axisLine={false} tickLine={false} domain={[50, 100]} width={15} tick={{ fontSize: 8 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="rate" stroke="#10b981" strokeWidth={2} fill="url(#colorRate)" />
                  <defs>
                    <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Leaders board: Top classes */}
          <Card className="p-6">
            <h3 className="text-sm font-bold dark:text-white mb-4 flex items-center gap-1"><ShieldCheck className="h-4 w-4 text-emerald-500" /> Best Performing Classes</h3>
            <div className="space-y-3">
              {topPerformers.map((tp, i) => (
                <div key={i} className="flex justify-between items-center border-b border-slate-50 pb-2 last:border-0 last:pb-0 dark:border-slate-800 text-xs font-semibold">
                  <div>
                    <p className="font-bold dark:text-slate-100">{tp.className}</p>
                    <p className="text-[10px] text-slate-400">{tp.strength}</p>
                  </div>
                  <span className="text-emerald-500 font-extrabold">{tp.average}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Warning board: Bottom classes */}
          <Card className="p-6">
            <h3 className="text-sm font-bold dark:text-white mb-4 flex items-center gap-1"><AlertTriangle className="h-4 w-4 text-rose-500 animate-pulse" /> Attendance Alert Levels</h3>
            <div className="space-y-3">
              {criticalAbsentees.map((ca, i) => (
                <div key={i} className="flex justify-between items-center border-b border-slate-50 pb-2 last:border-0 last:pb-0 dark:border-slate-800 text-xs font-semibold">
                  <div>
                    <p className="font-bold dark:text-slate-100">{ca.className}</p>
                    <p className="text-[10px] text-slate-400">Class teacher: {ca.teacher}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-rose-500 font-extrabold">{ca.average}</p>
                    <span className="text-[9px] bg-rose-50 text-rose-500 px-1.5 py-0.5 rounded-full font-bold dark:bg-rose-950/20">{ca.warning}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PrincipalAttendance;
