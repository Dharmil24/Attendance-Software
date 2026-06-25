import React, { useState, useMemo } from 'react';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  ChevronLeft, 
  ChevronRight, 
  Plus, 
  ShieldCheck, 
  Search,
  BookOpen,
  Filter,
  Monitor
} from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { timetableData, teachersList } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import Modal from '../components/common/Modal';
import toast from 'react-hot-toast';

const TimetablePage = ({ title = "Timetable Management" }) => {
  const { user } = useAuth();
  const [viewMode, setViewMode] = useState('class'); // 'class' or 'master'
  const [searchQuery, setSearchQuery] = useState('');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingCell, setEditingCell] = useState(null);
  const [editFormData, setEditFormData] = useState({ sub: '', t: '', room: '' });

  const handleCellClick = (data, cellId) => {
    if (user?.role !== 'principal' || !data) return;
    setEditingCell(cellId);
    setEditFormData({
      sub: data.sub || '',
      t: data.t || '',
      room: data.room || ''
    });
    setIsEditModalOpen(true);
  };

  const saveTimetableChange = (e) => {
    e.preventDefault();
    toast.success('Timetable cell updated!');
    setIsEditModalOpen(false);
  };
  
  const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  const classes = ['10-A', '10-B', '11-A', '11-B', '12-A', '12-B'];

  // Professional Diverse Schedule Data
  const masterSchedule = useMemo(() => [
    { 
      time: '08:00 - 09:00', 
      '10-A': { sub: 'Math', t: 'Miller', room: '101' }, 
      '10-B': { sub: 'English', t: 'Moore', room: '102' }, 
      '11-A': { sub: 'Physics', t: 'Taylor', room: '201' }, 
      '11-B': { sub: 'Chemistry', t: 'Wilson', room: '202' }, 
      '12-A': { sub: 'Biology', t: 'Davis', room: '301' }, 
      '12-B': { sub: 'History', t: 'Brown', room: '302' }
    },
    { 
      time: '09:00 - 10:00', 
      '10-A': { sub: 'Physics', t: 'Taylor', room: '201' }, 
      '10-B': { sub: 'Math', t: 'Miller', room: '101' }, 
      '11-A': { sub: 'Biology', t: 'Davis', room: '301' }, 
      '11-B': { sub: 'English', t: 'Moore', room: '102' }, 
      '12-A': { sub: 'Chemistry', t: 'Wilson', room: '202' }, 
      '12-B': { sub: 'Math', t: 'Garcia', room: '303' }
    },
    { 
      time: '10:00 - 10:30', isBreak: true, label: 'MORNING ASSEMBLY & BREAK' 
    },
    { 
      time: '10:30 - 11:30', 
      '10-A': { sub: 'History', t: 'Brown', room: '302' }, 
      '10-B': { sub: 'Physics', t: 'Taylor', room: '201' }, 
      '11-A': { sub: 'Math', t: 'Miller', room: '101' }, 
      '11-B': { sub: 'Biology', t: 'Davis', room: '301' }, 
      '12-A': { sub: 'English', t: 'Moore', room: '102' }, 
      '12-B': { sub: 'Chemistry', t: 'Wilson', room: '202' }
    },
  ], []);

  const [selectedClass, setSelectedClass] = useState(classes[0]);

  // Filter functionality for Principal to find a teacher
  const highlightedCells = useMemo(() => {
    if (!searchQuery) return [];
    const results = [];
    masterSchedule.forEach((row, rowIndex) => {
      if (row.isBreak) return;
      classes.forEach(cls => {
        if (row[cls]?.t.toLowerCase().includes(searchQuery.toLowerCase()) || 
            row[cls]?.sub.toLowerCase().includes(searchQuery.toLowerCase())) {
          results.push(`${rowIndex}-${cls}`);
        }
      });
    });
    return results;
  }, [searchQuery, masterSchedule]);

  return (
    <div className="space-y-8 pb-12">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <div>
          <div className="flex items-center gap-2 text-blue-600 font-bold text-xs uppercase tracking-widest mb-2">
            <Monitor className="h-4 w-4" /> Academic Operations
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white md:text-4xl">
            {user?.role === 'principal' ? 'Institutional Master Schedule' : 'My Academic Calendar'}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 mt-2">
            Comprehensive oversight of classroom allocations and faculty distribution.
          </p>
        </div>
        
        {user?.role === 'principal' && (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input 
                type="text" 
                placeholder="Find teacher or subject..." 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 rounded-2xl bg-white border border-slate-200 py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-4 focus:ring-blue-500/10 dark:bg-slate-900 dark:border-slate-800 dark:text-white"
              />
            </div>
            <div className="flex bg-slate-100 p-1.5 rounded-2xl dark:bg-slate-800">
              <button 
                onClick={() => setViewMode('class')}
                className={`px-6 py-2 text-xs font-bold rounded-xl transition-all ${viewMode === 'class' ? 'bg-white text-blue-600 shadow-sm dark:bg-slate-700 dark:text-white' : 'text-slate-500 hover:text-slate-700'}`}
              >
                By Class
              </button>
              <button 
                onClick={() => setViewMode('master')}
                className={`px-6 py-2 text-xs font-bold rounded-xl transition-all ${viewMode === 'master' ? 'bg-white text-blue-600 shadow-sm dark:bg-slate-700 dark:text-white' : 'text-slate-500 hover:text-slate-700'}`}
              >
                Master Matrix
              </button>
            </div>
          </div>
        )}
      </div>

      {user?.role === 'principal' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="flex items-center gap-4 border-l-4 border-l-blue-500">
            <div className="p-3 bg-blue-50 rounded-2xl dark:bg-blue-900/20"><User className="h-6 w-6 text-blue-600" /></div>
            <div><p className="text-sm font-bold text-slate-900 dark:text-white">Active Teachers</p><p className="text-xs text-slate-500">85 Currently in Sessions</p></div>
          </Card>
          <Card className="flex items-center gap-4 border-l-4 border-l-emerald-500">
            <div className="p-3 bg-emerald-50 rounded-2xl dark:bg-emerald-900/20"><ShieldCheck className="h-6 w-6 text-emerald-600" /></div>
            <div><p className="text-sm font-bold text-slate-900 dark:text-white">Conflict Analysis</p><p className="text-xs text-slate-500">100% Conflict-Free Schedule</p></div>
          </Card>
          <Card className="flex items-center gap-4 border-l-4 border-l-amber-500">
            <div className="p-3 bg-amber-50 rounded-2xl dark:bg-amber-900/20"><BookOpen className="h-6 w-6 text-amber-600" /></div>
            <div><p className="text-sm font-bold text-slate-900 dark:text-white">Room Utilization</p><p className="text-xs text-slate-500">92% Space Optimization</p></div>
          </Card>
        </div>
      )}

      {user?.role === 'principal' && viewMode === 'class' && (
        <div className="flex flex-wrap items-center gap-3">
          {classes.map(cls => (
            <button 
              key={cls}
              onClick={() => setSelectedClass(cls)}
              className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all border ${
                selectedClass === cls 
                ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-200 dark:shadow-none" 
                : "bg-white text-slate-600 border-slate-100 hover:border-blue-500 dark:bg-slate-900 dark:border-slate-800 dark:text-slate-400"
              }`}
            >
              Class {cls}
            </button>
          ))}
        </div>
      )}

      <Card className="p-0 overflow-hidden border-slate-100 dark:border-slate-800">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px]">
            <thead>
              <tr className="bg-slate-50/50 dark:bg-slate-800/30">
                <th className="p-6 text-left text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800">Time Segment</th>
                {(user?.role === 'principal' && viewMode === 'master') ? (
                  classes.map(cls => <th key={cls} className="p-6 text-left text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800">Std {cls}</th>)
                ) : (
                  days.map(day => <th key={day} className="p-6 text-left text-xs font-bold text-slate-400 uppercase tracking-widest border-b border-slate-100 dark:border-slate-800">{day}</th>)
                )}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {/* MASTER MATRIX FOR PRINCIPAL */}
              {user?.role === 'principal' && viewMode === 'master' && masterSchedule.map((row, i) => (
                <tr key={i} className="group">
                  <td className="p-6 bg-slate-50/20 dark:bg-slate-800/10">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-white shadow-sm flex items-center justify-center dark:bg-slate-900">
                        <Clock className="h-5 w-5 text-blue-500" />
                      </div>
                      <span className="text-sm font-extrabold text-slate-900 dark:text-white">{row.time}</span>
                    </div>
                  </td>
                  
                  {row.isBreak ? (
                    <td colSpan={classes.length} className="p-4">
                      <div className="bg-amber-50/50 border border-amber-100 rounded-3xl p-4 text-center dark:bg-amber-900/10 dark:border-amber-900/20">
                        <span className="text-xs font-black text-amber-600 uppercase tracking-[0.3em]">{row.label}</span>
                      </div>
                    </td>
                  ) : (
                    classes.map((key, j) => {
                      const data = row[key];
                      const isHighlighted = highlightedCells.includes(`${i}-${key}`);
                      
                      return (
                        <td key={j} className="p-3">
                          <div 
                            onClick={() => handleCellClick(data, `${i}-${key}`)}
                            className={`p-4 rounded-3xl transition-all border cursor-pointer ${
                              isHighlighted 
                              ? "bg-blue-600 border-blue-600 text-white shadow-xl scale-105" 
                              : "bg-white border-slate-100 group-hover:border-slate-200 dark:bg-slate-900 dark:border-slate-800"
                            }`}
                          >
                            <div className="flex justify-between items-start mb-2">
                              <span className={`text-[10px] font-black uppercase tracking-tighter ${isHighlighted ? "text-blue-100" : "text-blue-600"}`}>
                                {data?.sub}
                              </span>
                              <div className={`p-1 rounded-lg ${isHighlighted ? "bg-white/20" : "bg-slate-50 dark:bg-slate-800"}`}>
                                <MapPin className={`h-3 w-3 ${isHighlighted ? "text-white" : "text-slate-400"}`} />
                              </div>
                            </div>
                            <p className={`text-sm font-bold truncate ${isHighlighted ? "text-white" : "text-slate-900 dark:text-white"}`}>
                              Prof. {data?.t}
                            </p>
                            <p className={`text-[10px] font-medium mt-1 ${isHighlighted ? "text-blue-100" : "text-slate-400"}`}>
                              Room {data?.room}
                            </p>
                          </div>
                        </td>
                      );
                    })
                  )}
                </tr>
              ))}

              {/* WEEKLY SCHEDULE FOR TEACHER */}
              {user?.role === 'teacher' && [
                {
                  time: '08:00 - 09:00',
                  mon: { class: '10-A', room: '101' },
                  tue: { class: '12-B', room: '302' },
                  wed: { class: '11-A', room: '201' },
                  thu: { class: '10-A', room: '101' },
                  fri: null
                },
                {
                  time: '09:00 - 10:00',
                  mon: { class: '11-B', room: '202' },
                  tue: { class: '10-A', room: '101' },
                  wed: null,
                  thu: { class: '12-B', room: '302' },
                  fri: { class: '11-A', room: '201' }
                },
                {
                  time: '10:00 - 10:30',
                  isBreak: true,
                  label: 'MORNING ASSEMBLY & BREAK'
                },
                {
                  time: '10:30 - 11:30',
                  mon: null,
                  tue: { class: '11-B', room: '202' },
                  wed: { class: '12-A', room: '301' },
                  thu: null,
                  fri: { class: '10-B', room: '102' }
                }
              ].map((row, i) => (
                <tr key={i} className="group">
                  <td className="p-6 bg-slate-50/20 dark:bg-slate-800/10">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-white shadow-sm flex items-center justify-center dark:bg-slate-900">
                        <Clock className="h-5 w-5 text-blue-500" />
                      </div>
                      <span className="text-sm font-extrabold text-slate-900 dark:text-white">{row.time}</span>
                    </div>
                  </td>
                  
                  {row.isBreak ? (
                    <td colSpan={5} className="p-4">
                      <div className="bg-amber-50/50 border border-amber-100 rounded-3xl p-4 text-center dark:bg-amber-900/10 dark:border-amber-900/20">
                        <span className="text-xs font-black text-amber-600 uppercase tracking-[0.3em]">{row.label}</span>
                      </div>
                    </td>
                  ) : (
                    ['mon', 'tue', 'wed', 'thu', 'fri'].map((dayKey, j) => {
                      const data = row[dayKey];
                      return (
                        <td key={j} className="p-3">
                          {data ? (
                            <div className="p-4 rounded-3xl transition-all border bg-white border-slate-100 dark:bg-slate-900 dark:border-slate-800">
                              <div className="flex justify-between items-start mb-2">
                                <span className="text-[10px] font-black uppercase tracking-tighter text-blue-600">
                                  Class {data.class}
                                </span>
                                <div className="p-1 rounded-lg bg-slate-50 dark:bg-slate-800">
                                  <MapPin className="h-3 w-3 text-slate-400" />
                                </div>
                              </div>
                              <p className="text-[10px] font-medium text-slate-400 mt-1">
                                Room {data.room}
                              </p>
                            </div>
                          ) : (
                            <div className="p-4 rounded-3xl border border-dashed border-slate-200 bg-slate-50/50 flex items-center justify-center h-full min-h-[80px] dark:border-slate-800 dark:bg-slate-800/20">
                              <span className="text-xs font-semibold text-slate-400">Free Period</span>
                            </div>
                          )}
                        </td>
                      );
                    })
                  )}
                </tr>
              ))}

              {/* WEEKLY SCHEDULE FOR STUDENT AND PRINCIPAL(CLASS VIEW) */}
              {((user?.role === 'principal' && viewMode === 'class') || user?.role === 'student') && timetableData.map((row, i) => (
                <tr key={i} className="group">
                  <td className="p-6 bg-slate-50/20 dark:bg-slate-800/10">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-xl bg-white shadow-sm flex items-center justify-center dark:bg-slate-900">
                        <Clock className="h-5 w-5 text-blue-500" />
                      </div>
                      <span className="text-sm font-extrabold text-slate-900 dark:text-white">{row.time}</span>
                    </div>
                  </td>
                  
                  {row.mon === 'Break' ? (
                    <td colSpan={5} className="p-4">
                      <div className="bg-amber-50/50 border border-amber-100 rounded-3xl p-4 text-center dark:bg-amber-900/10 dark:border-amber-900/20">
                        <span className="text-xs font-black text-amber-600 uppercase tracking-[0.3em]">MORNING ASSEMBLY & BREAK</span>
                      </div>
                    </td>
                  ) : (
                    ['mon', 'tue', 'wed', 'thu', 'fri'].map((dayKey, j) => {
                      const data = row[dayKey];
                      return (
                        <td key={j} className="p-3">
                          <div className="p-4 rounded-3xl transition-all border bg-white border-slate-100 dark:bg-slate-900 dark:border-slate-800">
                            <span className="text-xs font-black uppercase tracking-tighter text-blue-600">
                              {data}
                            </span>
                          </div>
                        </td>
                      );
                    })
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      
      {user?.role === 'principal' && (
        <div className="flex justify-center gap-4">
           <Button variant="outline" className="rounded-2xl px-8" onClick={() => toast.success('Optimizing Schedule...')}>Auto-Optimize Schedule</Button>
           <Button className="rounded-2xl px-8 shadow-xl shadow-blue-200 dark:shadow-none">Generate Deployment Report</Button>
        </div>
      )}

      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Modify Timetable Slot">
        <form onSubmit={saveTimetableChange} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Subject Name</label>
            <input 
              className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
              value={editFormData.sub}
              onChange={e => setEditFormData({...editFormData, sub: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Assigned Teacher</label>
            <input 
              className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
              value={editFormData.t}
              onChange={e => setEditFormData({...editFormData, t: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Room Number</label>
            <input 
              className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
              value={editFormData.room}
              onChange={e => setEditFormData({...editFormData, room: e.target.value})}
            />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" type="button" onClick={() => setIsEditModalOpen(false)}>Cancel</Button>
            <Button type="submit">Update Allocation</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default TimetablePage;
