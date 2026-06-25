import React from 'react';
import { useAssignments } from '../../context/AssignmentContext';
import { 
  TrendingUp, 
  Award, 
  Clock, 
  AlertTriangle, 
  CheckCircle,
  FileText,
  User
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

const TeacherHomeworkAnalytics = () => {
  const { submissions, assignments } = useAssignments();

  // Pie chart data: Assignment completion rate
  const submittedCount = submissions.filter(s => s.status === 'Submitted').length;
  const reviewedCount = submissions.filter(s => s.status === 'Reviewed').length;
  const lateCount = submissions.filter(s => s.status === 'Late').length;
  const totalStudentsExpected = 25 * assignments.filter(a => a.status === 'Published').length; // Mock calculation
  const pendingCount = Math.max(0, totalStudentsExpected - (submittedCount + reviewedCount + lateCount));

  const pieData = [
    { name: 'Reviewed', value: reviewedCount, color: '#10b981' },
    { name: 'On-Time Pending Review', value: submittedCount, color: '#3b82f6' },
    { name: 'Late Submissions', value: lateCount, color: '#f43f5e' },
    { name: 'Incomplete / Pending', value: pendingCount, color: '#f59e0b' },
  ];

  // Bar chart data: Subject-wise Average Scores
  const subjectScores = [
    { subject: 'Mathematics', average: 92, count: 12 },
    { subject: 'Physics', average: 88, count: 8 },
    { subject: 'Chemistry', average: 94, count: 10 },
    { subject: 'English', average: 85, count: 15 },
  ];

  // Area chart data: Weekly Submission trend (submissions over last 5 weeks)
  const submissionTrend = [
    { week: 'Week 1', submissions: 45, averageScore: 78 },
    { week: 'Week 2', submissions: 52, averageScore: 82 },
    { week: 'Week 3', submissions: 40, averageScore: 80 },
    { week: 'Week 4', submissions: 68, averageScore: 88 },
    { week: 'Week 5', submissions: 58, averageScore: 89 },
  ];

  // Lists of student data
  const topStudents = [
    { name: 'Alex Johnson', class: '10-A', average: '96.2%', rank: 1 },
    { name: 'Noah Brown', class: '10-B', average: '95.0%', rank: 2 },
    { name: 'Emma Wilson', class: '10-A', average: '94.8%', rank: 3 },
  ];

  const frequentlyLateStudents = [
    { name: 'Emma Wilson', class: '10-A', lateCount: 2, lastSubject: 'Mathematics' },
    { name: 'Olivia Davis', class: '12-C', lateCount: 1, lastSubject: 'English' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold dark:text-white md:text-3xl">Homework & Assignment Analytics</h1>
        <p className="text-slate-500 dark:text-slate-400">High-fidelity metrics reflecting class performances.</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left Side: Completion Rate (Pie) & Performance (Bar) */}
        <div className="space-y-8 lg:col-span-2">
          {/* Submission Trends (Area Chart) */}
          <Card className="p-6">
            <h2 className="text-lg font-bold dark:text-white mb-6 flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-blue-600" /> Weekly Homework Submission Trend
            </h2>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={submissionTrend}>
                  <defs>
                    <linearGradient id="colorSub" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="week" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.05)' }} />
                  <Area type="monotone" dataKey="submissions" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorSub)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </Card>

          {/* Subject Average Scores (Bar Chart) */}
          <Card className="p-6">
            <h2 className="text-lg font-bold dark:text-white mb-6 flex items-center gap-2">
              <Award className="h-5 w-5 text-indigo-600" /> Subject-wise Performance Average
            </h2>
            <div className="h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={subjectScores}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="subject" axisLine={false} tickLine={false} />
                  <YAxis axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.05)' }} />
                  <Bar dataKey="average" fill="#6366f1" radius={[8, 8, 0, 0]} barSize={40} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Right Side: Completion Pie & Highlight Lists */}
        <div className="space-y-8">
          {/* Assignment Completion Rate (Pie Chart) */}
          <Card className="p-6">
            <h2 className="text-lg font-bold dark:text-white mb-4">Overall Completion Rate</h2>
            <div className="h-56 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            
            {/* Pie Legends */}
            <div className="space-y-2 mt-4 text-xs font-semibold">
              {pieData.map((item, i) => (
                <div key={i} className="flex items-center justify-between text-slate-600 dark:text-slate-400">
                  <div className="flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span>{item.name}</span>
                  </div>
                  <span>{item.value} units</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Top Performers */}
          <Card className="p-6">
            <h3 className="text-base font-bold dark:text-white mb-4 flex items-center gap-1.5">
              <CheckCircle className="h-5 w-5 text-emerald-500" /> Top Performing Students
            </h3>
            <div className="space-y-4">
              {topStudents.map((st, i) => (
                <div key={i} className="flex items-center justify-between border-b border-slate-50 pb-3 last:border-0 last:pb-0 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-xl bg-emerald-50 flex items-center justify-center font-bold text-emerald-600 text-xs">
                      #{st.rank}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{st.name}</p>
                      <p className="text-[10px] text-slate-400">Standard {st.class}</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-emerald-600">{st.average}</span>
                </div>
              ))}
            </div>
          </Card>

          {/* Frequently Late Submission */}
          <Card className="p-6">
            <h3 className="text-base font-bold dark:text-white mb-4 flex items-center gap-1.5">
              <AlertTriangle className="h-5 w-5 text-rose-500" /> Frequently Late Submissions
            </h3>
            <div className="space-y-4">
              {frequentlyLateStudents.map((st, i) => (
                <div key={i} className="flex items-center justify-between border-b border-slate-50 pb-3 last:border-0 last:pb-0 dark:border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-xl bg-rose-50 flex items-center justify-center font-bold text-rose-600 text-xs">
                      <Clock className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-200">{st.name}</p>
                      <p className="text-[10px] text-slate-400">Standard {st.class} • Last: {st.lastSubject}</p>
                    </div>
                  </div>
                  <span className="text-xs font-bold bg-rose-50 text-rose-600 px-2 py-0.5 rounded-full dark:bg-rose-950/20">{st.lateCount} Late</span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TeacherHomeworkAnalytics;
