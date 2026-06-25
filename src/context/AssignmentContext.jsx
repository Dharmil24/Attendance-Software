import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const AssignmentContext = createContext();

const initialAssignments = [
  {
    id: 'a1',
    title: 'Calculus Limits & Continuity',
    description: 'Solve all questions from Exercise 4.2 of the textbook. Show step-by-step solutions.',
    class: '10-A',
    subject: 'Mathematics',
    deadline: '2026-05-20',
    totalMarks: 50,
    priority: 'high',
    status: 'Published',
    instructions: '1. Late submissions will receive a 10% penalty.\n2. Submit as a single PDF document.\n3. Hand-written solutions must be neat.',
    attachment: 'Calculus_Limits_Exercise_4.2.pdf',
    createdAt: '2026-05-15'
  },
  {
    id: 'a2',
    title: 'Newtonian Mechanics Problems',
    description: 'Solve the 10 numerical problems regarding force, tension, and friction coefficients.',
    class: '10-A',
    subject: 'Physics',
    deadline: '2026-05-22',
    totalMarks: 100,
    priority: 'medium',
    status: 'Published',
    instructions: 'Draw free-body diagrams for all questions. Calculations must be shown clearly.',
    attachment: 'Mechanics_Problems_Set.pdf',
    createdAt: '2026-05-17'
  },
  {
    id: 'a3',
    title: 'Organic Chemistry Lab Report',
    description: 'Write a comprehensive report on the Esterification experiment conducted last week.',
    class: '10-A',
    subject: 'Chemistry',
    deadline: '2026-05-19',
    totalMarks: 30,
    priority: 'medium',
    status: 'Published',
    instructions: 'Attach the lab observations page signed by the lab assistant.',
    attachment: 'Lab_Report_Template.docx',
    createdAt: '2026-05-14'
  },
  {
    id: 'a4',
    title: 'Shakespeare’s Macbeth Essay',
    description: 'Write a 1000-word critical analysis of the character of Lady Macbeth and her ambition.',
    class: '10-A',
    subject: 'English',
    deadline: '2026-05-25',
    totalMarks: 40,
    priority: 'low',
    status: 'Published',
    instructions: 'Cite your sources in MLA format. Check for plagiarism before submitting.',
    attachment: null,
    createdAt: '2026-05-16'
  },
  {
    id: 'a5',
    title: 'Integration by Parts Advanced',
    description: 'Solve supplementary problems for logarithmic and exponential integration products.',
    class: '10-A',
    subject: 'Mathematics',
    deadline: '2026-05-28',
    totalMarks: 50,
    priority: 'high',
    status: 'Draft',
    instructions: 'Draft assignment for next week. Do not publish yet.',
    attachment: null,
    createdAt: '2026-05-18'
  }
];

