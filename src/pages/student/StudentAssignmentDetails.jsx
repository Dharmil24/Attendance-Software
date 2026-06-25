import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAssignments } from '../../context/AssignmentContext';
import { 
  ArrowLeft, 
  Clock, 
  FileText, 
  Upload, 
  Trash2, 
  CheckCircle,
  HelpCircle,
  MessageSquare,
  AlertTriangle,
  Award
} from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const StudentAssignmentDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { assignments, submissions, submitAssignment, deleteSubmission } = useAssignments();

  const [notes, setNotes] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);

  // Load target assignment
  const assignment = assignments.find(a => a.id === id);

  // Load student submission ('s1')
  const studentSubmission = submissions.find(s => s.assignmentId === id && s.studentId === 's1');

  useEffect(() => {
    if (studentSubmission) {
      setNotes(studentSubmission.notes || '');
    }
  }, [studentSubmission]);

  if (!assignment) {
    return (
      <div className="space-y-6 text-center">
        <p className="text-slate-500">Assignment not found.</p>
        <Button onClick={() => navigate('/student/assignments')}>Back to Homework</Button>
      </div>
    );
  }

  // Handle Drag & Drop simulated uploader
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          setSelectedFile({
            name: file.name,
            size: (file.size / 1024 / 1024).toFixed(2) + ' MB'
          });
          toast.success('Mock file loaded!');
          return 100;
        }
        return prev + 25;
      });
    }, 120);
  };

  const handleRemoveFile = () => {
    setSelectedFile(null);
    setUploadProgress(0);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!selectedFile && !studentSubmission) {
      toast.error('Please upload your assignment file first.');
      return;
    }

    submitAssignment(id, 's1', 'Alex Johnson', {
      fileName: selectedFile ? selectedFile.name : studentSubmission.fileName,
      fileSize: selectedFile ? selectedFile.size : studentSubmission.fileSize,
      notes
    });
    setSelectedFile(null);
  };

  const handleCancelSubmission = () => {
    deleteSubmission(id, 's1');
    setNotes('');
  };

  // Determine countdown timer
  const getDaysLeft = (deadlineStr) => {
    const diff = new Date(deadlineStr) - new Date();
    const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
    if (days < 0) return 'Overdue';
    if (days === 0) return 'Due Today';
    return `${days} Days Left`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate('/student/assignments')}
          className="rounded-xl border border-slate-200 p-2 hover:bg-slate-100 dark:border-slate-800 dark:hover:bg-slate-800 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-slate-600 dark:text-slate-300" />
        </button>
        <div>
          <h1 className="text-2xl font-bold dark:text-white md:text-3xl">Assignment Worksheet</h1>
          <p className="text-slate-500 dark:text-slate-400">{assignment.subject} • Class {assignment.class}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left Side: Description, Instructions, Teacher feedback */}
        <div className="lg:col-span-2 space-y-6">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="p-6 md:p-8 space-y-6">
              {/* Header Info */}
              <div className="flex items-start justify-between border-b border-slate-100 pb-6 dark:border-slate-800">
                <div>
                  <h2 className="text-xl font-bold dark:text-white">{assignment.title}</h2>
                  <p className="text-xs text-slate-400 mt-1">Assigned on: {assignment.createdAt || 'N/A'}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400 font-bold uppercase">Total Marks</p>
                  <p className="text-2xl font-extrabold text-blue-600 dark:text-blue-400">{assignment.totalMarks} Pts</p>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-2">
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Description</h3>
                <p className="text-slate-700 dark:text-slate-300 text-sm leading-relaxed">{assignment.description}</p>
              </div>

              {/* Instructions */}
              {assignment.instructions && (
                <div className="space-y-2">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400">Step-by-Step Instructions</h3>
                  <pre className="whitespace-pre-line font-sans text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/40 rounded-2xl p-4 leading-relaxed">
                    {assignment.instructions}
                  </pre>
                </div>
              )}

              {/* Download Study Materials Attachment */}
              {assignment.attachment && (
                <div className="flex items-center justify-between rounded-2xl border border-slate-100 p-4 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <FileText className="h-6 w-6 text-blue-500" />
                    <div>
                      <p className="text-sm font-bold truncate max-w-[200px] md:max-w-xs">{assignment.attachment}</p>
                      <p className="text-xs text-slate-400">Study Attachment PDF</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" onClick={() => toast.success('Attachment mock-downloaded!')}>Download</Button>
                </div>
              )}
            </Card>
          </motion.div>

          {/* Teacher Feedback & Evaluation result */}
          {studentSubmission && studentSubmission.status === 'Reviewed' && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Card className="p-6 bg-gradient-to-br from-indigo-50 to-indigo-100/50 border-indigo-200/60 dark:from-indigo-950/20 dark:border-indigo-900/30">
                <div className="flex items-center justify-between border-b border-indigo-200/30 pb-4 mb-4">
                  <div className="flex items-center gap-2">
                    <Award className="h-6 w-6 text-indigo-600 dark:text-indigo-400" />
                    <h3 className="text-lg font-bold text-indigo-900 dark:text-indigo-200">Evaluation Result</h3>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-black text-indigo-600 dark:text-indigo-400">{studentSubmission.marks}</span>
                    <span className="text-xs text-indigo-400"> / {assignment.totalMarks} Marks</span>
                  </div>
                </div>

                <div className="flex gap-3">
                  <MessageSquare className="h-5 w-5 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-bold text-indigo-900 dark:text-indigo-200">Teacher's Feedback:</h4>
                    <p className="text-sm text-indigo-800 dark:text-indigo-300 mt-1 italic">
                      "{studentSubmission.feedback || 'Excellent work! Keep it up.'}"
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}
        </div>

        {/* Right Side: Upload and Submission state */}
        <div className="space-y-6">
          {/* Deadline Countdown widget */}
          <Card className="p-6 text-center space-y-4">
            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Time Remaining</h3>
            <div>
              <p className={`text-3xl font-black ${
                getDaysLeft(assignment.deadline).includes('Overdue') 
                  ? 'text-slate-400' 
                  : getDaysLeft(assignment.deadline).includes('Due Today') || getDaysLeft(assignment.deadline).includes('1 Day')
                  ? 'text-rose-500'
                  : 'text-blue-600 dark:text-blue-400'
              }`}>
                {getDaysLeft(assignment.deadline)}
              </p>
              <p className="text-xs text-slate-400 font-semibold mt-1">Submit before {assignment.deadline} 23:59</p>
            </div>
          </Card>

          {/* Submission Uploader card */}
          <Card className="p-6 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold dark:text-white">Your Submission</h3>
              {studentSubmission && (
                <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase ${
                  studentSubmission.status === 'Reviewed' ? 'bg-emerald-100 text-emerald-600 dark:bg-emerald-950/20'
                  : studentSubmission.status === 'Late' ? 'bg-rose-100 text-rose-600 dark:bg-rose-950/20'
                  : 'bg-blue-100 text-blue-600 dark:bg-blue-950/20'
                }`}>
                  {studentSubmission.status}
                </span>
              )}
            </div>

            {/* If student hasn't submitted yet or wants to update (if not reviewed) */}
            {(!studentSubmission || studentSubmission.status !== 'Reviewed') ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                
                {/* Drag and Drop simulated upload box */}
                <div className="space-y-4">
                  {!selectedFile && !isUploading && (
                    <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl p-6 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors text-center">
                      <Upload className="h-8 w-8 text-slate-300 mb-2" />
                      <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">Drag & Drop solved worksheet</span>
                      <span className="text-xs text-slate-400 mt-1">PDF, JPG, ZIP (Max 10MB)</span>
                      <input type="file" className="hidden" onChange={handleFileUpload} />
                    </label>
                  )}

                  {/* Simulated Upload progress bar */}
                  {isUploading && (
                    <div className="rounded-2xl border border-slate-100 p-4 dark:border-slate-800 space-y-2">
                      <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                        <span>Uploading...</span>
                        <span>{uploadProgress}%</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                        <div className="h-full bg-blue-500 transition-all duration-150" style={{ width: `${uploadProgress}%` }} />
                      </div>
                    </div>
                  )}

                  {/* File preview */}
                  {(selectedFile || studentSubmission) && !isUploading && (
                    <div className="flex items-center justify-between rounded-2xl border border-slate-100 p-3 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/20">
                      <div className="flex items-center gap-3">
                        <FileText className="h-8 w-8 text-emerald-500" />
                        <div>
                          <p className="text-sm font-bold truncate max-w-[130px]">
                            {selectedFile ? selectedFile.name : studentSubmission.fileName}
                          </p>
                          <p className="text-xs text-slate-400">
                            {selectedFile ? selectedFile.size : studentSubmission.fileSize}
                          </p>
                        </div>
                      </div>
                      <button 
                        type="button"
                        onClick={handleRemoveFile}
                        className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg dark:hover:bg-rose-950/20"
                      >
                        <Trash2 className="h-4.5 w-4.5" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Notes/Comments */}
                <div className="space-y-2">
                  <label className="text-xs font-semibold text-slate-500">Add notes / comments for your teacher:</label>
                  <textarea 
                    rows="3"
                    value={notes}
                    onChange={e => setNotes(e.target.value)}
                    placeholder="Type details about your steps or questions here..."
                    className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:border-slate-700 dark:text-white text-sm"
                  />
                </div>

                {/* Submit button */}
                <div className="space-y-3">
                  <Button type="submit" className="w-full">
                    {studentSubmission ? 'Update Submission' : 'Submit Assignment'}
                  </Button>

                  {studentSubmission && (
                    <Button 
                      variant="outline" 
                      type="button" 
                      className="w-full text-rose-500 border-rose-100 hover:bg-rose-50 dark:hover:bg-rose-950/20"
                      onClick={handleCancelSubmission}
                    >
                      Cancel Submission
                    </Button>
                  )}
                </div>
              </form>
            ) : (
              // Submitted & Reviewed Already (No changes allowed)
              <div className="space-y-4">
                <div className="flex items-center gap-3 rounded-2xl bg-emerald-50 border border-emerald-100 p-4 dark:bg-emerald-950/20 dark:border-emerald-900/30">
                  <CheckCircle className="h-6 w-6 text-emerald-500 shrink-0" />
                  <div>
                    <h4 className="text-sm font-bold text-emerald-800 dark:text-emerald-300">Assignment Complete</h4>
                    <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-0.5">This worksheet has been reviewed and graded by the teacher.</p>
                  </div>
                </div>

                <div className="rounded-xl border border-slate-100 p-3 dark:border-slate-800 bg-slate-50/20">
                  <h4 className="text-xs text-slate-400 font-bold uppercase">Submitted File:</h4>
                  <div className="flex items-center gap-2 mt-2">
                    <FileText className="h-4 w-4 text-emerald-500" />
                    <span className="text-sm font-semibold truncate text-slate-700 dark:text-slate-300">{studentSubmission.fileName}</span>
                  </div>
                  {studentSubmission.notes && (
                    <div className="mt-3 border-t border-slate-100 pt-3 dark:border-slate-800">
                      <p className="text-[10px] text-slate-400 font-bold">Your Notes:</p>
                      <p className="text-xs text-slate-500 italic mt-1">"{studentSubmission.notes}"</p>
                    </div>
                  )}
                </div>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StudentAssignmentDetails;
