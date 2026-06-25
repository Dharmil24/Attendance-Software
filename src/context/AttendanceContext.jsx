import React, { createContext, useContext, useState, useEffect } from 'react';
import toast from 'react-hot-toast';

const AttendanceContext = createContext();

// Populate mock attendance history for Student 's1' (Alex Johnson)
// for the months of April and May 2026 to show a beautiful heatmap.
const generateMockHeatmapData = () => {
  const data = {};
  const subjects = ['Mathematics', 'Physics', 'Chemistry', 'English', 'History'];
  const teachers = {
    'Mathematics': 'Prof. James Miller',
    'Physics': 'Dr. Sarah Wilson',
    'Chemistry': 'Prof. Ethan Taylor',
    'English': 'Prof. Sophia Moore',
    'History': 'Prof. Sarah Wilson'
  };

  // Generate for April 2026 (30 days) and May 2026 (31 days)
  const years = [2026];
  const months = [3, 4]; // April is index 3, May is index 4

  years.forEach(year => {
    months.forEach(month => {
      const daysInMonth = new Date(year, month + 1, 0).getDate();
      for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const dayOfWeek = new Date(year, month, day).getDay();

        // 0 = Sunday, 6 = Saturday (Holidays)
        if (dayOfWeek === 0 || dayOfWeek === 6) {
          data[dateStr] = { status: 'Holiday', remarks: 'Weekend Holiday' };
        } else {
          // Normal school days - generate dynamic status
          let status = 'Present';
          let timing = '08:00 AM';
          let remarks = 'On Time';

          const rand = Math.random();
          if (rand < 0.08) {
            status = 'Absent';
            remarks = 'Medical Leave';
            timing = 'N/A';
          } else if (rand < 0.22) {
            status = 'Late';
            remarks = 'Late Entry (Traffic)';
            timing = '08:15 AM';
          }

          // Pick random subject of the day
          const subject = subjects[Math.floor(Math.random() * subjects.length)];

          data[dateStr] = {
            status,
            subject,
            teacher: teachers[subject],
            timing,
            remarks
          };
        }
      }
    });
  });

  return data;
};

// Initial student list with roll numbers and profile image avatars
const initialStudents = [
  { id: 's1', name: 'Alex Johnson', rollNo: '24', class: '10-A', lastAttendance: 'Present', attendancePercentage: 92, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex', parentName: 'Robert Johnson', parentPhone: '919876543210' },
  { id: 's2', name: 'Emma Wilson', rollNo: '12', class: '10-A', lastAttendance: 'Present', attendancePercentage: 94, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma', parentName: 'John Wilson', parentPhone: '919825012345' },
  { id: 's3', name: 'Noah Brown', rollNo: '08', class: '10-A', lastAttendance: 'Absent', attendancePercentage: 86, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Noah', parentName: 'David Brown', parentPhone: '919426098765' },
  { id: 's4', name: 'Sophia Smith', rollNo: '19', class: '10-A', lastAttendance: 'Present', attendancePercentage: 98, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia', parentName: 'Richard Smith', parentPhone: '919898011223' },
  { id: 's5', name: 'Olivia Davis', rollNo: '05', class: '10-A', lastAttendance: 'Late', attendancePercentage: 89, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Olivia', parentName: 'Joseph Davis', parentPhone: '919724033445' },
  { id: 's6', name: 'Liam Garcia', rollNo: '14', class: '10-A', lastAttendance: 'Present', attendancePercentage: 91, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Liam', parentName: 'Charles Garcia', parentPhone: '919638055667' },
  { id: 's7', name: 'Mason Martinez', rollNo: '22', class: '10-A', lastAttendance: 'Present', attendancePercentage: 95, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mason', parentName: 'Thomas Martinez', parentPhone: '919510077889' },
  { id: 's8', name: 'Lucas Rodriguez', rollNo: '17', class: '10-A', lastAttendance: 'Absent', attendancePercentage: 83, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Lucas', parentName: 'Daniel Rodriguez', parentPhone: '919408099001' }
];

// Leaderboard data based on perfect attendance
const initialLeaderboard = [
  { name: 'Sophia Smith', class: '10-A', percentage: 98.4, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sophia' },
  { name: 'Mason Martinez', class: '10-A', percentage: 95.8, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Mason' },
  { name: 'Emma Wilson', class: '10-A', percentage: 94.2, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Emma' },
  { name: 'Alex Johnson', class: '10-A', percentage: 92.5, avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alex' }
];

export const AttendanceProvider = ({ children }) => {
  const [students, setStudents] = useState(initialStudents);
  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem('school_erp_attendance_history');
    return saved ? JSON.parse(saved) : generateMockHeatmapData();
  });
  const [leaderboard, setLeaderboard] = useState(initialLeaderboard);
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Attendance Submitted', message: 'Attendance for Class 10-A was submitted successfully by James Miller.', type: 'submitted', time: '2 mins ago' },
    { id: 2, title: 'Low Attendance Warning', message: 'Noah Brown has fallen below 85% attendance.', type: 'warning', time: '1 hour ago' }
  ]);

  // Current Streak Calculation for Alex Johnson (s1)
  const [attendanceStreak, setAttendanceStreak] = useState(14); // Mock active streak

  useEffect(() => {
    localStorage.setItem('school_erp_attendance_history', JSON.stringify(history));
  }, [history]);

  // Bulk Attendance Markers
  const saveDailyAttendance = (dateStr, studentAttendanceMap) => {
    const updatedHistory = { ...history };
    
    Object.keys(studentAttendanceMap).forEach(studentId => {
      // If it's the main logged in student 's1', save to their heatmap directly
      if (studentId === 's1') {
        updatedHistory[dateStr] = {
          status: studentAttendanceMap[studentId],
          subject: 'General Class',
          teacher: 'Prof. James Miller',
          timing: studentAttendanceMap[studentId] === 'Late' ? '08:12 AM' : '08:00 AM',
          remarks: studentAttendanceMap[studentId] === 'Present' ? 'On Time' : studentAttendanceMap[studentId] === 'Late' ? 'Late Entry' : 'Absent'
        };
      }
    });

    setHistory(updatedHistory);

    // Update students percentages dynamically for simulated UI feel
    setStudents(prevStudents => prevStudents.map(student => {
      const status = studentAttendanceMap[student.id];
      if (!status) return student;

      let newPercentage = student.attendancePercentage;
      if (status === 'Present') newPercentage = Math.min(100, student.attendancePercentage + 0.3);
      if (status === 'Absent') newPercentage = Math.max(0, student.attendancePercentage - 1.2);

      return {
        ...student,
        lastAttendance: status,
        attendancePercentage: parseFloat(newPercentage.toFixed(1))
      };
    }));

    // Trigger Success Notification
    addNotification({
      title: 'Attendance Saved',
      message: `Daily class attendance records updated successfully.`,
      type: 'submitted'
    });

    toast.success('Attendance submitted successfully!');
  };

  const addNotification = ({ title, message, type }) => {
    setNotifications(prev => [
      {
        id: Date.now(),
        title,
        message,
        type,
        time: 'Just now'
      },
      ...prev
    ]);
  };

  return (
    <AttendanceContext.Provider value={{
      students,
      history,
      leaderboard,
      notifications,
      attendanceStreak,
      saveDailyAttendance,
      addNotification
    }}>
      {children}
    </AttendanceContext.Provider>
  );
};

export const useAttendance = () => useContext(AttendanceContext);
