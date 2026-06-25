import React, { useState } from 'react';
import { useAttendance } from '../context/AttendanceContext';
import { useAuth } from '../context/AuthContext';
import { 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  CheckCircle, 
  XCircle, 
  Calendar as CalendarIcon, 
  Flame, 
  Award, 
  TrendingUp, 
  Info,
  SlidersHorizontal,
  Download,
  AlertTriangle
} from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip } from 'recharts';
import toast from 'react-hot-toast';

const StudentAttendance = () => {
  const { user } = useAuth();
  const { history, leaderboard, attendanceStreak } = useAttendance();

  // Calendar State: April & May 2026 pre-filled
  const [currentYear, setCurrentYear] = useState(2026);
  const [currentMonth, setCurrentMonth] = useState(4); // May (0-indexed: April=3, May=4)
  const [selectedDate, setSelectedDate] = useState(null);
  const [hoveredDate, setHoveredDate] = useState(null);

  // Month names helper
  const monthsList = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(prev => prev - 1);
    } else {
      setCurrentMonth(prev => prev - 1);
    }
    setSelectedDate(null);
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(prev => prev + 1);
    } else {
      setCurrentMonth(prev => prev + 1);
    }
    setSelectedDate(null);
  };

  // Generate calendar days for the grid
  const getDaysInMonth = (year, month) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (year, month) => new Date(year, month, 1).getDay();

  const daysInMonth = getDaysInMonth(currentYear, currentMonth);
  const firstDayIndex = getFirstDayOfMonth(currentYear, currentMonth);

  const daysArray = [];
  // Fill blank cells for days before the 1st
  for (let i = 0; i < firstDayIndex; i++) {
    daysArray.push(null);
  }
  // Fill days
  for (let i = 1; i <= daysInMonth; i++) {
    daysArray.push(i);
  }

  // Get status class
  const getStatusColor = (status) => {
    switch (status) {
      case 'Present': return 'bg-emerald-500 text-white shadow-emerald-500/20 shadow-md';
      case 'Absent': return 'bg-rose-500 text-white shadow-rose-500/20 shadow-md';
      case 'Late': return 'bg-amber-500 text-white shadow-amber-500/20 shadow-md';
      case 'Holiday': return 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-500';
      default: return 'bg-slate-100 dark:bg-slate-800/40 text-slate-300';
    }
  };

  // Cumulative statistics for Alex Johnson ('s1') in April & May 2026
  const getAlexStats = () => {
    let present = 0;
    let absent = 0;
    let late = 0;
    let totalClassDays = 0;

    Object.keys(history).forEach(date => {
      const record = history[date];
      if (record.status === 'Present') { present++; totalClassDays++; }
      else if (record.status === 'Absent') { absent++; totalClassDays++; }
      else if (record.status === 'Late') { late++; totalClassDays++; }
    });

    const overallPercentage = totalClassDays > 0 
      ? ((present + late * 0.7) / totalClassDays * 100).toFixed(1) 
      : 92.5;

    return { present, absent, late, overallPercentage };
  };

  const stats = getAlexStats();

  // Recharts score trends over time (mock weekly averages)
  const scoreTrend = [
    { week: 'Wk 1', rate: 90 },
    { week: 'Wk 2', rate: 92 },
    { week: 'Wk 3', rate: 88 },
    { week: 'Wk 4', rate: 95 },
    { week: 'Wk 5', rate: 93 },
    { week: 'Wk 6', rate: 94 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold dark:text-white md:text-3xl">Attendance Tracker</h1>
          <p className="text-slate-500 dark:text-slate-400">Interactive monthly heatmap calendar and performance trends.</p>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="outline" className="gap-2" onClick={() => toast.success('Mock CSV attendance report generated!')}>
            <Download className="h-4 w-4" /> Download Report
          </Button>
        </div>
      </div>

      {/* Streak Alert Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-orange-500 to-amber-500 p-4 md:p-6 text-white shadow-xl shadow-orange-500/10 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-4 text-center md:text-left">
          <div className="rounded-full bg-white/20 p-3 animate-bounce"><Flame className="h-7 w-7 text-white" /></div>
          <div>
            <h3 className="font-extrabold text-lg">Active Attendance Streak!</h3>
            <p className="text-sm text-orange-50">You have been Present for <span className="font-black text-white underline">{attendanceStreak} consecutive school days</span>. Keep up the high effort!</p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-white/20 px-3.5 py-1.5 rounded-full border border-white/30 text-xs font-bold">
          <Award className="h-4.5 w-4.5" /> Streak Tier: Platinum Gold
        </div>
      </div>

      {/* Analytics Summary */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="flex items-center gap-4">
          <div className="rounded-2xl bg-indigo-50 p-3 dark:bg-slate-800"><Flame className="h-6 w-6 text-indigo-600" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Overall Percentage</p>
            <p className="text-xl font-bold dark:text-white">{stats.overallPercentage}%</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="rounded-2xl bg-emerald-50 p-3 dark:bg-slate-800"><CheckCircle className="h-6 w-6 text-emerald-500" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Total Present Days</p>
            <p className="text-xl font-bold text-emerald-500">{stats.present}</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="rounded-2xl bg-rose-50 p-3 dark:bg-slate-800"><XCircle className="h-6 w-6 text-rose-500" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Total Absent Days</p>
            <p className="text-xl font-bold text-rose-500">{stats.absent}</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="rounded-2xl bg-amber-50 p-3 dark:bg-slate-800"><Clock className="h-6 w-6 text-amber-500" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Late Entries</p>
            <p className="text-xl font-bold text-amber-500">{stats.late}</p>
          </div>
        </Card>
      </div>

      {/* Main Heatmap Grid and Sidebar panels */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        
        {/* Left Side: Heatmap Monthly Grid Calendar */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6 md:p-8 space-y-6 relative overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
              <div className="flex items-center gap-4">
                <h2 className="text-lg font-black dark:text-white">{monthsList[currentMonth]} {currentYear}</h2>
                <div className="flex gap-1.5">
                  <button onClick={handlePrevMonth} className="rounded-lg p-1.5 border border-slate-100 hover:bg-slate-100 dark:border-slate-800 dark:hover:bg-slate-800"><ChevronLeft className="h-4 w-4 text-slate-400" /></button>
                  <button onClick={handleNextMonth} className="rounded-lg p-1.5 border border-slate-100 hover:bg-slate-100 dark:border-slate-800 dark:hover:bg-slate-800"><ChevronRight className="h-4 w-4 text-slate-400" /></button>
                </div>
              </div>

              {/* Status Legends */}
              <div className="flex flex-wrap items-center gap-3 text-[10px] font-bold uppercase tracking-wider">
                <div className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-emerald-500" /> Present</div>
                <div className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-rose-500" /> Absent</div>
                <div className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-amber-500" /> Late</div>
                <div className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-slate-200 dark:bg-slate-800" /> Weekend</div>
              </div>
            </div>

            {/* Interactive Grid Calendar */}
            <div className="grid grid-cols-7 gap-3 text-center">
              {/* Day Headers */}
              {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                <div key={day} className="text-[10px] font-bold uppercase text-slate-400 py-1">{day}</div>
              ))}

              {/* Days Array */}
              {daysArray.map((day, idx) => {
                if (day === null) {
                  return <div key={`empty-${idx}`} className="h-10 md:h-12 w-full rounded-2xl bg-slate-50/20 dark:bg-slate-900/10" />;
                }

                const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
                const record = history[dateStr] || { status: 'No Data' };

                return (
                  <motion.div
                    key={`day-${day}`}
                    whileHover={{ scale: 1.08 }}
                    onClick={() => record.status !== 'No Data' && setSelectedDate({ day, dateStr, ...record })}
                    onMouseEnter={() => record.status !== 'No Data' && setHoveredDate({ day, dateStr, ...record })}
                    onMouseLeave={() => setHoveredDate(null)}
                    className={`h-10 md:h-12 w-full rounded-2xl flex items-center justify-center text-xs font-bold cursor-pointer relative overflow-hidden transition-all duration-150 ${getStatusColor(record.status)}`}
                  >
                    <span>{day}</span>
                  </motion.div>
                );
              })}
            </div>

            {/* Live Hover Tooltip Panel */}
            <AnimatePresence>
              {hoveredDate && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/95 dark:bg-slate-950/95 border border-slate-100 p-4 shadow-xl backdrop-blur-md flex items-center justify-between gap-4 dark:border-slate-800"
                >
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-xl bg-blue-50 dark:bg-slate-800 flex items-center justify-center text-blue-600"><CalendarIcon className="h-5 w-5" /></div>
                    <div>
                      <p className="text-xs font-bold text-slate-800 dark:text-slate-100">{hoveredDate.dateStr}</p>
                      <p className="text-[10px] text-slate-400 mt-0.5">Subject: {hoveredDate.subject || 'N/A'}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 text-right">
                    <div>
                      <span className={`inline-block rounded-full px-2 py-0.5 text-[9px] font-black uppercase ${
                        hoveredDate.status === 'Present' ? 'bg-emerald-50 text-emerald-600'
                        : hoveredDate.status === 'Late' ? 'bg-amber-50 text-amber-600'
                        : 'bg-rose-50 text-rose-600'
                      }`}>
                        {hoveredDate.status}
                      </span>
                      <p className="text-[9px] text-slate-400 mt-0.5">{hoveredDate.remarks}</p>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Card>
        </div>

        {/* Right Side: Click-Selected Date Detail & Performance Trend */}
        <div className="space-y-6">
          {/* Detailed Selected Date Box */}
          <Card className="p-6 space-y-4">
            <h3 className="text-sm font-bold dark:text-white border-b border-slate-50 pb-3 dark:border-slate-800">Day Details</h3>
            
            {selectedDate ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-400">{selectedDate.dateStr}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-xs font-black uppercase ${
                    selectedDate.status === 'Present' ? 'bg-emerald-50 text-emerald-600'
                    : selectedDate.status === 'Late' ? 'bg-amber-50 text-amber-600'
                    : 'bg-rose-50 text-rose-600'
                  }`}>
                    {selectedDate.status}
                  </span>
                </div>

                <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/40 space-y-3 text-xs font-semibold">
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Lecturer / Teacher</span>
                    <p className="text-slate-800 dark:text-slate-200 font-bold mt-0.5">{selectedDate.teacher || 'N/A'}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 font-bold uppercase">Subject Class</span>
                    <p className="text-blue-600 dark:text-blue-400 font-bold mt-0.5">{selectedDate.subject || 'N/A'}</p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">Entry Timing</span>
                      <p className="text-slate-700 dark:text-slate-300 font-bold mt-0.5">{selectedDate.timing || 'N/A'}</p>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">Remarks</span>
                      <p className="text-slate-700 dark:text-slate-300 font-bold mt-0.5">{selectedDate.remarks || 'N/A'}</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center p-8 text-slate-400 space-y-2">
                <Info className="h-8 w-8 text-slate-300 mx-auto" />
                <p className="text-xs font-semibold">Click any highlighted date card inside the heatmap grid to view comprehensive timings and remarks.</p>
              </div>
            )}
          </Card>

          {/* Performance Area Trend Chart */}
          <Card className="p-6">
            <h3 className="text-sm font-bold dark:text-white mb-4">Attendance Trend Rate</h3>
            <div className="h-36 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={scoreTrend}>
                  <XAxis dataKey="week" axisLine={false} tickLine={false} tick={{ fontSize: 9 }} />
                  <YAxis axisLine={false} tickLine={false} domain={[50, 100]} width={15} tick={{ fontSize: 8 }} />
                  <Tooltip />
                  <Area type="monotone" dataKey="rate" stroke="#6366f1" strokeWidth={2} fill="url(#colorRate)" />
                  <defs>
                    <linearGradient id="colorRate" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StudentAttendance;
