import React, { useState } from 'react';
import { useAssignments } from '../../context/AssignmentContext';
import { 
  Search, 
  Filter, 
  CheckCircle, 
  Clock, 
  FileText, 
  Award, 
  Edit3, 
  ChevronRight,
  TrendingUp,
  Inbox,
  AlertTriangle
} from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import { motion, AnimatePresence } from 'framer-motion';

const TeacherSubmissions = () => {
  const { submissions, assignments, gradeSubmission } = useAssignments();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedAssignmentId, setSelectedAssignmentId] = useState('All');
  const [selectedStatus, setSelectedStatus] = useState('All');
  
  // Grading Modal State
  const [gradingSubmission, setGradingSubmission] = useState(null);
  const [marks, setMarks] = useState('');
  const [feedback, setFeedback] = useState('');

  // Statistics
  const pendingReviewCount = submissions.filter(s => s.status === 'Submitted' || s.status === 'Late').length;
  const reviewedCount = submissions.filter(s => s.status === 'Reviewed').length;
  const totalSubmissions = submissions.length;
  
  // Calculating Average Score
  const gradedSubmissions = submissions.filter(s => s.status === 'Reviewed' && s.marks !== null);
  const averageScore = gradedSubmissions.length > 0
    ? (gradedSubmissions.reduce((acc, curr) => acc + curr.marks, 0) / gradedSubmissions.length).toFixed(1)
    : '0';

  // Search/Filters
  const filteredSubmissions = submissions.filter(sub => {
    const assignment = assignments.find(a => a.id === sub.assignmentId);
    const matchesSearch = sub.studentName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          (assignment && assignment.title.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesAssignment = selectedAssignmentId === 'All' || sub.assignmentId === selectedAssignmentId;
    const matchesStatus = selectedStatus === 'All' || sub.status === selectedStatus;
    
    return matchesSearch && matchesAssignment && matchesStatus;
  });

  const getStatusStyle = (status) => {
    switch (status) {
      case 'Reviewed': return 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/20 dark:text-emerald-400';
      case 'Late': return 'bg-rose-100 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400';
      case 'Submitted': return 'bg-blue-100 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400';
      default: return 'bg-amber-100 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400';
    }
  };

  const handleOpenGrading = (sub) => {
    const assignment = assignments.find(a => a.id === sub.assignmentId);
    setGradingSubmission({
      ...sub,
      maxMarks: assignment ? assignment.totalMarks : 50
    });
    setMarks(sub.marks || '');
    setFeedback(sub.feedback || '');
  };

  const handleSaveGrade = (e) => {
    e.preventDefault();
    if (!marks || Number(marks) < 0 || Number(marks) > gradingSubmission.maxMarks) {
      toast.error(`Marks must be between 0 and ${gradingSubmission.maxMarks}`);
      return;
    }

    gradeSubmission(gradingSubmission.id, marks, feedback);
    setGradingSubmission(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold dark:text-white md:text-3xl">Submissions Tracking</h1>
        <p className="text-slate-500 dark:text-slate-400">Evaluate, grade, and review assignment submissions.</p>
      </div>

      {/* Analytics Summary */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="flex items-center gap-4">
          <div className="rounded-2xl bg-blue-50 p-3 dark:bg-slate-800"><Inbox className="h-6 w-6 text-blue-600" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Total Submissions</p>
            <p className="text-2xl font-bold dark:text-white">{totalSubmissions}</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="rounded-2xl bg-amber-50 p-3 dark:bg-slate-800"><Clock className="h-6 w-6 text-amber-500" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Pending Evaluation</p>
            <p className="text-2xl font-bold text-amber-500">{pendingReviewCount}</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="rounded-2xl bg-emerald-50 p-3 dark:bg-slate-800"><CheckCircle className="h-6 w-6 text-emerald-500" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Reviewed Submissions</p>
            <p className="text-2xl font-bold text-emerald-500">{reviewedCount}</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="rounded-2xl bg-indigo-50 p-3 dark:bg-slate-800"><Award className="h-6 w-6 text-indigo-600" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Average Score</p>
            <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{averageScore} Pts</p>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4 md:p-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search by student or assignment..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full rounded-xl bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:text-slate-200"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-slate-400" />
              <select 
                value={selectedAssignmentId} 
                onChange={(e) => setSelectedAssignmentId(e.target.value)}
                className="rounded-xl border border-slate-100 bg-white p-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
              >
                <option value="All">All Assignments</option>
                {assignments.map(a => <option key={a.id} value={a.id}>{a.title}</option>)}
              </select>
            </div>

            <select 
              value={selectedStatus} 
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="rounded-xl border border-slate-100 bg-white p-2 text-sm outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-white"
            >
              <option value="All">All Status</option>
              <option value="Submitted">Submitted</option>
              <option value="Reviewed">Reviewed</option>
              <option value="Late">Late</option>
              <option value="Pending">Pending</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Submissions List */}
      <div className="grid grid-cols-1 gap-4">
        <AnimatePresence>
          {filteredSubmissions.map((sub) => {
            const assignment = assignments.find(a => a.id === sub.assignmentId);
            return (
              <motion.div
                key={sub.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                <Card className="p-4 md:p-6 transition-all hover:scale-[1.01] hover:shadow-md">
                  <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-2xl bg-blue-50 dark:bg-slate-800 flex items-center justify-center font-bold text-blue-600">
                        {sub.studentName.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 dark:text-white">{sub.studentName}</h4>
                        <p className="text-xs text-slate-500 font-semibold">{assignment ? assignment.title : 'Assignment'} • {assignment?.subject}</p>
                        <p className="text-[10px] text-slate-400 mt-1 flex items-center gap-1">
                          <Clock className="h-3 w-3" /> Submitted: {new Date(sub.submittedAt).toLocaleDateString()} at {new Date(sub.submittedAt).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-4">
                      {/* Attached File */}
                      <button 
                        onClick={() => window.open('#')} 
                        className="flex items-center gap-2 rounded-xl bg-slate-50 p-2.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 transition-colors"
                      >
                        <FileText className="h-4 w-4 text-blue-500" />
                        <span className="truncate max-w-[150px]">{sub.fileName}</span>
                      </button>

                      {/* Status */}
                      <span className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${getStatusStyle(sub.status)}`}>
                        {sub.status}
                      </span>

                      {/* Marks / Grading Action */}
                      <div className="flex items-center gap-3">
                        {sub.status === 'Reviewed' ? (
                          <div className="text-right">
                            <span className="text-sm font-bold text-indigo-600 dark:text-indigo-400">{sub.marks}</span>
                            <span className="text-xs text-slate-400"> / {assignment?.totalMarks || 50} Pts</span>
                          </div>
                        ) : (
                          <span className="text-xs text-slate-400 italic">Ungraded</span>
                        )}

                        <Button 
                          variant={sub.status === 'Reviewed' ? 'outline' : 'solid'} 
                          size="sm" 
                          className="gap-1.5"
                          onClick={() => handleOpenGrading(sub)}
                        >
                          <Edit3 className="h-4 w-4" /> {sub.status === 'Reviewed' ? 'Edit Grade' : 'Grade Submission'}
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </AnimatePresence>
        
        {filteredSubmissions.length === 0 && (
          <Card className="flex flex-col items-center justify-center p-12 text-center">
            <Inbox className="h-12 w-12 text-slate-300 mb-2" />
            <p className="text-sm font-bold text-slate-400">No submissions matching the filters found.</p>
          </Card>
        )}
      </div>

      {/* Grading Modal */}
      <Modal isOpen={!!gradingSubmission} onClose={() => setGradingSubmission(null)} title="Evaluate Submission">
        {gradingSubmission && (
          <form onSubmit={handleSaveGrade} className="space-y-6">
            <div className="border-b border-slate-100 pb-4 dark:border-slate-800">
              <h3 className="text-base font-bold dark:text-white">{gradingSubmission.studentName}</h3>
              <p className="text-xs text-slate-500 font-semibold">Assignment: {assignments.find(a => a.id === gradingSubmission.assignmentId)?.title}</p>
            </div>

            <div className="space-y-4">
              {gradingSubmission.notes && (
                <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/40">
                  <h4 className="text-xs text-slate-400 font-bold uppercase">Student Notes:</h4>
                  <p className="text-sm text-slate-700 dark:text-slate-300 mt-1 italic">"{gradingSubmission.notes}"</p>
                </div>
              )}

              {/* Enter Marks */}
              <div className="space-y-2">
                <label className="text-sm font-semibold flex items-center justify-between">
                  <span>Enter Score / Marks <span className="text-rose-500">*</span></span>
                  <span className="text-xs text-slate-400">Max Score: {gradingSubmission.maxMarks} Pts</span>
                </label>
                <input 
                  type="number"
                  required
                  placeholder={`0 - ${gradingSubmission.maxMarks}`}
                  value={marks}
                  onChange={e => setMarks(e.target.value)}
                  min="0"
                  max={gradingSubmission.maxMarks}
                  className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                />
              </div>

              {/* Feedback text area */}
              <div className="space-y-2">
                <label className="text-sm font-semibold">Teacher Feedback</label>
                <textarea 
                  rows="4"
                  placeholder="Provide structured suggestions, highlights, or corrections..."
                  value={feedback}
                  onChange={e => setFeedback(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                />
              </div>
            </div>

            <div className="flex justify-end gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
              <Button variant="outline" type="button" onClick={() => setGradingSubmission(null)}>Cancel</Button>
              <Button type="submit">Submit Grades</Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  );
};

export default TeacherSubmissions;