const initialSubmissions = [
  {
    id: 'sub1',
    assignmentId: 'a1',
    studentId: 's1',
    studentName: 'Alex Johnson',
    submittedAt: '2026-05-19T14:32:00Z',
    fileName: 'Alex_Johnson_Calculus_Limits.pdf',
    fileSize: '2.4 MB',
    notes: 'Please find attached my solved calculations for Chapter 4.',
    status: 'Reviewed',
    marks: 48,
    feedback: 'Excellent work! The step-by-step proofs for Limits are logically flawless.'
  },
  {
    id: 'sub2',
    assignmentId: 'a3',
    studentId: 's1',
    studentName: 'Alex Johnson',
    submittedAt: '2026-05-18T10:15:00Z',
    fileName: 'Alex_J_Esterification_Report.pdf',
    fileSize: '1.8 MB',
    notes: 'Draft of experiment results is attached.',
    status: 'Submitted',
    marks: null,
    feedback: null
  },
  {
    id: 'sub3',
    assignmentId: 'a1',
    studentId: 's2',
    studentName: 'Emma Wilson',
    submittedAt: '2026-05-21T09:00:00Z', // After deadline of 2026-05-20
    fileName: 'Emma_Wilson_Maths.pdf',
    fileSize: '3.1 MB',
    notes: 'Sorry for submitting late, was down with a mild fever.',
    status: 'Late',
    marks: null,
    feedback: null
  },
  {
    id: 'sub4',
    assignmentId: 'a3',
    studentId: 's2',
    studentName: 'Emma Wilson',
    submittedAt: '2026-05-15T16:45:00Z',
    fileName: 'Emma_Wilson_Chemistry_Lab.pdf',
    fileSize: '1.5 MB',
    notes: 'Completed in lab. Neat and clean.',
    status: 'Reviewed',
    marks: 28,
    feedback: 'Perfect observations section, neat drawings!'
  },
  {
    id: 'sub5',
    assignmentId: 'a1',
    studentId: 's3',
    studentName: 'Noah Brown',
    submittedAt: '2026-05-19T18:10:00Z',
    fileName: 'Noah_Brown_Limits.pdf',
    fileSize: '2.9 MB',
    notes: 'Submitted.',
    status: 'Submitted',
    marks: null,
    feedback: null
  }
];

const initialNotifications = [
  {
    id: 'n1',
    title: 'New Assignment Assigned',
    message: 'Mr. James Miller uploaded a new Calculus Limits Assignment.',
    type: 'assignment',
    createdAt: '2026-05-15T08:30:00Z',
    read: false
  },
  {
    id: 'n2',
    title: 'Assignment Reviewed',
    message: 'Your Esterification Lab Report has been reviewed. Grade: 28/30.',
    type: 'grading',
    createdAt: '2026-05-16T12:00:00Z',
    read: false
  },
  {
    id: 'n3',
    title: 'Deadline Approaching',
    message: 'Newtonian Mechanics Assignment is due in 24 hours.',
    type: 'reminder',
    createdAt: '2026-05-18T18:00:00Z',
    read: false
  }
];

