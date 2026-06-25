import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAssignments } from '../../context/AssignmentContext';
import { 
  ArrowLeft, 
  Upload, 
  Trash2, 
  Eye, 
  Clock, 
  HelpCircle,
  FileText,
  AlertCircle
} from 'lucide-react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';

const CreateAssignment = () => {
  const { addAssignment } = useAssignments();
  const navigate = useNavigate();
  
  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [classSelection, setClassSelection] = useState('10-A');
  const [subjectSelection, setSubjectSelection] = useState('Mathematics');
  const [deadline, setDeadline] = useState('');
  const [totalMarks, setTotalMarks] = useState(50);
  const [priority, setPriority] = useState('medium');
  const [instructions, setInstructions] = useState('');
  
  // Attachment State
  const [attachmentFile, setAttachmentFile] = useState(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [isUploading, setIsUploading] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  // Form Validation Errors
  const [errors, setErrors] = useState({});

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setIsUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsUploading(false);
          setAttachmentFile({ name: file.name, size: (file.size / 1024 / 1024).toFixed(2) + ' MB' });
          toast.success('File uploaded successfully!');
          return 100;
        }
        return prev + 20;
      });
    }, 150);
  };

  const removeAttachment = () => {
    setAttachmentFile(null);
    setUploadProgress(0);
  };

  const validateForm = () => {
    const newErrors = {};
    if (!title.trim()) newErrors.title = 'Title is required';
    if (!description.trim()) newErrors.description = 'Description is required';
    if (!deadline) newErrors.deadline = 'Deadline date is required';
    if (totalMarks <= 0) newErrors.totalMarks = 'Total marks must be greater than 0';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (status) => {
    if (!validateForm()) {
      toast.error('Please correct the errors in the form.');
      return;
    }

    addAssignment({
      title,
      description,
      class: classSelection,
      subject: subjectSelection,
      deadline,
      totalMarks: Number(totalMarks),
      priority,
      status,
      instructions,
      attachmentName: attachmentFile ? attachmentFile.name : null
    });

    navigate('/teacher/assignments');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <button 
          onClick={() => navigate('/teacher/assignments')}
          className="rounded-xl border border-slate-200 p-2 hover:bg-slate-100 dark:border-slate-800 dark:hover:bg-slate-800 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-slate-600 dark:text-slate-300" />
        </button>
        <div>
          <h1 className="text-2xl font-bold dark:text-white md:text-3xl">Create New Assignment</h1>
          <p className="text-slate-500 dark:text-slate-400">Design homework and share files with your students.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Form Container */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Card className="p-6 md:p-8 space-y-6">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {/* Title */}
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    Assignment Title <span className="text-rose-500">*</span>
                  </label>
                  <input 
                    type="text" 
                    placeholder="e.g. Calculus Integration Practise"
                    value={title}
                    onChange={e => { setTitle(e.target.value); if(errors.title) setErrors({...errors, title: null}); }}
                    className={`w-full rounded-xl border p-3 outline-none focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:text-white ${
                      errors.title ? 'border-rose-400 focus:border-rose-500' : 'border-slate-200 dark:border-slate-700 focus:border-blue-500'
                    }`}
                  />
                  {errors.title && <p className="text-xs text-rose-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.title}</p>}
                </div>

                {/* Subject */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Subject</label>
                  <select 
                    value={subjectSelection}
                    onChange={e => setSubjectSelection(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                  >
                    <option value="Mathematics">Mathematics</option>
                    <option value="Physics">Physics</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="English">English</option>
                    <option value="History">History</option>
                  </select>
                </div>

                {/* Class & Division */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Class / standard</label>
                  <select 
                    value={classSelection}
                    onChange={e => setClassSelection(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                  >
                    <option value="10-A">Class 10-A</option>
                    <option value="10-B">Class 10-B</option>
                    <option value="11-A">Class 11-A</option>
                    <option value="12-B">Class 12-B</option>
                  </select>
                </div>

                {/* Description */}
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Assignment Description <span className="text-rose-500">*</span>
                  </label>
                  <textarea 
                    rows="4"
                    placeholder="Provide a summary of the assignment tasks..."
                    value={description}
                    onChange={e => { setDescription(e.target.value); if(errors.description) setErrors({...errors, description: null}); }}
                    className={`w-full rounded-xl border p-3 outline-none focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:text-white ${
                      errors.description ? 'border-rose-400 focus:border-rose-500' : 'border-slate-200 dark:border-slate-700 focus:border-blue-500'
                    }`}
                  />
                  {errors.description && <p className="text-xs text-rose-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.description}</p>}
                </div>

                {/* Instructions */}
                <div className="space-y-2 md:col-span-2">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1.5">
                    Step-by-Step Instructions <span className="text-xs font-normal text-slate-400">(Optional)</span>
                  </label>
                  <textarea 
                    rows="4"
                    placeholder="1. Write proofs on A4 sheet...&#10;2. Convert to PDF...&#10;3. Name files as [Name]_[Subject]_Assignment1.pdf"
                    value={instructions}
                    onChange={e => setInstructions(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                  />
                </div>

                {/* Deadline */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    Deadline Date <span className="text-rose-500">*</span>
                  </label>
                  <input 
                    type="date"
                    value={deadline}
                    onChange={e => { setDeadline(e.target.value); if(errors.deadline) setErrors({...errors, deadline: null}); }}
                    className={`w-full rounded-xl border p-3 outline-none focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:text-white ${
                      errors.deadline ? 'border-rose-400 focus:border-rose-500' : 'border-slate-200 dark:border-slate-700 focus:border-blue-500'
                    }`}
                  />
                  {errors.deadline && <p className="text-xs text-rose-500 flex items-center gap-1"><AlertCircle className="h-3 w-3" /> {errors.deadline}</p>}
                </div>

                {/* Total Marks */}
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 dark:text-slate-300">Total Marks</label>
                  <input 
                    type="number"
                    value={totalMarks}
                    onChange={e => setTotalMarks(Number(e.target.value))}
                    className="w-full rounded-xl border border-slate-200 p-3 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:bg-slate-800 dark:border-slate-700 dark:text-white"
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 justify-end border-t border-slate-100 pt-6 dark:border-slate-800">
                <Button variant="outline" onClick={() => navigate('/teacher/assignments')}>Cancel</Button>
                <Button variant="secondary" className="gap-2" onClick={() => setIsPreviewOpen(true)} type="button">
                  <Eye className="h-4 w-4" /> Preview
                </Button>
                <Button variant="secondary" onClick={() => handleSubmit('Draft')}>Save as Draft</Button>
                <Button onClick={() => handleSubmit('Published')}>Publish Assignment</Button>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Side Panel: File Uploader and Priority */}
        <div className="space-y-6">
          {/* Priority Level Selection */}
          <Card className="p-6">
            <h3 className="text-base font-bold dark:text-white mb-4">Set Priority Level</h3>
            <div className="grid grid-cols-3 gap-3">
              {['low', 'medium', 'high'].map(level => (
                <button
                  key={level}
                  type="button"
                  onClick={() => setPriority(level)}
                  className={`rounded-2xl border p-3 text-center capitalize font-bold text-sm transition-all hover:scale-105 active:scale-95 ${
                    priority === level 
                      ? level === 'high' ? 'bg-rose-50 border-rose-400 text-rose-600 dark:bg-rose-950/20 dark:text-rose-400'
                        : level === 'medium' ? 'bg-amber-50 border-amber-400 text-amber-600 dark:bg-amber-950/20 dark:text-amber-400'
                        : 'bg-blue-50 border-blue-400 text-blue-600 dark:bg-blue-950/20 dark:text-blue-400'
                      : 'border-slate-200 dark:border-slate-800 text-slate-500'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
            <p className="mt-4 text-xs text-slate-400">High priority assignments are highlighted with reminder tags in the student dashboard.</p>
          </Card>

          {/* Drag & Drop simulated attachment */}
          <Card className="p-6">
            <h3 className="text-base font-bold dark:text-white mb-4">Upload Study Materials</h3>
            
            <div className="space-y-4">
              {!attachmentFile && !isUploading && (
                <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-3xl p-6 cursor-pointer hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors text-center">
                  <Upload className="h-10 w-10 text-slate-300 mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-sm font-semibold text-slate-600 dark:text-slate-300">Drag & Drop or browse files</span>
                  <span className="text-xs text-slate-400 mt-1">PDF, DOCX, JPG (Max 10MB)</span>
                  <input type="file" className="hidden" onChange={handleFileUpload} />
                </label>
              )}

              {/* Uploading progress bar */}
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

              {/* File Preview Card */}
              {attachmentFile && (
                <div className="flex items-center justify-between rounded-2xl border border-slate-100 p-3 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <FileText className="h-8 w-8 text-blue-500" />
                    <div>
                      <p className="text-sm font-bold truncate max-w-[130px]">{attachmentFile.name}</p>
                      <p className="text-xs text-slate-400">{attachmentFile.size}</p>
                    </div>
                  </div>
                  <button 
                    onClick={removeAttachment}
                    className="p-1.5 text-rose-500 hover:bg-rose-50 rounded-lg dark:hover:bg-rose-950/20"
                  >
                    <Trash2 className="h-4.5 w-4.5" />
                  </button>
                </div>
              )}
            </div>
          </Card>
        </div>
      </div>

      {/* Preview Modal */}
      <Modal isOpen={isPreviewOpen} onClose={() => setIsPreviewOpen(false)} title="Assignment Preview">
        <div className="space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
            <div>
              <h3 className="text-xl font-bold dark:text-white">{title || 'Untitled Assignment'}</h3>
              <p className="text-sm font-semibold text-blue-600 dark:text-blue-400">{subjectSelection} • Class {classSelection}</p>
            </div>
            <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize border ${
              priority === 'high' ? 'bg-rose-50 border-rose-100 text-rose-600 dark:bg-rose-950/20'
              : priority === 'medium' ? 'bg-amber-50 border-amber-100 text-amber-600 dark:bg-amber-950/20'
              : 'bg-blue-50 border-blue-100 text-blue-600 dark:bg-blue-950/20'
            }`}>
              {priority} Priority
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Description</h4>
              <p className="mt-1 text-slate-700 dark:text-slate-300">{description || 'No description provided.'}</p>
            </div>

            {instructions && (
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Instructions</h4>
                <pre className="mt-1 whitespace-pre-line font-sans text-slate-700 dark:text-slate-300">{instructions}</pre>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4 rounded-2xl bg-slate-50 p-4 dark:bg-slate-800/50">
              <div>
                <h4 className="text-xs text-slate-400 font-bold uppercase">Deadline</h4>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">{deadline || 'No date set'}</p>
              </div>
              <div>
                <h4 className="text-xs text-slate-400 font-bold uppercase">Total Marks</h4>
                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">{totalMarks} Marks</p>
              </div>
            </div>

            {attachmentFile && (
              <div className="flex items-center justify-between rounded-xl border border-slate-100 p-3 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <FileText className="h-5 w-5 text-blue-500" />
                  <div>
                    <p className="text-sm font-semibold truncate max-w-xs">{attachmentFile.name}</p>
                    <p className="text-xs text-slate-400">{attachmentFile.size}</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
            <Button variant="outline" onClick={() => setIsPreviewOpen(false)}>Close Preview</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default CreateAssignment;
