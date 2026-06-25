import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAssignments } from '../../context/AssignmentContext';
import { useAuth } from '../../context/AuthContext';
import { 
  Search, 
  Filter, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  Award, 
  BookOpen, 
  ChevronRight,
  TrendingUp,
  Inbox,
  FileText
} from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { motion, AnimatePresence } from 'framer-motion';

const StudentAssignments = () => {
  const { assignments, submissions } = useAssignments();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');

  // Filter subjects
  const subjects = ['All', ...new Set(assignments.map(a => a.subject))];

  // Helper to determine status for current student ('s1')
  const getStudentAssignmentStatus = (assignmentId) => {
    const sub = submissions.find(s => s.assignmentId === assignmentId && s.studentId === 's1');
    if (sub) return sub.status; // 'Submitted', 'Reviewed', 'Late'

    // If not submitted, check if overdue
    const assignment = assignments.find(a => a.id === assignmentId);
    if (assignment) {
      const isOverdue = new Date() > new Date(assignment.deadline + 'T23:59:59');
      return isOverdue ? 'Late' : 'Pending';
    }
    return 'Pending';
  };

  // Get marks for assignment
  const getStudentMarks = (assignmentId) => {
    const sub = submissions.find(s => s.assignmentId === assignmentId && s.studentId === 's1');
    return sub ? sub.marks : null;
  };

  // Metrics for Current Student
  const publishedAssignments = assignments.filter(a => a.status === 'Published');
  const pendingCount = publishedAssignments.filter(a => getStudentAssignmentStatus(a.id) === 'Pending').length;
  const submittedCount = publishedAssignments.filter(a => {
    const status = getStudentAssignmentStatus(a.id);
    return status === 'Submitted' || status === 'Reviewed';
  }).length;
  const overdueCount = publishedAssignments.filter(a => getStudentAssignmentStatus(a.id) === 'Late').length;

  const studentSubmissions = submissions.filter(s => s.studentId === 's1' && s.status === 'Reviewed' && s.marks !== null);
  const averageScore = studentSubmissions.length > 0
    ? (studentSubmissions.reduce((acc, curr) => acc + curr.marks, 0) / studentSubmissions.length).toFixed(1)
    : '0';

  // Filters
  const filteredAssignments = publishedAssignments.filter(a => {
    const status = getStudentAssignmentStatus(a.id);
    const matchesSearch = a.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          a.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesSubject = selectedSubject === 'All' || a.subject === selectedSubject;
    
    // Status Filter Matching
    let matchesStatus = true;
    if (selectedStatus !== 'All') {
      if (selectedStatus === 'Submitted') matchesStatus = status === 'Submitted' || status === 'Reviewed';
      else matchesStatus = status === selectedStatus;
    }

    return matchesSearch && matchesSubject && matchesStatus;
  });

  const getPriorityStyle = (priority) => {
    switch (priority) {
      case 'high': return 'bg-rose-50 text-rose-600 border-rose-100 dark:bg-rose-950/20 dark:text-rose-400 dark:border-rose-900/30';
      case 'medium': return 'bg-amber-50 text-amber-600 border-amber-100 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30';
      default: return 'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-950/20 dark:text-blue-400 dark:border-blue-900/30';
    }
  };

  const getStatusBadgeStyle = (status) => {
    switch (status) {
      case 'Reviewed': return 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400';
      case 'Submitted': return 'bg-blue-100 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400';
      case 'Late': return 'bg-rose-100 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400';
      default: return 'bg-amber-100 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400';
    }
  };

  // Helper for deadline countdown days left
  const getDaysLeft = (deadlineStr) => {
    const diff = new Date(deadlineStr) - new Date();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    if (days < 0) return 'Overdue';
    if (days === 0) return 'Due Today';
    if (days === 1) return '1 day left';
    return `${days} days left`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold dark:text-white md:text-3xl">My Homework & Assignments</h1>
        <p className="text-slate-500 dark:text-slate-400">Track and submit your academic assignments.</p>
      </div>

      {/* Metrics Summary */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="flex items-center gap-4">
          <div className="rounded-2xl bg-amber-50 p-3 dark:bg-slate-800"><Clock className="h-6 w-6 text-amber-500" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Pending Tasks</p>
            <p className="text-2xl font-bold dark:text-white">{pendingCount}</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="rounded-2xl bg-emerald-50 p-3 dark:bg-slate-800"><CheckCircle className="h-6 w-6 text-emerald-500" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Submitted Homework</p>
            <p className="text-2xl font-bold text-emerald-500">{submittedCount}</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="rounded-2xl bg-rose-50 p-3 dark:bg-slate-800"><AlertTriangle className="h-6 w-6 text-rose-500" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Overdue / Late</p>
            <p className="text-2xl font-bold text-rose-500">{overdueCount}</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="rounded-2xl bg-indigo-50 p-3 dark:bg-slate-800"><Award className="h-6 w-6 text-indigo-600" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Average Grades</p>
            <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{averageScore} Pts</p>
          </div>
        </Card>
      </div>

      {/* Dynamic alert banner for close deadlines */}
      {publishedAssignments.some(a => getDaysLeft(a.deadline) === 'Due Today' && getStudentAssignmentStatus(a.id) === 'Pending') && (
        <div className="rounded-2xl bg-rose-50 border border-rose-100 p-4 dark:bg-rose-950/20 dark:border-rose-900/30 flex items-center justify-between text-rose-600 dark:text-rose-400 animate-pulse">
          <div className="flex items-center gap-3">
            <AlertTriangle className="h-5 w-5" />
            <span className="text-sm font-bold">Important: You have assignments due today! Click details to submit immediately.</span>
          </div>
        </div>
      )}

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
                value={selectedSubject} 
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="rounded-xl border border-slate-100 bg-white p-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
              >
                {subjects.map(s => <option key={s} value={s}>{s === 'All' ? 'All Subjects' : s}</option>)}
              </select>
            </div>

            <select 
              value={selectedStatus} 
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="rounded-xl border border-slate-100 bg-white p-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Submitted">Submitted / Done</option>
              <option value="Late">Late / Overdue</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Assignment List */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence>
          {filteredAssignments.map((assignment) => {
            const status = getStudentAssignmentStatus(assignment.id);
            const score = getStudentMarks(assignment.id);
            const daysLeftText = getDaysLeft(assignment.deadline);

            return (
              <motion.div
                key={assignment.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="cursor-pointer"
                onClick={() => navigate(`/student/assignments/details/${assignment.id}`)}
              >
                <Card className="h-full relative overflow-hidden flex flex-col justify-between hover:shadow-lg transition-all border border-slate-100 dark:border-slate-800/80">
                  {/* Priority indicator bar */}
                  <div className={`absolute top-0 left-0 w-full h-1 ${
                    assignment.priority === 'high' ? 'bg-rose-500' : assignment.priority === 'medium' ? 'bg-amber-500' : 'bg-blue-500'
                  }`} />

                  <div className="space-y-4 mt-2">
                    {/* Tags */}
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-slate-400 uppercase">{assignment.subject}</span>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase border ${getPriorityStyle(assignment.priority)}`}>
                        {assignment.priority}
                      </span>
                    </div>

                    {/* Title */}
                    <div>
                      <h3 className="font-bold text-slate-900 dark:text-white line-clamp-1">{assignment.title}</h3>
                      <p className="text-xs text-slate-500 mt-1 line-clamp-2">{assignment.description}</p>
                    </div>

                    {/* Deadline warning */}
                    <div className={`flex items-center gap-1.5 rounded-xl p-2.5 text-xs font-semibold ${
                      daysLeftText.includes('Due Today') || daysLeftText.includes('1 day') 
                        ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/20' 
                        : daysLeftText.includes('Overdue') ? 'bg-slate-100 text-slate-500 dark:bg-slate-800'
                        : 'bg-slate-50 text-slate-600 dark:bg-slate-800/60 dark:text-slate-300'
                    }`}>
                      <Clock className="h-4 w-4" />
                      <span>{daysLeftText} (Due: {assignment.deadline})</span>
                    </div>
                  </div>

                  {/* Footer status / Action */}
                  <div className="flex items-center justify-between border-t border-slate-50 pt-4 mt-4 dark:border-slate-800">
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold uppercase ${getStatusBadgeStyle(status)}`}>
                      {status}
                    </span>

                    <div className="flex items-center gap-1">
                      {score !== null ? (
                        <span className="text-sm font-extrabold text-indigo-600 dark:text-indigo-400">{score}/{assignment.totalMarks} <span className="text-[10px] font-normal text-slate-400">Pts</span></span>
                      ) : (
                        <span className="text-xs text-slate-400 font-bold">{assignment.totalMarks} Pts</span>
                      )}
                      <ChevronRight className="h-4 w-4 text-slate-400" />
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>

        {filteredAssignments.length === 0 && (
          <div className="col-span-full">
            <Card className="flex flex-col items-center justify-center p-16 text-center">
              <Inbox className="h-12 w-12 text-slate-300 mb-2" />
              <p className="text-sm font-bold text-slate-400">All caught up! No assignments found.</p>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default StudentAssignments;
