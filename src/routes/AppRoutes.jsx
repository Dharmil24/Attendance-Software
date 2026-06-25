import { Routes, Route, Navigate } from 'react-router-dom';
import Login from '../pages/auth/Login';
import DashboardLayout from '../components/layout/DashboardLayout';
import PrincipalDashboard from '../pages/PrincipalDashboard';
import PrincipalTeachers from '../pages/PrincipalTeachers';
import PrincipalStudents from '../pages/PrincipalStudents';
import PrincipalFees from '../pages/PrincipalFees';
import PrincipalLeaves from '../pages/PrincipalLeaves';
import PrincipalAttendance from '../pages/PrincipalAttendance';
import TeacherDashboard from '../pages/TeacherDashboard';
import TeacherAttendance from '../pages/TeacherAttendance';
import StudentDashboard from '../pages/StudentDashboard';
import StudentAttendance from '../pages/StudentAttendance';
import StudentLeaves from '../pages/StudentLeaves';
import StudentTestResults from '../pages/StudentTestResults';
import TimetablePage from '../pages/Timetable';
import CommonProfile from '../pages/CommonProfile';
import AnnouncementsPage from '../pages/Announcements';
import WeeklyTests from '../pages/WeeklyTests';

// Route protections
import ProtectedRoute from './ProtectedRoute';
import RoleBasedRoute from './RoleBasedRoute';

// Homework & Assignments Module Page Imports
import TeacherAssignments from '../pages/teacher/TeacherAssignments';
import CreateAssignment from '../pages/teacher/CreateAssignment';
import TeacherSubmissions from '../pages/teacher/TeacherSubmissions';
import TeacherHomeworkAnalytics from '../pages/teacher/TeacherHomeworkAnalytics';
import StudentAssignments from '../pages/student/StudentAssignments';
import StudentAssignmentDetails from '../pages/student/StudentAssignmentDetails';
import PrincipalAssignments from '../pages/principal/PrincipalAssignments';
import SchoolChatHub from '../pages/SchoolChatHub';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      
      {/* Protected Principal Routes */}
      <Route 
        path="/principal" 
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRole="principal">
              <DashboardLayout />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<PrincipalDashboard />} />
        <Route path="teachers" element={<PrincipalTeachers />} />
        <Route path="students" element={<PrincipalStudents />} />
        <Route path="assignments" element={<PrincipalAssignments />} />
        <Route path="attendance" element={<PrincipalAttendance />} />
        <Route path="chat" element={<SchoolChatHub />} />
        <Route path="fees" element={<PrincipalFees />} />
        <Route path="timetable" element={<TimetablePage />} />
        <Route path="leaves" element={<PrincipalLeaves />} />
        <Route path="tests" element={<WeeklyTests role="principal" />} />
        <Route path="announcements" element={<AnnouncementsPage />} />
        <Route path="settings" element={<CommonProfile />} />
      </Route>

      {/* Protected Teacher Routes */}
      <Route 
        path="/teacher" 
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRole="teacher">
              <DashboardLayout />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<TeacherDashboard />} />
        <Route path="assignments" element={<TeacherAssignments />} />
        <Route path="assignments/create" element={<CreateAssignment />} />
        <Route path="assignments/edit/:id" element={<CreateAssignment />} />
        <Route path="assignments/submissions" element={<TeacherSubmissions />} />
        <Route path="assignments/analytics" element={<TeacherHomeworkAnalytics />} />
        <Route path="chat" element={<SchoolChatHub />} />
        <Route path="timetable" element={<TimetablePage title="My Timetable" />} />
        <Route path="attendance" element={<TeacherAttendance />} />
        <Route path="leaves" element={<PrincipalLeaves />} />
        <Route path="tests" element={<WeeklyTests role="teacher" />} />
        <Route path="announcements" element={<AnnouncementsPage />} />
        <Route path="profile" element={<CommonProfile />} />
        <Route path="settings" element={<CommonProfile />} />
      </Route>

      {/* Protected Student Routes */}
      <Route 
        path="/student" 
        element={
          <ProtectedRoute>
            <RoleBasedRoute allowedRole="student">
              <DashboardLayout />
            </RoleBasedRoute>
          </ProtectedRoute>
        }
      >
        <Route index element={<Navigate to="dashboard" replace />} />
        <Route path="dashboard" element={<StudentDashboard />} />
        <Route path="assignments" element={<StudentAssignments />} />
        <Route path="assignments/details/:id" element={<StudentAssignmentDetails />} />
        <Route path="chat" element={<SchoolChatHub />} />
        <Route path="attendance" element={<StudentAttendance />} />
        <Route path="timetable" element={<TimetablePage title="Class Timetable" />} />
        <Route path="tests" element={<StudentTestResults />} />
        <Route path="leaves" element={<StudentLeaves />} />
        <Route path="announcements" element={<AnnouncementsPage />} />
        <Route path="profile" element={<CommonProfile />} />
        <Route path="settings" element={<CommonProfile />} />
      </Route>

      <Route path="/" element={<Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
};

export default AppRoutes;
