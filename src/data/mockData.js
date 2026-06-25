export const mockUsers = {
  principal: {
    id: 'p1',
    name: 'Dr. Sarah Wilson',
    role: 'principal',
    email: 'principal@school.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
  },
  teacher: {
    id: 't1',
    name: 'Mr. James Miller',
    role: 'teacher',
    email: 'teacher@school.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=James',
    subjects: ['Mathematics', 'Physics'],
    classes: ['10-A', '12-B'],
  },
  student: {
    id: 's1',
    name: 'Alex Johnson',
    role: 'student',
    email: 'student@school.com',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex',
    class: '10-A',
    rollNo: '24',
    parentName: 'Michael Johnson',
    contactNo: '+1 987-654-3210',
    address: '123 Main St, Apartment 4B, Springfield, IL 62701'
  }
};

export const statsData = {
  principal: {
    totalStudents: 1250,
    totalTeachers: 85,
    presentStudents: 1180,
    absentStudents: 70,
    pendingLeaves: 12,
    totalClasses: 45,
  },
  teacher: {
    todayClasses: 4,
    pendingLeaves: 3,
    totalStudents: 120,
    upcomingTests: 2,
  },
  student: {
    attendancePercentage: 92,
    presentDays: 165,
    absentDays: 15,
    upcomingTests: 3,
    feesStatus: 'Paid',
  }
};

export const attendanceData = [
  { name: 'Mon', present: 95, absent: 5 },
  { name: 'Tue', present: 92, absent: 8 },
  { name: 'Wed', present: 98, absent: 2 },
  { name: 'Thu', present: 94, absent: 6 },
  { name: 'Fri', present: 91, absent: 9 },
];

export const studentsList = [
  { id: 1, name: 'Alex Johnson', class: '10-A', rollNo: '24', attendance: '92%', fees: 'Paid', parentName: 'Michael Johnson', contactNo: '+1 987-654-3210', address: '123 Main St, Apt 4B, Springfield' },
  { id: 2, name: 'Emma Wilson', class: '10-A', rollNo: '15', attendance: '88%', fees: 'Pending', parentName: 'David Wilson', contactNo: '+1 987-654-3211', address: '456 Oak St, Springfield' },
  { id: 3, name: 'Noah Brown', class: '10-B', rollNo: '08', attendance: '95%', fees: 'Paid', parentName: 'Sarah Brown', contactNo: '+1 987-654-3212', address: '789 Pine Rd, Springfield' },
  { id: 4, name: 'Olivia Davis', class: '12-C', rollNo: '32', attendance: '78%', fees: 'Due', parentName: 'James Davis', contactNo: '+1 987-654-3213', address: '321 Elm St, Springfield' },
  { id: 5, name: 'Liam Garcia', class: '11-A', rollNo: '11', attendance: '96%', fees: 'Paid', parentName: 'Maria Garcia', contactNo: '+1 987-654-3214', address: '654 Maple Ave, Springfield' },
];

export const teachersList = [
  { id: 1, name: 'James Miller', subject: 'Mathematics', experience: '8 years', classes: ['10-A', '12-B'] },
  { id: 2, name: 'Sophia Moore', subject: 'English', experience: '5 years', classes: ['9-B', '11-A'] },
  { id: 3, name: 'Ethan Taylor', subject: 'Physics', experience: '12 years', classes: ['12-A', '12-B'] },
];

export const leaveRequests = [
  { id: 1, name: 'Emma Wilson', role: 'Student', reason: 'Fever', date: '2024-05-20', status: 'Pending' },
  { id: 2, name: 'Sophia Moore', role: 'Teacher', reason: 'Personal work', date: '2024-05-22', status: 'Approved' },
  { id: 3, name: 'Liam Garcia', role: 'Student', reason: 'Family Function', date: '2024-05-21', status: 'Rejected' },
];

export const timetableData = [
  { time: '08:00 - 09:00', mon: 'Math', tue: 'Physics', wed: 'Chemistry', thu: 'Math', fri: 'English' },
  { time: '09:00 - 10:00', mon: 'English', tue: 'Math', wed: 'Biology', thu: 'History', fri: 'Physics' },
  { time: '10:00 - 10:30', mon: 'Break', tue: 'Break', wed: 'Break', thu: 'Break', fri: 'Break' },
  { time: '10:30 - 11:30', mon: 'Physics', tue: 'Chemistry', wed: 'Math', thu: 'English', fri: 'History' },
];
