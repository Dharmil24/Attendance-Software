import React, { useState } from 'react';
import { Plus, Search, Filter, MoreVertical, Edit2, Trash2, Mail, Phone, Save } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import { teachersList as initialTeachers } from '../data/mockData';
import toast from 'react-hot-toast';

const PrincipalTeachers = () => {
  const [teachers, setTeachers] = useState(initialTeachers);
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTeacher, setEditingTeacher] = useState(null);
  const [formData, setFormData] = useState({ name: '', subject: '', experience: '', classes: '' });

  const filteredTeachers = teachers.filter(t => 
    t.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    t.subject.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddOrEdit = (e) => {
    e.preventDefault();
    if (editingTeacher) {
      setTeachers(teachers.map(t => t.id === editingTeacher.id ? { 
        ...t, 
        name: formData.name, 
        subject: formData.subject, 
        experience: formData.experience,
        classes: formData.classes.split(',').map(c => c.trim())
      } : t));
      toast.success('Teacher updated successfully');
    } else {
      const newTeacher = {
        id: teachers.length + 1,
        name: formData.name,
        subject: formData.subject,
        experience: formData.experience,
        classes: formData.classes.split(',').map(c => c.trim())
      };
      setTeachers([...teachers, newTeacher]);
      toast.success('New teacher added');
    }
    setIsModalOpen(false);
    setEditingTeacher(null);
    setFormData({ name: '', subject: '', experience: '', classes: '' });
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this teacher?')) {
      setTeachers(teachers.filter(t => t.id !== id));
      toast.error('Teacher deleted');
    }
  };

  const openEditModal = (teacher) => {
    setEditingTeacher(teacher);
    setFormData({ 
      name: teacher.name, 
      subject: teacher.subject, 
      experience: teacher.experience, 
      classes: teacher.classes.join(', ') 
    });
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold dark:text-white">Teachers Management</h1>
          <p className="text-slate-500 dark:text-slate-400">View and manage all faculty members.</p>
        </div>
        <Button className="gap-2" onClick={() => { setEditingTeacher(null); setFormData({ name: '', subject: '', experience: '', classes: '' }); setIsModalOpen(true); }}>
          <Plus className="h-4 w-4" /> Add New Teacher
        </Button>
      </div>

      <Card className="p-0 overflow-hidden">
        <div className="flex flex-col gap-4 border-b border-slate-100 p-4 dark:border-slate-800 md:flex-row md:items-center md:justify-between">
          <div className="relative w-full max-w-sm">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by name or subject..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl bg-slate-50 py-2 pl-10 pr-4 text-sm outline-none transition-all focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:text-slate-200"
            />
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2" onClick={() => toast('Filter feature coming soon!')}>
              <Filter className="h-4 w-4" /> Filter
            </Button>
            <Button variant="outline" size="sm" onClick={() => toast.success('Exporting teachers list...')}>Export CSV</Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:bg-slate-800/50 dark:text-slate-400">
              <tr>
                <th className="px-6 py-4">Teacher Name</th>
                <th className="px-6 py-4">Subject</th>
                <th className="px-6 py-4">Classes</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {filteredTeachers.map((teacher) => (
                <tr key={teacher.id} className="group hover:bg-slate-50 dark:hover:bg-slate-800/50">
                  <td className="whitespace-nowrap px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img 
                        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${teacher.name}`} 
                        alt="" 
                        className="h-10 w-10 rounded-xl object-cover ring-2 ring-slate-100 dark:ring-slate-800"
                      />
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-slate-100">{teacher.name}</p>
                        <p className="text-xs text-slate-500 italic">ID: EMP-10{teacher.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-blue-50 px-2.5 py-0.5 text-xs font-medium text-blue-600 dark:bg-blue-900/20 dark:text-blue-400">
                      {teacher.subject}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex flex-wrap gap-1">
                      {teacher.classes.map((cls, idx) => (
                        <span key={idx} className="text-xs text-slate-600 dark:text-slate-400">
                          {cls}{idx < teacher.classes.length - 1 ? ', ' : ''}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => openEditModal(teacher)} className="rounded-lg p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20">
                        <Edit2 className="h-4 w-4" />
                      </button>
                      <button onClick={() => handleDelete(teacher.id)} className="rounded-lg p-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      <Modal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        title={editingTeacher ? 'Edit Teacher' : 'Add New Teacher'}
      >
        <form onSubmit={handleAddOrEdit} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium dark:text-slate-300">Full Name</label>
            <input 
              required
              className="w-full rounded-xl border border-slate-200 p-3 dark:bg-slate-800 dark:border-slate-700 dark:text-white outline-none focus:ring-2 focus:ring-blue-500/20"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium dark:text-slate-300">Subject</label>
            <input 
              required
              className="w-full rounded-xl border border-slate-200 p-3 dark:bg-slate-800 dark:border-slate-700 dark:text-white outline-none focus:ring-2 focus:ring-blue-500/20"
              value={formData.subject}
              onChange={e => setFormData({...formData, subject: e.target.value})}
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium dark:text-slate-300">Classes (comma separated)</label>
            <input 
              required
              placeholder="e.g. 10-A, 12-B"
              className="w-full rounded-xl border border-slate-200 p-3 dark:bg-slate-800 dark:border-slate-700 dark:text-white outline-none focus:ring-2 focus:ring-blue-500/20"
              value={formData.classes}
              onChange={e => setFormData({...formData, classes: e.target.value})}
            />
          </div>
          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" type="button" onClick={() => setIsModalOpen(false)}>Cancel</Button>
            <Button type="submit" className="gap-2">
              <Save className="h-4 w-4" /> {editingTeacher ? 'Save Changes' : 'Add Teacher'}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default PrincipalTeachers;
