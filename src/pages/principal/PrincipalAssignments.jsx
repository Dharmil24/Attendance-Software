import React, { useState } from 'react';
import { useAssignments } from '../../context/AssignmentContext';
import { 
  Users, 
  BookOpen, 
  Clock, 
  CheckCircle, 
  TrendingUp, 
  ShieldAlert, 
  AlertTriangle,
  Award,
  BarChart2
} from 'lucide-react';
import Card from '../../components/common/Card';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  BarChart, 
  Bar, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip 
} from 'recharts';

const PrincipalAssignments = () => {
  const { assignments, submissions } = useAssignments();

  // Metric Calculation
  const totalCreated = assignments.length;
  const publishedCount = assignments.filter(a => a.status === 'Published').length;
  const pendingReviewCount = submissions.filter(s => s.status === 'Submitted' || s.status === 'Late').length;
  const completedReviewCount = submissions.filter(s => s.status === 'Reviewed').length;
  
  // Simulated Completion Rate
  const overallSubmissionRate = 91; // %

  // Teacher activity metrics (Assignments created by each teacher)
  const teacherActivityData = [
    { name: 'James Miller', assignments: 8, reviewed: 6, subject: 'Math/Physics' },
    { name: 'Sophia Moore', assignments: 5, reviewed: 5, subject: 'English' },
    { name: 'Ethan Taylor', assignments: 7, reviewed: 4, subject: 'Chemistry' },
    { name: 'Sarah Wilson', assignments: 2, reviewed: 2, subject: 'History' },
  ];

  // Weekly Student Engagement trends
  const engagementTrend = [
    { week: 'Week 1', engagement: 88 },
    { week: 'Week 2', engagement: 91 },
    { week: 'Week 3', engagement: 89 },
    { week: 'Week 4', engagement: 94 },
    { week: 'Week 5', engagement: 93 },
  ];

  // Weak Performance classes checklist
  const weakClassesList = [
    { className: 'Class 12-C', average: '74%', weakSubject: 'English', teacherName: 'Sophia Moore', alert: 'High Risk' },
    { className: 'Class 10-B', average: '79%', weakSubject: 'Chemistry', teacherName: 'Ethan Taylor', alert: 'Moderate' },
  ];

  // Class-wise submission analytics
  const classAnalytics = [
    { class: '10-A', students: 25, completed: 23, pending: 2, rate: '92%' },
    { class: '10-B', students: 24, completed: 20, pending: 4, rate: '83%' },
    { class: '11-A', students: 30, completed: 29, pending: 1, rate: '96%' },
    { class: '12-C', students: 28, completed: 21, pending: 7, rate: '75%' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold dark:text-white md:text-3xl">Homework & Assignment Monitoring</h1>
        <p className="text-slate-500 dark:text-slate-400">Principal's ERP hub for tracking homework completion and teacher reviews.</p>
      </div>

      {/* Metrics Summary */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        <Card className="flex items-center gap-4">
          <div className="rounded-2xl bg-blue-50 p-3 dark:bg-slate-800"><BookOpen className="h-6 w-6 text-blue-600" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Total Assignments</p>
            <p className="text-2xl font-bold dark:text-white">{totalCreated}</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="rounded-2xl bg-emerald-50 p-3 dark:bg-slate-800"><TrendingUp className="h-6 w-6 text-emerald-500" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Overall Submission Rate</p>
            <p className="text-2xl font-bold text-emerald-500">{overallSubmissionRate}%</p>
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
          <div className="rounded-2xl bg-indigo-50 p-3 dark:bg-slate-800"><CheckCircle className="h-6 w-6 text-indigo-600" /></div>
          <div>
            <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">Reviewed Homework</p>
            <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{completedReviewCount}</p>
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left Columns: Charts */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Weekly Engagement Trend */}
          <Card className="p-6">
            <h2 className="text-lg font-bold dark:text-white mb-6 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-600" /> Student Engagement & Submission Rate (%)
            </h2>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={engagementTrend}>
                  <defs>
                    <linearGradient id="colorEngage" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="week" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} domain={[50, 100]} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.05)' }} />
                  <Area type="monotone" dataKey="engagement" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorEngage)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Teacher Activity Monitor */}
          <Card className="p-6">
            <h2 className="text-lg font-bold dark:text-white mb-6 flex items-center gap-2">
              <BarChart2 className="h-5 w-5 text-indigo-600" /> Teacher Homework & Evaluation Activity
            </h2>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={teacherActivityData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.05)' }} />
                  <Bar dataKey="assignments" name="Created Assignments" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={25} />
                  <Bar dataKey="reviewed" name="Reviewed Submissions" fill="#8b5cf6" radius={[6, 6, 0, 0]} barSize={25} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Right Columns: Weak Performance checklist & Class Analytics */}
        <div className="space-y-8">
          {/* Actionable Alerts: Weak Performance Classes */}
          <Card className="p-6">
            <h3 className="text-base font-bold dark:text-white mb-4 flex items-center gap-1.5">
              <ShieldAlert className="h-5 w-5 text-rose-500 animate-pulse" /> Weak Performance Alerts
            </h3>
            <div className="space-y-4">
              {weakClassesList.map((wc, i) => (
                <div key={i} className="rounded-2xl border border-rose-100 p-4 dark:border-rose-950/20 bg-rose-50/30 dark:bg-rose-950/10 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-rose-900 dark:text-rose-300">{wc.className}</span>
                    <span className="text-[10px] font-bold bg-rose-50 text-rose-600 px-2 py-0.5 rounded-full dark:bg-rose-950/20">
                      Average: {wc.average}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500">
                    Weakness detected in <span className="font-bold text-slate-700 dark:text-slate-300">{wc.weakSubject}</span> taught by {wc.teacherName}.
                  </p>
                </div>
              ))}
            </div>
          </Card>

          {/* Class-wise Engagement table */}
          <Card className="p-6">
            <h3 className="text-base font-bold dark:text-white mb-4">Class Submission Rates</h3>
            <div className="space-y-4">
              {classAnalytics.map((cls, i) => (
                <div key={i} className="space-y-2 border-b border-slate-50 pb-3 last:border-0 last:pb-0 dark:border-slate-800">
                  <div className="flex justify-between text-sm">
                    <span className="font-bold dark:text-slate-100">Class {cls.class}</span>
                    <span className="font-extrabold text-blue-600 dark:text-blue-400">{cls.rate}</span>
                  </div>
                  
                  {/* Progress bar */}
                  <div className="h-1.5 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div 
                      className={`h-full rounded-full ${
                        parseInt(cls.rate) >= 90 ? 'bg-emerald-500' 
                        : parseInt(cls.rate) >= 80 ? 'bg-blue-500' 
                        : 'bg-rose-500'
                      }`} 
                      style={{ width: cls.rate }} 
                    />
                  </div>
                  <p className="text-[10px] text-slate-400 font-semibold">{cls.completed}/{cls.students} Solved • {cls.pending} Outstanding</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default PrincipalAssignments;
