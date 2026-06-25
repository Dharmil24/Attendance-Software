import React, { useState, useMemo } from 'react';
import { 
  ClipboardCheck, 
  Plus, 
  Search, 
  Trophy, 
  TrendingUp, 
  Edit3, 
  ChevronLeft, 
  School, 
  Users, 
  ArrowRight,
  FileText,
  BarChart2
} from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import { studentsList } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const WeeklyTests = ({ role = 'teacher' }) => {
  const { user } = useAuth();
  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(user?.subjects?.[0] || 'Mathematics');
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingScore, setEditingScore] = useState(null);
  const [formData, setFormData] = useState({ name: '', score: '' });

  const classes = [...new Set(studentsList.map(s => s.class))];
  
  const filteredStudents = useMemo(() => {
    if (!selectedClass) return [];
    return studentsList.filter(s => s.class === selectedClass);
  }, [selectedClass]);

  const [marks, setMarks] = useState(() =>
    studentsList.reduce((acc, s) => ({ ...acc, [s.id]: Math.floor(Math.random() * 20) + 80 }), {})
  );

  const handleEditMark = (student) => {
    setEditingScore(student);
    setFormData({ name: student.name, score: marks[student.id] });
    setIsEditModalOpen(true);
  };

  const saveMark = (e) => {
    e.preventDefault();
    if (editingScore) {
      setMarks({ ...marks, [editingScore.id]: formData.score });
      toast.success('Test score updated!');
    } else {
      // Simulate adding a new manual entry
      const newId = `new-${Date.now()}`;
      setMarks({ ...marks, [newId]: formData.score });
      // In a real app, we'd add to studentsList. For mock, we just show toast.
      toast.success('New test record added!');
    }
    setIsEditModalOpen(false);
  };

  if (!selectedClass && user?.role === 'principal') {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold dark:text-white md:text-3xl">Academic Performance</h1>
          <p className="text-slate-500 dark:text-slate-400">Select a standard to manage weekly test scores and analytics.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {classes.map((cls) => (
            <Card 
              key={cls} 
              className="group cursor-pointer p-6 hover:border-indigo-500 transition-all hover:shadow-xl border-slate-100 dark:border-slate-800"
              onClick={() => setSelectedClass(cls)}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="rounded-2xl bg-indigo-50 p-3 dark:bg-indigo-900/20">
                  <BarChart2 className="h-6 w-6 text-indigo-600" />
                </div>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Performance</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Class {cls}</h3>
              <div className="mt-6 flex items-center justify-between">
                <div className="flex flex-col">
                  <span className="text-xs text-slate-400 font-bold uppercase">Avg. Score</span>
                  <span className="text-lg font-bold text-emerald-600">84.5%</span>
                </div>
                <div className="rounded-full bg-slate-50 p-2 text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all">
                  <ArrowRight className="h-4 w-4" />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="flex items-center gap-4">
          {user?.role === 'principal' && (
            <button 
              onClick={() => setSelectedClass(null)}
              className="rounded-xl border border-slate-200 p-2 hover:bg-slate-100 dark:border-slate-800 dark:hover:bg-slate-800 transition-colors"
            >
              <ChevronLeft className="h-5 w-5 text-slate-600" />
            </button>
          )}
          <div>
            <h1 className="text-2xl font-bold dark:text-white">
              {user?.role === 'principal' ? `Class ${selectedClass} Tests` : 'Weekly Test Management'}
            </h1>
            <p className="text-slate-500 dark:text-slate-400">Score entry and performance tracking.</p>
          </div>
        </div>
        <div className="flex gap-3">
          <select 
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white font-bold"
          >
            {role === 'teacher' ? (
              user?.subjects?.map(sub => <option key={sub} value={sub}>{sub}</option>)
            ) : (
              ['Mathematics', 'Physics', 'English'].map(sub => <option key={sub} value={sub}>{sub}</option>)
            )}
          </select>
          <Button className="gap-2" onClick={() => { setEditingScore(null); setFormData({ name: '', score: '' }); setIsEditModalOpen(true); }}>
            <Plus className="h-4 w-4" /> Add New Entry
          </Button>
          <Button variant="outline" className="gap-2" onClick={() => toast.success('New report generated!')}>
            <FileText className="h-4 w-4" /> Export Report
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <Card className="flex items-center gap-4 bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-800">
          <div className="rounded-xl bg-blue-600 p-2 text-white"><Trophy className="h-5 w-5" /></div>
          <div><p className="text-xs text-blue-600 font-bold uppercase tracking-widest">Subject Avg</p><p className="text-xl font-bold dark:text-white">88.2%</p></div>
        </Card>
        <Card className="flex items-center gap-4 bg-emerald-50 dark:bg-emerald-900/10 border-emerald-100 dark:border-emerald-800">
          <div className="rounded-xl bg-emerald-600 p-2 text-white"><TrendingUp className="h-5 w-5" /></div>
          <div><p className="text-xs text-emerald-600 font-bold uppercase tracking-widest">Pass Rate</p><p className="text-xl font-bold dark:text-white">100%</p></div>
        </Card>
        <Card className="flex items-center gap-4 bg-purple-50 dark:bg-purple-900/20 border-purple-100 dark:border-purple-800">
          <div className="rounded-xl bg-purple-600 p-2 text-white"><ClipboardCheck className="h-5 w-5" /></div>
          <div><p className="text-xs text-purple-600 font-bold uppercase tracking-widest">Tests Done</p><p className="text-xl font-bold dark:text-white">12</p></div>
        </Card>
      </div>

      <Card className="p-0 overflow-hidden border-slate-100 dark:border-slate-800">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <h2 className="font-bold dark:text-white text-lg">Unit Test II Results</h2>
          <span className="text-xs font-black text-slate-400 uppercase tracking-widest">Current Class: {selectedClass || user?.classes?.[0]}</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:bg-slate-800/50 dark:text-slate-400">
              <tr>
                <th className="px-6 py-4">Student</th>
                <th className="px-6 py-4 text-center">Score (100)</th>
                <th className="px-6 py-4 text-center">Status</th>
                <th className="px-6 py-4 text-center">Grade</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {(user?.role === 'principal' ? filteredStudents : studentsList.filter(s => s.class === (user?.classes?.[0]))).map((s) => (
                <tr key={s.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-8 w-8 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600 text-xs font-bold">
                        {s.name.charAt(0)}
                      </div>
                      <span className="font-semibold dark:text-slate-100">{s.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="font-extrabold dark:text-white">{marks[s.id]}</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-600 uppercase tracking-wide">Pass</span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`font-black ${marks[s.id] > 90 ? 'text-emerald-500' : 'text-blue-500'}`}>
                      {marks[s.id] > 90 ? 'A+' : 'A'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => handleEditMark(s)}
                      className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Update Test Score">
        <form onSubmit={saveMark} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Student Name</label>
            <input 
              disabled={!!editingScore} 
              className={`w-full rounded-xl border border-slate-200 p-3 outline-none focus:ring-2 focus:ring-indigo-500/20 dark:bg-slate-800 dark:border-slate-700 dark:text-white ${editingScore ? 'bg-slate-50 text-slate-500 cursor-not-allowed' : ''}`}
              value={formData.name} 
              onChange={e => setFormData({...formData, name: e.target.value})}
              placeholder="Enter student name"
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Score (Out of 100)</label>
            <input 
              type="number"
              className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:ring-2 focus:ring-indigo-500/20 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
              value={formData.score}
              onChange={e => setFormData({...formData, score: e.target.value})}
            />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" type="button" onClick={() => setIsEditModalOpen(false)}>Cancel</Button>
            <Button type="submit">Save Changes</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default WeeklyTests;
