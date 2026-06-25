import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAssignments } from '../../context/AssignmentContext';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit2, 
  Trash2, 
  Copy, 
  Eye, 
  Grid, 
  List, 
  Clock, 
  CheckCircle, 
  BookOpen, 
  AlertTriangle,
  FolderOpen,
  X
} from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import { motion, AnimatePresence } from 'framer-motion';

const TeacherAssignments = () => {
  const { assignments, deleteAssignment, duplicateAssignment, updateAssignment } = useAssignments();
  const navigate = useNavigate();
  const [viewType, setViewType] = useState('grid'); // 'grid' (Kanban) or 'list' (Table)
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClass, setSelectedClass] = useState('All');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  
  // Get unique filters
  const classes = ['All', ...new Set(assignments.map(a => a.class))];
  const subjects = ['All', ...new Set(assignments.map(a => a.subject))];

  // Filtering Logic
  const filteredAssignments = assignments.filter(a => {
    const matchesSearch = a.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          a.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesClass = selectedClass === 'All' || a.class === selectedClass;
    const matchesSubject = selectedSubject === 'All' || a.subject === selectedSubject;
    const matchesStatus = selectedStatus === 'All' || a.status === selectedStatus;
    return matchesSearch && matchesClass && matchesSubject && matchesStatus;
  });

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900/30';
      case 'medium': return 'bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30';
      default: return 'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/30';
    }
  };

  const togglePublish = (assignment) => {
    const newStatus = assignment.status === 'Published' ? 'Draft' : 'Published';
    updateAssignment(assignment.id, { status: newStatus });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold dark:text-white md:text-3xl">Assignment Manager</h1>
          <p className="text-slate-500 dark:text-slate-400">Design, publish, and monitor class assignments.</p>
        </div>
        <Button className="gap-2" onClick={() => navigate('/teacher/assignments/create')}>
          <Plus className="h-4 w-4" /> Create New Assignment
        </Button>
      </div>

      {/* Filters and Search */}
      <Card className="p-4 md:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search assignments..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:text-slate-200"
            />
          </div>
          
          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-slate-400" />
              <select 
                value={selectedClass} 
                onChange={(e) => setSelectedClass(e.target.value)}
                className="rounded-xl border border-slate-100 bg-white p-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
              >
                {classes.map(c => <option key={c} value={c}>{c === 'All' ? 'All Classes' : `Class ${c}`}</option>)}
              </select>
            </div>

            <select 
              value={selectedSubject} 
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="rounded-xl border border-slate-100 bg-white p-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            >
              {subjects.map(s => <option key={s} value={s}>{s === 'All' ? 'All Subjects' : s}</option>)}
            </select>

            <select 
              value={selectedStatus} 
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="rounded-xl border border-slate-100 bg-white p-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            >
              <option value="All">All Status</option>
              <option value="Published">Published</option>
              <option value="Draft">Draft</option>
            </select>

            {/* View Switcher */}
            <div className="flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800">
              <button 
                onClick={() => setViewType('grid')}
                className={`rounded-lg p-1.5 transition-colors ${viewType === 'grid' ? 'bg-white text-blue-600 shadow dark:bg-slate-700 dark:text-white' : 'text-slate-400'}`}
              >
                <Grid className="h-4 w-4" />
              </button>
              <button 
                onClick={() => setViewType('list')}
                className={`rounded-lg p-1.5 transition-colors ${viewType === 'list' ? 'bg-white text-blue-600 shadow dark:bg-slate-700 dark:text-white' : 'text-slate-400'}`}
              >
                <List className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </Card>

      {/* Grid (Kanban Board) View */}
      {viewType === 'grid' ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Draft Column */}
          <div className="rounded-3xl bg-slate-100/50 p-4 dark:bg-slate-900/40">
            <div className="mb-4 flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
                <h3 className="font-bold text-slate-700 dark:text-slate-300">Drafts</h3>
              </div>
              <span className="rounded-full bg-slate-200 px-2 py-0.5 text-xs font-bold text-slate-600 dark:bg-slate-800 dark:text-slate-400">
                {filteredAssignments.filter(a => a.status === 'Draft').length}
              </span>
            </div>
            
            <div className="space-y-4">
              <AnimatePresence>
                {filteredAssignments.filter(a => a.status === 'Draft').map((assignment) => (
                  <AssignmentCard 
                    key={assignment.id} 
                    assignment={assignment} 
                    onView={() => setSelectedAssignment(assignment)}
                    onPublish={() => togglePublish(assignment)}
                    onDelete={() => deleteAssignment(assignment.id)}
                    onDuplicate={() => duplicateAssignment(assignment.id)}
                    onEdit={() => navigate(`/teacher/assignments/edit/${assignment.id}`)}
                    priorityColor={getPriorityColor(assignment.priority)}
                  />
                ))}
              </AnimatePresence>
              {filteredAssignments.filter(a => a.status === 'Draft').length === 0 && <EmptyState text="No drafts found" />}
            </div>
          </div>

          {/* Published Column */}
          <div className="rounded-3xl bg-slate-100/50 p-4 dark:bg-slate-900/40">
            <div className="mb-4 flex items-center justify-between px-2">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
                <h3 className="font-bold text-slate-700 dark:text-slate-300">Published</h3>
              </div>
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-bold text-emerald-600 dark:bg-slate-800 dark:text-emerald-400">
                {filteredAssignments.filter(a => a.status === 'Published').length}
              </span>
            </div>

            <div className="space-y-4">
              <AnimatePresence>
                {filteredAssignments.filter(a => a.status === 'Published').map((assignment) => (
                  <AssignmentCard 
                    key={assignment.id} 
                    assignment={assignment} 
                    onView={() => setSelectedAssignment(assignment)}
                    onPublish={() => togglePublish(assignment)}
                    onDelete={() => deleteAssignment(assignment.id)}
                    onDuplicate={() => duplicateAssignment(assignment.id)}
                    onEdit={() => navigate(`/teacher/assignments/edit/${assignment.id}`)}
                    priorityColor={getPriorityColor(assignment.priority)}
                  />
                ))}
              </AnimatePresence>
              {filteredAssignments.filter(a => a.status === 'Published').length === 0 && <EmptyState text="No published assignments found" />}
            </div>
          </div>
        </div>
      ) : (
        /* List (Table) View */
        <Card className="p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:bg-slate-800/50 dark:text-slate-400">
                <tr>
                  <th className="px-6 py-4">Title</th>
                  <th className="px-6 py-4">Class</th>
                  <th className="px-6 py-4">Subject</th>
                  <th className="px-6 py-4">Deadline</th>
                  <th className="px-6 py-4">Priority</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {filteredAssignments.map((assignment) => (
                  <tr key={assignment.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50">
                    <td className="px-6 py-4">
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-slate-100">{assignment.title}</p>
                        <p className="text-xs text-slate-400 truncate max-w-xs">{assignment.description}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-semibold">{assignment.class}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-blue-600 dark:text-blue-400">{assignment.subject}</td>
                    <td className="px-6 py-4 text-sm text-slate-500">
                      <div className="flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        <span>{assignment.deadline}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`rounded-full px-2 py-0.5 text-xs font-semibold capitalize border ${getPriorityColor(assignment.priority)}`}>
                        {assignment.priority}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        assignment.status === 'Published' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400' : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400'
                      }`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${assignment.status === 'Published' ? 'bg-emerald-500' : 'bg-slate-400'}`} />
                        {assignment.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-1">
                        <button onClick={() => setSelectedAssignment(assignment)} className="p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg" title="View"><Eye className="h-4 w-4" /></button>
                        <button onClick={() => togglePublish(assignment)} className="p-2 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/20 rounded-lg" title={assignment.status === 'Published' ? 'Unpublish' : 'Publish'}><CheckCircle className="h-4 w-4" /></button>
                        <button onClick={() => duplicateAssignment(assignment.id)} className="p-2 text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/20 rounded-lg" title="Duplicate"><Copy className="h-4 w-4" /></button>
                        <button onClick={() => deleteAssignment(assignment.id)} className="p-2 text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-900/20 rounded-lg" title="Delete"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* Detailed View Modal */}
      <Modal isOpen={!!selectedAssignment} onClose={() => setSelectedAssignment(null)} title="Assignment Details">
        {selectedAssignment && (
          <div className="space-y-6">
            <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
              <div>
                <h3 className="text-xl font-bold dark:text-white">{selectedAssignment.title}</h3>
                <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">{selectedAssignment.subject} • Class {selectedAssignment.class}</p>
              </div>
              <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize border ${getPriorityColor(selectedAssignment.priority)}`}>
                {selectedAssignment.priority} Priority
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Description</h4>
                <p className="mt-1 text-slate-700 dark:text-slate-300">{selectedAssignment.description}</p>
              </div>

              {selectedAssignment.instructions && (
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Instructions</h4>
                  <pre className="mt-1 whitespace-pre-line font-sans text-slate-700 dark:text-slate-300">{selectedAssignment.instructions}</pre>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/50">
                <div>
                  <h4 className="text-xs text-slate-400 font-bold uppercase">Deadline</h4>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">{selectedAssignment.deadline}</p>
                </div>
                <div>
                  <h4 className="text-xs text-slate-400 font-bold uppercase">Total Marks</h4>
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">{selectedAssignment.totalMarks} Marks</p>
                </div>
              </div>

              {selectedAssignment.attachment && (
                <div className="flex items-center justify-between rounded-xl border border-slate-100 p-3 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <FolderOpen className="h-5 w-5 text-blue-500" />
                    <div>
                      <p className="text-sm font-semibold truncate max-w-xs">{selectedAssignment.attachment}</p>
                      <p className="text-xs text-slate-400">Attachment PDF</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => toast.success('Mock download started!')}>Download</Button>
                </div>
              )}
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
              <Button variant="outline" onClick={() => setSelectedAssignment(null)}>Close</Button>
              <Button onClick={() => { setSelectedAssignment(null); navigate('/teacher/assignments/submissions'); }}>View Submissions</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

// Sub-Component for Grid Items (Framer Motion enabled)
const AssignmentCard = ({ assignment, onView, onPublish, onDelete, onDuplicate, priorityColor }) => {
  return (
    <motion.div 
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.2 }}
    >
      <Card className="hover:shadow-md transition-shadow relative overflow-hidden group">
        <div className="flex flex-col gap-4">
          <div className="flex items-start justify-between">
            <div>
              <span className={`inline-block rounded px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                assignment.status === 'Published' ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950/20' : 'bg-slate-50 text-slate-600 dark:bg-slate-800'
              }`}>
                {assignment.status}
              </span>
              <h4 className="mt-1 font-bold text-slate-900 dark:text-white group-hover:text-blue-600 transition-colors">{assignment.title}</h4>
              <p className="text-xs text-slate-400 mt-0.5">{assignment.subject} • Class {assignment.class}</p>
            </div>
            
            <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase border ${priorityColor}`}>
              {assignment.priority}
            </span>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-400 line-clamp-2">{assignment.description}</p>

          <div className="flex items-center justify-between border-t border-slate-50 pt-3 dark:border-slate-800">
            <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold">
              <Clock className="h-3.5 w-3.5" />
              <span>Due {assignment.deadline}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-slate-500 font-bold">{assignment.totalMarks} Marks</span>
            </div>
          </div>

          {/* Hover Actions */}
          <div className="flex justify-end gap-1.5 border-t border-slate-50 pt-3 dark:border-slate-800">
            <button onClick={onView} className="p-1.5 text-slate-400 hover:bg-slate-100 rounded-lg dark:hover:bg-slate-800" title="View details"><Eye className="h-4 w-4" /></button>
            <button onClick={onPublish} className="p-1.5 text-emerald-500 hover:bg-emerald-50 rounded-lg dark:hover:bg-emerald-900/20" title={assignment.status === 'Published' ? 'Set as Draft' : 'Publish'}><CheckCircle className="h-4 w-4" /></button>
            <button onClick={onDuplicate} className="p-1.5 text-amber-500 hover:bg-amber-50 rounded-lg dark:hover:bg-amber-900/20" title="Duplicate"><Copy className="h-4 w-4" /></button>
            <button onClick={onDelete} className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg dark:hover:bg-rose-900/20" title="Delete"><Trash2 className="h-4 w-4" /></button>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

const EmptyState = ({ text }) => (
  <div className="flex flex-col items-center justify-center p-8 rounded-2xl bg-white/40 dark:bg-slate-900/20 border border-dashed border-slate-200 dark:border-slate-800 text-center">
    <FolderOpen className="h-8 w-8 text-slate-300 mb-2" />
    <p className="text-sm font-semibold text-slate-400">{text}</p>
  </div>
);

export default TeacherAssignments;
