import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit2, 
  Trash2, 
  ChevronLeft, 
  Users, 
  GraduationCap, 
  ArrowRight,
  School
} from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import { studentsList as initialStudents } from '../data/mockData';
import toast from 'react-hot-toast';

const PrincipalStudents = () => {
  const [students, setStudents] = useState(initialStudents);
  const [selectedClass, setSelectedClass] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [formData, setFormData] = useState({ name: '', class: '', rollNo: '', fees: 'Paid' });

  // Get unique classes from student list
  const classes = [...new Set(students.map(s => s.class))];

  const filteredStudents = students.filter(s => 
    s.class === selectedClass && 
    (s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
     s.rollNo.includes(searchTerm) ||
     (s.parentName && s.parentName.toLowerCase().includes(searchTerm.toLowerCase())) ||
     (s.contactNo && s.contactNo.includes(searchTerm)))
  );

  const handleAddOrEdit = (e) => {
    e.preventDefault();
    if (editingStudent) {
      setStudents(students.map(s => s.id === editingStudent.id ? { ...s, ...formData } : s));
      toast.success('Student updated');
    } else {
      const newStudent = { id: students.length + 1, ...formData, attendance: '100%' };
      setStudents([...students, newStudent]);
      toast.success('New student added');
    }
    setIsModalOpen(false);
  };

  if (!selectedClass) {
    return (
      <div className="space-y-8">
        <div>
          <h1 className="text-2xl font-bold dark:text-white md:text-3xl">Students Management</h1>
          <p className="text-slate-500 dark:text-slate-400">Select a standard to view and manage students.</p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {classes.map((cls) => {
            const count = students.filter(s => s.class === cls).length;
            return (
              <Card 
                key={cls} 
                className="group cursor-pointer p-6 hover:border-blue-500 transition-all hover:shadow-xl"
                onClick={() => setSelectedClass(cls)}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="rounded-2xl bg-blue-50 p-3 dark:bg-blue-900/20">
                    <School className="h-6 w-6 text-blue-600" />
                  </div>
                  <span className="text-xs font-bold text-slate-400 uppercase">Standard</span>
                </div>
                <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Class {cls}</h3>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2 text-sm text-slate-500">
                    <Users className="h-4 w-4" />
                    <span>{count} Students</span>
                  </div>
                  <div className="rounded-full bg-slate-50 p-2 text-slate-400 group-hover:bg-blue-600 group-hover:text-white transition-all">
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </Card>
            );
          })}
          
          <Card 
            className="flex flex-col items-center justify-center border-dashed border-2 p-6 hover:bg-slate-50 dark:hover:bg-slate-800/50 cursor-pointer"
            onClick={() => toast('Standard creator coming soon!')}
          >
            <Plus className="h-8 w-8 text-slate-300 mb-2" />
            <p className="text-sm font-bold text-slate-400">Add New Standard</p>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setSelectedClass(null)}
            className="rounded-xl border border-slate-200 p-2 hover:bg-slate-100 dark:border-slate-800 dark:hover:bg-slate-800 transition-colors"
          >
            <ChevronLeft className="h-5 w-5 text-slate-600" />
          </button>
          <div>
            <h1 className="text-2xl font-bold dark:text-white">Class {selectedClass} Students</h1>
            <p className="text-slate-500 dark:text-slate-400">Viewing all students in Standard {selectedClass}</p>
          </div>
        </div>
        <Button className="gap-2" onClick={() => { setEditingStudent(null); setFormData({...formData, class: selectedClass}); setIsModalOpen(true); }}>
          <Plus className="h-4 w-4" /> Add Student to {selectedClass}
        </Button>
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-4 dark:border-slate-800 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by name or roll number..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl bg-slate-50 py-2 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:text-slate-200"
            />
          </div>
          <Button variant="outline" size="sm" onClick={() => toast.success('List exported')}>Export Class List</Button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:bg-slate-800/50 dark:text-slate-400">
              <tr>
                <th className="px-6 py-4">Roll No</th>
                <th className="px-6 py-4">Student Name</th>
                <th className="px-6 py-4">Parent Info</th>
                <th className="px-6 py-4">Attendance</th>
                <th className="px-6 py-4">Fees Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="px-6 py-4 text-sm font-bold text-slate-400">{student.rollNo}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-xl bg-blue-100 flex items-center justify-center text-blue-600 font-bold dark:bg-blue-900/30">
                        {student.name.charAt(0)}
                      </div>
                      <p className="font-semibold text-slate-900 dark:text-slate-100">{student.name}</p>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">{student.parentName || 'N/A'}</span>
                      <span className="text-xs text-slate-500">{student.contactNo || 'N/A'}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-emerald-600">{student.attendance}</td>
                  <td className="px-6 py-4">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase ${
                      student.fees === 'Paid' ? 'bg-emerald-100 text-emerald-600' : 'bg-rose-100 text-rose-600'
                    }`}>
                      {student.fees}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-1">
                      <button onClick={() => { setEditingStudent(student); setFormData(student); setIsModalOpen(true); }} className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"><Edit2 className="h-4 w-4" /></button>
                      <button onClick={() => { setStudents(students.filter(s => s.id !== student.id)); toast.error('Student removed'); }} className="p-2 text-rose-600 hover:bg-rose-50 rounded-lg"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title={editingStudent ? "Edit Student" : "Add Student"}>
        <form onSubmit={handleAddOrEdit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium dark:text-slate-300">Full Name</label>
            <input required className="w-full rounded-xl border border-slate-200 p-3 dark:bg-slate-800 dark:border-slate-700 dark:text-white" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium dark:text-slate-300">Roll No</label>
              <input required className="w-full rounded-xl border border-slate-200 p-3 dark:bg-slate-800 dark:border-slate-700 dark:text-white" value={formData.rollNo} onChange={e => setFormData({...formData, rollNo: e.target.value})} />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium dark:text-slate-300">Fees Status</label>
              <select className="w-full rounded-xl border border-slate-200 p-3 dark:bg-slate-800 dark:border-slate-700 dark:text-white" value={formData.fees} onChange={e => setFormData({...formData, fees: e.target.value})}>
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
                <option value="Due">Due</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit">Save Student</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default PrincipalStudents;
