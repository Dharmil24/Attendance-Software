import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  CalendarCheck, 
  CreditCard, 
  Clock, 
  FileText, 
  ClipboardCheck, 
  Bell, 
  Settings, 
  LogOut,
  BookOpen,
  MessageSquare,
  School
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { twMerge } from 'tailwind-merge';

const Sidebar = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = {
    principal: [
      { path: '/principal/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
      { path: '/principal/teachers', icon: Users, label: 'Teachers' },
      { path: '/principal/students', icon: GraduationCap, label: 'Students' },
      { path: '/principal/chat', icon: MessageSquare, label: 'School Comm Hub' },
      { path: '/principal/assignments', icon: BookOpen, label: 'Homework Monitoring' },
      { path: '/principal/attendance', icon: CalendarCheck, label: 'Attendance' },
      { path: '/principal/fees', icon: CreditCard, label: 'Fees' },
      { path: '/principal/timetable', icon: Clock, label: 'Timetable' },
      { path: '/principal/leaves', icon: FileText, label: 'Leave Requests' },
      { path: '/principal/tests', icon: ClipboardCheck, label: 'Weekly Tests' },
      { path: '/principal/announcements', icon: Bell, label: 'Announcements' },
      { path: '/principal/settings', icon: Settings, label: 'Settings' },
    ],
    teacher: [
      { path: '/teacher/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
      { path: '/teacher/chat', icon: MessageSquare, label: 'School Comm Hub' },
      { path: '/teacher/assignments', icon: BookOpen, label: 'Assignments' },
      { path: '/teacher/assignments/submissions', icon: ClipboardCheck, label: 'Submissions' },
      { path: '/teacher/assignments/analytics', icon: FileText, label: 'Homework Analytics' },
      { path: '/teacher/timetable', icon: Clock, label: 'My Timetable' },
      { path: '/teacher/attendance', icon: CalendarCheck, label: 'Mark Attendance' },
      { path: '/teacher/leaves', icon: FileText, label: 'Student Leaves' },
      { path: '/teacher/tests', icon: ClipboardCheck, label: 'Test Marks' },
      { path: '/teacher/announcements', icon: Bell, label: 'Notifications' },
      { path: '/teacher/profile', icon: Settings, label: 'Profile' },
    ],
    student: [
      { path: '/student/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
      { path: '/student/chat', icon: MessageSquare, label: 'School Comm Hub' },
      { path: '/student/assignments', icon: BookOpen, label: 'Assignments' },
      { path: '/student/attendance', icon: CalendarCheck, label: 'My Attendance' },
      { path: '/student/timetable', icon: Clock, label: 'Timetable' },
      { path: '/student/tests', icon: ClipboardCheck, label: 'Test Results' },
      { path: '/student/leaves', icon: FileText, label: 'Leave Application' },
      { path: '/student/announcements', icon: Bell, label: 'Notifications' },
      { path: '/student/profile', icon: Settings, label: 'Profile' },
    ]
  };

  const currentMenu = menuItems[user?.role] || [];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={onClose}
        />
      )}

      <aside className={twMerge(
        "fixed inset-y-0 left-0 z-50 w-72 transform border-r border-slate-100 bg-white transition-transform duration-300 ease-in-out dark:border-slate-800 dark:bg-slate-900 md:static md:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="flex h-20 items-center gap-3 px-8">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 shadow-lg shadow-blue-200 dark:shadow-none">
              <School className="h-6 w-6 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">EduCore Pro</span>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 overflow-y-auto px-4 py-4 scrollbar-hide">
            <p className="mb-4 px-4 text-xs font-semibold uppercase tracking-wider text-slate-400">Main Menu</p>
            {currentMenu.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={({ isActive }) => twMerge(
                  "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all",
                  isActive 
                    ? "bg-blue-50 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400" 
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                )}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Logout Section */}
          <div className="border-t border-slate-100 p-4 dark:border-slate-800">
            <button 
              onClick={handleLogout}
              className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-red-500 transition-all hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              <LogOut className="h-5 w-5" />
              Sign Out
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
