import React, { useState, useEffect } from 'react';
import { useAttendance } from '../context/AttendanceContext';
import { useAuth } from '../context/AuthContext';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import { motion, AnimatePresence } from 'framer-motion';
import { ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { 
  Search, 
  Filter, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Save, 
  RotateCcw, 
  FileText, 
  SlidersHorizontal,
  ChevronDown,
  ChevronUp,
  Award,
  Users,
  Grid,
  MessageCircle,
  Check
} from 'lucide-react';
import toast from 'react-hot-toast';

const TeacherAttendance = () => {
  const { user } = useAuth();
  const { students, saveDailyAttendance } = useAttendance();

  // Settings
  const [selectedClass, setSelectedClass] = useState('10-A');
  const [selectedSubject, setSelectedSubject] = useState('Mathematics');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);

  // Search & Filter
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortByRoll, setSortByRoll] = useState('asc'); // 'asc' or 'desc'

  // Local Attendance Map State (instantiated from student list)
  const [attendanceMap, setAttendanceMap] = useState({});

  // WhatsApp Alert States
  const [absentStudentsForWhatsapp, setAbsentStudentsForWhatsapp] = useState([]);
  const [isWhatsappModalOpen, setIsWhatsappModalOpen] = useState(false);
  const [notifiedStudents, setNotifiedStudents] = useState({});
  const [languagePreference, setLanguagePreference] = useState('gujarati');

  useEffect(() => {
    // Reset attendance map for the selected class
    const initialMap = {};
    students.filter(s => s.class === selectedClass).forEach(student => {
      initialMap[student.id] = 'Present'; // Default to Present
    });
    setAttendanceMap(initialMap);
  }, [selectedClass, students]);

  // Get active students for selected class
  const classStudents = students.filter(s => s.class === selectedClass);

  // Statistics calculation in real-time
  const totalCount = classStudents.length;
  const presentCount = Object.values(attendanceMap).filter(v => v === 'Present').length;
  const absentCount = Object.values(attendanceMap).filter(v => v === 'Absent').length;
  const lateCount = Object.values(attendanceMap).filter(v => v === 'Late').length;
  const attendancePercentage = totalCount > 0 ? ((presentCount + lateCount * 0.7) / totalCount * 100).toFixed(1) : 0;

  // Sorting and Filtering
  const filteredStudents = classStudents.filter(student => {
    const matchesSearch = student.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          student.rollNo.includes(searchTerm);
    const currentStatus = attendanceMap[student.id];
    const matchesStatus = statusFilter === 'All' || currentStatus === statusFilter;
    return matchesSearch && matchesStatus;
  }).sort((a, b) => {
    const rollA = parseInt(a.rollNo);
    const rollB = parseInt(b.rollNo);
    return sortByRoll === 'asc' ? rollA - rollB : rollB - rollA;
  });

  // Bulk Actions
  const handleMarkAllPresent = () => {
    const newMap = { ...attendanceMap };
    classStudents.forEach(student => {
      newMap[student.id] = 'Present';
    });
    setAttendanceMap(newMap);
    toast.success('All students marked Present!');
  };

  const handleReset = () => {
    const newMap = { ...attendanceMap };
    classStudents.forEach(student => {
      newMap[student.id] = 'Present'; // Reset to default Present
    });
    setAttendanceMap(newMap);
    toast.success('Attendance state reset.');
  };

  const handleToggleIndividual = (studentId, status) => {
    setAttendanceMap(prev => ({
      ...prev,
      [studentId]: status
    }));
  };

  const handleSaveSubmit = () => {
    saveDailyAttendance(selectedDate, attendanceMap);
    
    // Find all absent students in active class
    const absents = classStudents.filter(student => attendanceMap[student.id] === 'Absent');
    
    if (absents.length > 0) {
      setAbsentStudentsForWhatsapp(absents);
      setNotifiedStudents({});
      setIsWhatsappModalOpen(true);
    }
  };

  const getWhatsappMessage = (student) => {
    if (languagePreference === 'gujarati') {
      return `પ્રિય વાલી, આપને જણાવવાનું કે આપનો બાળક ${student.name} આજે વર્ગખંડ ${student.class} માં ગેરહાજર (Absent) છે. કૃપા કરીને શાળાનો સંપર્ક કરશો અથવા ગેરહાજરીનું કારણ જણાવશો. - EduCore ERP`;
    }
    return `Dear Parent, this is to inform you that your child, ${student.name}, is ABSENT from Class ${student.class} today. Please submit a leave note or contact the administrator. - EduCore Pro ERP`;
  };

  const handleSendWhatsapp = (student) => {
    const message = getWhatsappMessage(student);
    const whatsappUrl = `https://api.whatsapp.com/send?phone=${student.parentPhone}&text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
    
    // Check off student
    setNotifiedStudents(prev => ({
      ...prev,
      [student.id]: true
    }));
    toast.success(`WhatsApp alert triggered for ${student.name}'s parent.`);
  };

  // Recharts Dashboard Data
  const pieData = [
    { name: 'Present', value: presentCount, color: '#10b981' },
    { name: 'Absent', value: absentCount, color: '#f43f5e' },
    { name: 'Late', value: lateCount, color: '#f59e0b' },
  ];

  const barData = [
    { class: '10-A', rate: 94 },
    { class: '10-B', rate: 88 },
    { class: '11-A', rate: 96 },
    { class: '12-C', rate: 75 },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold dark:text-white md:text-3xl">Smart Bulk Attendance</h1>
          <p className="text-slate-500 dark:text-slate-400">Instantly register class attendance with advanced ERP utilities.</p>
        </div>

        {/* Global Controls */}
        <div className="flex flex-wrap items-center gap-3">
          <select 
            value={selectedClass}
            onChange={(e) => setSelectedClass(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white p-2.5 text-sm outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            <option value="10-A">Class 10-A</option>
            <option value="10-B">Class 10-B</option>
          </select>

          <select 
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white p-2.5 text-sm outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          >
            <option value="Mathematics">Mathematics</option>
            <option value="Physics">Physics</option>
            <option value="Chemistry">Chemistry</option>
            <option value="English">English</option>
          </select>

          <input 
            type="date" 
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white p-2.5 text-sm outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
          />
        </div>
      </div>

      {/* Analytics dashboard widgets */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
        <Card className="flex items-center gap-4">
          <div className="rounded-2xl bg-blue-50 p-3 dark:bg-slate-800"><Users className="h-6 w-6 text-blue-600" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Total Students</p>
            <p className="text-xl font-bold dark:text-white">{totalCount}</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="rounded-2xl bg-emerald-50 p-3 dark:bg-slate-800"><CheckCircle className="h-6 w-6 text-emerald-500" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Present</p>
            <p className="text-xl font-bold text-emerald-500">{presentCount}</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="rounded-2xl bg-rose-50 p-3 dark:bg-slate-800"><XCircle className="h-6 w-6 text-rose-500" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Absent</p>
            <p className="text-xl font-bold text-rose-500">{absentCount}</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="rounded-2xl bg-amber-50 p-3 dark:bg-slate-800"><Clock className="h-6 w-6 text-amber-500" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Late</p>
            <p className="text-xl font-bold text-amber-500">{lateCount}</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="rounded-2xl bg-indigo-50 p-3 dark:bg-slate-800"><Award className="h-6 w-6 text-indigo-600" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase">Daily Ratio</p>
            <p className="text-xl font-bold text-indigo-600 dark:text-indigo-400">{attendancePercentage}%</p>
          </div>
        </Card>
      </div>

      {/* Main Grid: Attendance Sheet and Analytics summaries */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left Side: Bulk Attendance Table Sheets */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-4 md:p-6 space-y-6">
            {/* Bulk Toolbar Actions */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <Button onClick={handleMarkAllPresent} variant="solid" className="bg-emerald-600 hover:bg-emerald-700 shadow-emerald-200/50 shadow-lg text-white font-bold gap-1.5 transition-transform hover:scale-105 active:scale-95">
                  <CheckCircle className="h-4 w-4" /> Mark All Present
                </Button>
                <Button onClick={handleReset} variant="outline" className="gap-1.5">
                  <RotateCcw className="h-4 w-4" /> Reset
                </Button>
              </div>

              <div className="flex items-center gap-3">
                <Button variant="secondary" onClick={handleSaveSubmit}>Save Draft</Button>
                <Button onClick={handleSaveSubmit} className="shadow-lg shadow-blue-500/20 font-bold">Submit Attendance</Button>
              </div>
            </div>

            {/* Sub-Filters and Search */}
            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
              <div className="relative flex-1 max-w-xs">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search student or roll no..."
                  value={searchTerm}
                  onChange={e => setSearchTerm(e.target.value)}
                  className="w-full rounded-xl bg-slate-50 py-2 pl-10 pr-4 text-xs outline-none focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:text-slate-200"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <select 
                  value={statusFilter}
                  onChange={e => setStatusFilter(e.target.value)}
                  className="rounded-xl border border-slate-100 bg-white p-2 text-xs outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
                >
                  <option value="All">All Statuses</option>
                  <option value="Present">Present</option>
                  <option value="Absent">Absent</option>
                  <option value="Late">Late</option>
                </select>

                <button 
                  onClick={() => setSortByRoll(prev => prev === 'asc' ? 'desc' : 'asc')}
                  className="flex items-center gap-1.5 rounded-xl border border-slate-100 bg-white p-2 text-xs font-semibold hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:hover:bg-slate-800"
                >
                  <span>Sort Roll No</span>
                  {sortByRoll === 'asc' ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                </button>
              </div>
            </div>

            {/* Smart Table Sheet */}
            <div className="overflow-x-auto border-t border-slate-50 pt-4 dark:border-slate-800">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:bg-slate-800/40">
                  <tr>
                    <th className="px-4 py-3">Roll No</th>
                    <th className="px-4 py-3">Student Name</th>
                    <th className="px-4 py-3">Last Active</th>
                    <th className="px-4 py-3">Overall Ratio</th>
                    <th className="px-4 py-3 text-right">Register Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  <AnimatePresence>
                    {filteredStudents.map(student => {
                      const currentStatus = attendanceMap[student.id] || 'Present';
                      return (
                        <motion.tr 
                          key={student.id}
                          layout
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="hover:bg-slate-50/50 dark:hover:bg-slate-800/30 transition-colors"
                        >
                          <td className="px-4 py-4 text-xs font-bold text-slate-400">{student.rollNo}</td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-3">
                              <img src={student.avatar} alt="avatar" className="h-7 w-7 rounded-full bg-slate-100 border border-slate-200/50" />
                              <div>
                                <p className="text-xs font-bold text-slate-800 dark:text-slate-100">{student.name}</p>
                                <p className="text-[10px] text-slate-400">Class {student.class}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-xs text-slate-500 font-semibold">{student.lastAttendance}</td>
                          <td className="px-4 py-4">
                            <div className="flex items-center gap-2">
                              <div className="h-1.5 w-16 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                                <div className="h-full bg-indigo-500" style={{ width: `${student.attendancePercentage}%` }} />
                              </div>
                              <span className="text-xs font-bold text-indigo-600 dark:text-indigo-400">{student.attendancePercentage}%</span>
                            </div>
                          </td>
                          <td className="px-4 py-4 text-right">
                            {/* Attendance Toggle Badges */}
                            <div className="inline-flex rounded-xl bg-slate-100/80 p-0.5 dark:bg-slate-800">
                              {['Present', 'Late', 'Absent'].map(st => (
                                <button
                                  key={st}
                                  type="button"
                                  onClick={() => handleToggleIndividual(student.id, st)}
                                  className={`rounded-lg px-2.5 py-1 text-[10px] font-bold transition-all ${
                                    currentStatus === st
                                      ? st === 'Present' ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20'
                                        : st === 'Late' ? 'bg-amber-500 text-white shadow-md shadow-amber-500/20'
                                        : 'bg-rose-500 text-white shadow-md shadow-rose-500/20'
                                      : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-200'
                                  }`}
                                >
                                  {st}
                                </button>
                              ))}
                            </div>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </AnimatePresence>
                </tbody>
              </table>

              {filteredStudents.length === 0 && (
                <div className="flex flex-col items-center justify-center p-12 text-center text-slate-400">
                  <RotateCcw className="h-8 w-8 text-slate-300 mb-2" />
                  <p className="text-xs font-semibold">No students matching the criteria found.</p>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Right Side: Live Summaries and Recharts Charts */}
        <div className="space-y-6">
          {/* Live Attendance Ratio Panel */}
          <Card className="p-6 text-center space-y-4">
            <h3 className="text-sm font-bold dark:text-white">Live Summary Ring</h3>
            <div className="flex justify-center h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    innerRadius={50}
                    outerRadius={65}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Data legends */}
            <div className="grid grid-cols-3 gap-2 border-t border-slate-50 pt-4 dark:border-slate-800 text-xs font-bold">
              <div className="text-center">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-500 mr-1.5" />
                <p className="text-slate-400 font-semibold text-[10px]">Present</p>
                <p className="text-emerald-500 mt-0.5">{presentCount}</p>
              </div>
              <div className="text-center">
                <span className="inline-block h-2 w-2 rounded-full bg-amber-500 mr-1.5" />
                <p className="text-slate-400 font-semibold text-[10px]">Late</p>
                <p className="text-amber-500 mt-0.5">{lateCount}</p>
              </div>
              <div className="text-center">
                <span className="inline-block h-2 w-2 rounded-full bg-rose-500 mr-1.5" />
                <p className="text-slate-400 font-semibold text-[10px]">Absent</p>
                <p className="text-rose-500 mt-0.5">{absentCount}</p>
              </div>
            </div>
          </Card>

          {/* Class-wise comparative charts */}
          <Card className="p-6">
            <h3 className="text-sm font-bold dark:text-white mb-4">Class-wise Average Rate</h3>
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={barData}>
                  <XAxis dataKey="class" axisLine={false} tickLine={false} tick={{ fontSize: 10 }} />
                  <YAxis axisLine={false} tickLine={false} domain={[0, 100]} width={20} tick={{ fontSize: 9 }} />
                  <Tooltip />
                  <Bar dataKey="rate" fill="#818cf8" radius={[4, 4, 0, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>
      </div>

      {/* WhatsApp Alerts Dispatcher Modal */}
      <Modal
        isOpen={isWhatsappModalOpen}
        onClose={() => setIsWhatsappModalOpen(false)}
        title=""
        className="max-w-xl bg-white p-0 dark:bg-slate-900 border-none shadow-2xl overflow-hidden rounded-[2.5rem]"
      >
        <div className="p-6 md:p-8 space-y-6 text-left">
          {/* Title Area */}
          <div className="flex items-center gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-450 shadow-md">
              <MessageCircle className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-lg font-black tracking-tight text-slate-800 dark:text-white">
                Parent WhatsApp Alert Dispatcher
              </h3>
              <p className="text-[10px] text-slate-400 dark:text-slate-500 font-extrabold uppercase tracking-wider mt-0.5">
                Absent Notification Suite
              </p>
            </div>
          </div>

          {/* Language selection card */}
          <div className="flex items-center justify-between bg-slate-50 dark:bg-slate-950 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-850">
            <div>
              <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Alert Language Preference</p>
              <p className="text-[10px] text-slate-400 font-semibold mt-0.5">Choose Gujarati or English templates</p>
            </div>
            <div className="inline-flex rounded-xl bg-slate-200/60 p-0.5 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setLanguagePreference('gujarati')}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-black transition-all cursor-pointer ${
                  languagePreference === 'gujarati'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-750 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                ગુજરાતી
              </button>
              <button
                type="button"
                onClick={() => setLanguagePreference('english')}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-black transition-all cursor-pointer ${
                  languagePreference === 'english'
                    ? 'bg-emerald-600 text-white shadow-sm'
                    : 'text-slate-500 hover:text-slate-750 dark:text-slate-400 dark:hover:text-white'
                }`}
              >
                English
              </button>
            </div>
          </div>

          {/* Student Alerts List */}
          <div className="space-y-3.5 max-h-[300px] overflow-y-auto pr-1">
            <h4 className="text-[10px] font-black uppercase tracking-wider text-slate-400 dark:text-slate-500">
              Absent Students ({absentStudentsForWhatsapp.length})
            </h4>

            {absentStudentsForWhatsapp.map(student => {
              const isNotified = notifiedStudents[student.id];
              return (
                <div
                  key={student.id}
                  className="flex flex-col md:flex-row md:items-center justify-between p-4 rounded-2xl border border-slate-100 bg-white dark:border-slate-850 dark:bg-slate-900/30 gap-4"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={student.avatar}
                      alt="avatar"
                      className="h-10 w-10 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200/50"
                    />
                    <div>
                      <div className="flex items-center gap-1.5">
                        <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{student.name}</p>
                        <span className="text-[9px] font-extrabold uppercase px-1.5 py-0.5 rounded bg-rose-50 text-rose-500 dark:bg-rose-950/20 dark:text-rose-450 border border-rose-100/20">
                          Absent
                        </span>
                      </div>
                      <p className="text-[10px] font-semibold text-slate-450 mt-1">
                        Parent: <span className="font-bold text-slate-600 dark:text-slate-350">{student.parentName}</span> ({student.parentPhone})
                      </p>
                    </div>
                  </div>

                  {/* Trigger buttons */}
                  <div className="flex items-center justify-end">
                    {isNotified ? (
                      <span className="inline-flex items-center gap-1 rounded-xl bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-450 border border-emerald-100/30">
                        <Check className="h-4 w-4" /> Msg Dispatched
                      </span>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleSendWhatsapp(student)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white hover:bg-emerald-700 active:scale-95 transition-all shadow-md shadow-emerald-500/10 cursor-pointer"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" />
                        <span>Send WhatsApp</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Footer warning */}
          <div className="border-t border-slate-100 pt-4 dark:border-slate-800 text-[10px] text-slate-450 leading-relaxed font-semibold">
            ⚠️ <span className="font-extrabold text-slate-600 dark:text-slate-300">Browser Alert:</span> Clicking "Send WhatsApp" opens WhatsApp web or the application tab. Verify that your browser has popups enabled for this institutional portal.
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default TeacherAttendance;
