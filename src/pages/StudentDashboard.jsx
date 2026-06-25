import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { 
  CalendarCheck, 
  Calendar, 
  ClipboardList, 
  CreditCard,
  ArrowRight,
  Clock,
  BookOpen
} from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { statsData, timetableData } from '../data/mockData';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';

import { useAuth } from '../context/AuthContext';

const StudentDashboard = () => {
  const { user } = useAuth();
  const stats = statsData.student;
  const navigate = useNavigate();
  
  const attendancePieData = [
    { name: 'Present', value: stats.presentDays, color: '#3b82f6' },
    { name: 'Absent', value: stats.absentDays, color: '#f43f5e' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold dark:text-white md:text-3xl">Welcome, {user?.name}</h1>
        <p className="text-slate-500 dark:text-slate-400">Track your progress and attendance.</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-4">
        {/* Left Side - Stats & Progress */}
        <div className="space-y-8 lg:col-span-3">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <Card className="flex flex-col items-center justify-center p-8 text-center">
              <div className="mb-4 h-24 w-24">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={attendancePieData}
                      innerRadius={30}
                      outerRadius={45}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {attendancePieData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">{stats.attendancePercentage}%</p>
              <p className="text-sm font-medium text-slate-500">Overall Attendance</p>
            </Card>

            <Card className="p-8 cursor-pointer hover:shadow-md transition-shadow" onClick={() => navigate('/student/tests')}>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-50 dark:bg-slate-800">
                <ClipboardList className="h-6 w-6 text-purple-600" />
              </div>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">{stats.upcomingTests}</p>
              <p className="text-sm font-medium text-slate-500">Upcoming Tests</p>
              <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-purple-600">
                View Schedule <ArrowRight className="h-3 w-3" />
              </div>
            </Card>

            <Card className="p-8 cursor-pointer hover:shadow-md transition-shadow" onClick={() => toast('Payment gateway coming soon!')}>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 dark:bg-slate-800">
                <CreditCard className="h-6 w-6 text-emerald-600" />
              </div>
              <p className="text-3xl font-bold text-slate-900 dark:text-white">{stats.feesStatus}</p>
              <p className="text-sm font-medium text-slate-500">Fees Status</p>
              <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-emerald-600">
                Download Receipt <ArrowRight className="h-3 w-3" />
              </div>
            </Card>
          </div>

          <Card className="p-6">
            <h2 className="mb-6 text-lg font-bold dark:text-white">Monthly Attendance Trend</h2>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={[
                  { month: 'Jan', percentage: 95 },
                  { month: 'Feb', percentage: 88 },
                  { month: 'Mar', percentage: 92 },
                  { month: 'Apr', percentage: 90 },
                  { month: 'May', percentage: 94 },
                ]}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} domain={[0, 100]} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                  />
                  <Line type="monotone" dataKey="percentage" stroke="#3b82f6" strokeWidth={3} dot={{ r: 4, fill: '#3b82f6' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </Card>
        </div>

        {/* Right Side - Schedule & Profile Quick View */}
        <div className="space-y-8">
          <Card className="p-6">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-lg font-bold dark:text-white">Today's Timetable</h2>
              <Clock className="h-5 w-5 text-slate-400" />
            </div>
            <div className="space-y-6">
              {timetableData.slice(0, 3).map((period, i) => (
                <div key={i} className="relative pl-6 border-l-2 border-slate-100 dark:border-slate-800 pb-1">
                  <div className={`absolute -left-1.5 top-0 h-3 w-3 rounded-full ${period.mon === 'Break' ? 'bg-amber-400' : 'bg-blue-600'}`} />
                  <p className="text-xs font-semibold text-slate-400 uppercase">{period.time}</p>
                  <p className="font-bold text-slate-900 dark:text-white">{period.mon}</p>
                  {period.mon !== 'Break' && <p className="text-xs text-slate-500">Prof. Miller • Room 102</p>}
                </div>
              ))}
            </div>
            <Button variant="outline" className="mt-6 w-full text-xs" onClick={() => navigate('/student/timetable')}>View Full Timetable</Button>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-indigo-600 to-blue-700 text-white">
            <BookOpen className="h-8 w-8 mb-4 opacity-50" />
            <h3 className="text-xl font-bold mb-2">Study Smart</h3>
            <p className="text-sm text-indigo-100 mb-6">Your Physics exam is in 2 days. Revise Chapter 4 & 5 today.</p>
            <Button variant="secondary" className="w-full bg-white/20 text-white border-0 hover:bg-white/30" onClick={() => toast.success('Learning resources unlocked!')}>Get Resources</Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