export const AssignmentProvider = ({ children }) => {
  const [assignments, setAssignments] = useState(() => {
    const saved = localStorage.getItem('school_erp_assignments');
    return saved ? JSON.parse(saved) : initialAssignments;
  });

  const [submissions, setSubmissions] = useState(() => {
    const saved = localStorage.getItem('school_erp_submissions');
    return saved ? JSON.parse(saved) : initialSubmissions;
  });

  const [notifications, setNotifications] = useState(() => {
    const saved = localStorage.getItem('school_erp_notifications');
    return saved ? JSON.parse(saved) : initialNotifications;
  });

  useEffect(() => {
    localStorage.setItem('school_erp_assignments', JSON.stringify(assignments));
  }, [assignments]);

  useEffect(() => {
    localStorage.setItem('school_erp_submissions', JSON.stringify(submissions));
  }, [submissions]);

  useEffect(() => {
    localStorage.setItem('school_erp_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // Create Assignment
  const addAssignment = (assignmentData) => {
    const newAssignment = {
      id: 'a' + (assignments.length + 1) + Math.random().toString(36).substr(2, 4),
      createdAt: new Date().toISOString().split('T')[0],
      attachment: assignmentData.attachmentName || null,
      ...assignmentData
    };
    setAssignments([newAssignment, ...assignments]);

    // Send Notification to mock student
    if (newAssignment.status === 'Published') {
      addNotification({
        title: 'New Assignment Posted',
        message: `New assignment "${newAssignment.title}" has been posted in ${newAssignment.subject}.`,
        type: 'assignment'
      });
      toast.success('Assignment published successfully!');
    } else {
      toast.success('Draft saved successfully!');
    }
    return newAssignment;
  };

  // Update Assignment
  const updateAssignment = (id, updatedData) => {
    setAssignments(assignments.map(a => a.id === id ? { ...a, ...updatedData } : a));
    toast.success('Assignment updated successfully!');
  };

  // Delete Assignment
  const deleteAssignment = (id) => {
    setAssignments(assignments.filter(a => a.id !== id));
    setSubmissions(submissions.filter(s => s.assignmentId !== id));
    toast.success('Assignment deleted successfully!');
  };

  // Duplicate Assignment
  const duplicateAssignment = (id) => {
    const assignmentToCopy = assignments.find(a => a.id === id);
    if (assignmentToCopy) {
      const duplicated = {
        ...assignmentToCopy,
        id: 'a' + (assignments.length + 1) + Math.random().toString(36).substr(2, 4),
        title: `${assignmentToCopy.title} (Copy)`,
        createdAt: new Date().toISOString().split('T')[0],
        status: 'Draft'
      };
      setAssignments([duplicated, ...assignments]);
      toast.success('Assignment duplicated as draft!');
    }
  };

  // Student Submits Assignment
  const submitAssignment = (assignmentId, studentId, studentName, submissionData) => {
    const assignment = assignments.find(a => a.id === assignmentId);
    if (!assignment) return;

    // Check if past deadline
    const isLate = new Date() > new Date(assignment.deadline + 'T23:59:59');

    const newSubmission = {
      id: 'sub' + (submissions.length + 1) + Math.random().toString(36).substr(2, 4),
      assignmentId,
      studentId,
      studentName,
      submittedAt: new Date().toISOString(),
      fileName: submissionData.fileName || 'submission.pdf',
      fileSize: submissionData.fileSize || '1.2 MB',
      notes: submissionData.notes || '',
      status: isLate ? 'Late' : 'Submitted',
      marks: null,
      feedback: null
    };

    // Remove any existing pending/submitted ones for this assignment and student to simulate resubmission
    setSubmissions([
      newSubmission,
      ...submissions.filter(s => !(s.assignmentId === assignmentId && s.studentId === studentId))
    ]);

    // Send notification
    addNotification({
      title: 'Assignment Submitted',
      message: `You submitted "${assignment.title}" successfully.`,
      type: 'submission'
    });

    toast.success('Assignment submitted successfully!');
  };

  // Delete Student Submission
  const deleteSubmission = (assignmentId, studentId) => {
    setSubmissions(submissions.filter(s => !(s.assignmentId === assignmentId && s.studentId === studentId)));
    toast.success('Submission cancelled/removed successfully!');
  };

  // Grade/Review Submission
  const gradeSubmission = (submissionId, marks, feedback) => {
    setSubmissions(submissions.map(s => {
      if (s.id === submissionId) {
        // Send Notification to student (mock)
        const assignment = assignments.find(a => a.id === s.assignmentId);
        addNotification({
          title: 'Assignment Evaluated',
          message: `Your submission for "${assignment?.title || 'Assignment'}" has been reviewed. Score: ${marks}/${assignment?.totalMarks || 50}`,
          type: 'grading'
        });

        return {
          ...s,
          marks: Number(marks),
          feedback,
          status: 'Reviewed'
        };
      }
      return s;
    }));
    toast.success('Submission graded successfully!');
  };

  // Helper to add dynamic notifications
  const addNotification = ({ title, message, type }) => {
    const newNotify = {
      id: 'n' + (notifications.length + 1) + Math.random().toString(36).substr(2, 4),
      title,
      message,
      type,
      createdAt: new Date().toISOString(),
      read: false
    };
    setNotifications([newNotify, ...notifications]);
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  return (
    <AssignmentContext.Provider value={{
      assignments,
      submissions,
      notifications,
      addAssignment,
      updateAssignment,
      deleteAssignment,
      duplicateAssignment,
      submitAssignment,
      deleteSubmission,
      gradeSubmission,
      addNotification,
      markAllNotificationsAsRead,
      clearNotifications
    }}>
      {children}
    </AssignmentContext.Provider>
  );
};

export const useAssignments = () => useContext(AssignmentContext);
