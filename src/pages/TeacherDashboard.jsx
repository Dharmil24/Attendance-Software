import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';
import { 
  Users, 
  Calendar, 
  Clock, 
  ClipboardCheck,
  CheckCircle2,
  XCircle,
  ChevronRight
} from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { statsData, timetableData } from '../data/mockData';

const TeacherDashboard = () => {
  const { user } = useAuth();
  const stats = statsData.teacher;
  const navigate = useNavigate();

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold dark:text-white md:text-3xl">Hello, {user?.name}</h1>
          <p className="text-slate-500 dark:text-slate-400">Manage your classes and students.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => toast('Test Scheduler coming soon!')}>Schedule Test</Button>
          <Button onClick={() => navigate('/teacher/attendance')}>Mark Attendance</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Today's Classes", value: stats.todayClasses, icon: Calendar, color: "text-blue-600", bg: "bg-blue-50" },
          { label: "Total Students", value: stats.totalStudents, icon: Users, color: "text-purple-600", bg: "bg-purple-50" },
          { label: "Pending Leaves", value: stats.pendingLeaves, icon: Clock, color: "text-amber-600", bg: "bg-amber-50" },
          { label: "Upcoming Tests", value: stats.upcomingTests, icon: ClipboardCheck, color: "text-emerald-600", bg: "bg-emerald-50" },
        ].map((stat, i) => (
          <Card key={i} className="flex items-center gap-4">
            <div className={`rounded-2xl ${stat.bg} p-3 dark:bg-slate-800`}>
              <stat.icon className={`h-6 w-6 ${stat.color}`} />
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">{stat.label}</p>
              <p className="text-2xl font-bold text-slate-900 dark:text-white">{stat.value}</p>
            </div>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Today's Schedule */}
        <Card className="lg:col-span-2">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-bold dark:text-white">Today's Schedule</h2>
            <button className="text-sm font-semibold text-blue-600 hover:underline">View Full Timetable</button>
          </div>
          <div className="space-y-4">
            {timetableData.slice(0, 3).map((item, i) => (
              <div key={i} className="flex items-center gap-4 rounded-2xl border border-slate-100 p-4 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-800/50">
                <div className="flex flex-col items-center border-r border-slate-100 pr-4 dark:border-slate-800">
                  <p className="text-sm font-bold text-slate-900 dark:text-white">{item.time.split(' - ')[0]}</p>
                  <p className="text-xs text-slate-400">AM</p>
                </div>
                <div className="flex-1">
                  <p className="font-bold text-slate-900 dark:text-white">
                    {item.mon === 'Break' ? 'Recess' : `Grade ${user?.classes?.[i % user?.classes?.length]}: ${user?.subjects?.[i % user?.subjects?.length] || item.mon}`}
                  </p>
                  <p className="text-xs text-slate-500">Room {302 + i} • Building B</p>
                </div>
                <Button size="sm" variant={item.mon === 'Break' ? 'secondary' : 'primary'}>
                  {item.mon === 'Break' ? 'Lunch' : 'Mark'}
                </Button>
              </div>
            ))}
          </div>
        </Card>

        {/* Quick Actions / Notifications */}
        <div className="space-y-6">
          <Card>
            <h3 className="mb-4 font-bold dark:text-white">Pending Leave Requests</h3>
            <div className="space-y-4">
              {[
                { name: 'Emma Wilson', reason: 'Fever', status: 'Recent' },
                { name: 'Noah Brown', reason: 'Medical', status: '1h ago' },
              ].map((req, i) => (
                <div key={i} className="flex items-center justify-between border-b border-slate-50 pb-3 last:border-0 dark:border-slate-800">
                  <div>
                    <p className="text-sm font-semibold dark:text-slate-100">{req.name}</p>
                    <p className="text-xs text-slate-500">{req.reason}</p>
                  </div>
                  <div className="flex gap-1">
                    <button className="rounded-lg p-1 text-emerald-500 hover:bg-emerald-50"><CheckCircle2 className="h-5 w-5" /></button>
                    <button className="rounded-lg p-1 text-rose-500 hover:bg-rose-50"><XCircle className="h-5 w-5" /></button>
                  </div>
                </div>
              ))}
            </div>
            <Button variant="outline" className="mt-4 w-full text-xs">View All Requests</Button>
          </Card>

          <Card className="bg-blue-600 text-white">
            <h3 className="mb-2 font-bold">Upcoming Exam</h3>
            <p className="text-sm text-blue-100">Math Finals for 10-A starts in 2 days. Prepare the question papers.</p>
            <button className="mt-4 flex items-center gap-1 text-sm font-semibold hover:underline">
              Go to Planner <ChevronRight className="h-4 w-4" />
            </button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default TeacherDashboard;
