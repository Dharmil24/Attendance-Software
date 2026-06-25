import React from 'react';
import { Trophy, TrendingUp, BookOpen, ChevronRight, Award, FileText } from 'lucide-react';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

const StudentTestResults = () => {
  const subjects = [
    { name: 'Mathematics', score: 92, total: 100, rank: 3, icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-50' },
    { name: 'Physics', score: 88, total: 100, rank: 5, icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
    { name: 'Chemistry', score: 95, total: 100, rank: 1, icon: Award, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { name: 'English', score: 85, total: 100, rank: 12, icon: FileText, color: 'text-amber-600', bg: 'bg-amber-50' },
  ];

  const chartData = subjects.map(s => ({ name: s.name, score: s.score }));

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
        <div>
          <h1 className="text-2xl font-bold dark:text-white md:text-3xl">My Test Results</h1>
          <p className="text-slate-500 dark:text-slate-400">Detailed performance analysis across all subjects.</p>
        </div>
        <Button className="gap-2">Download Report Card</Button>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <Card className="flex items-center gap-4 border-emerald-100 bg-emerald-50 dark:bg-emerald-900/10 dark:border-emerald-900/30">
          <div className="rounded-2xl bg-emerald-600 p-3 text-white"><Trophy className="h-6 w-6" /></div>
          <div><p className="text-xs font-bold text-emerald-600 uppercase tracking-widest">Overall Rank</p><p className="text-3xl font-bold dark:text-white">#04</p></div>
        </Card>
        <Card className="flex items-center gap-4 border-blue-100 bg-blue-50 dark:bg-blue-900/10 dark:border-blue-900/30">
          <div className="rounded-2xl bg-blue-600 p-3 text-white"><TrendingUp className="h-6 w-6" /></div>
          <div><p className="text-xs font-bold text-blue-600 uppercase tracking-widest">Average Percentage</p><p className="text-3xl font-bold dark:text-white">90.5%</p></div>
        </Card>
        <Card className="flex items-center gap-4 border-indigo-100 bg-indigo-50 dark:bg-indigo-900/10 dark:border-indigo-900/30">
          <div className="rounded-2xl bg-indigo-600 p-3 text-white"><Award className="h-6 w-6" /></div>
          <div><p className="text-xs font-bold text-indigo-600 uppercase tracking-widest">A+ Grades</p><p className="text-3xl font-bold dark:text-white">03</p></div>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card className="p-6">
          <h2 className="mb-8 text-lg font-bold dark:text-white">Subject-wise Performance</h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical">
                <XAxis type="number" hide domain={[0, 100]} />
                <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={100} tick={{ fontSize: 12, fontWeight: 'bold' }} />
                <Tooltip cursor={{ fill: 'transparent' }} />
                <Bar dataKey="score" radius={[0, 10, 10, 0]} barSize={32}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b'][index % 4]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <div className="space-y-4">
          <h2 className="text-lg font-bold dark:text-white ml-2">Recent Test Detailed Scores</h2>
          {subjects.map((sub, i) => (
            <Card key={i} className="flex items-center justify-between p-4 transition-all hover:scale-[1.02] cursor-pointer">
              <div className="flex items-center gap-4">
                <div className={`rounded-xl ${sub.bg} p-2.5 dark:bg-slate-800`}><sub.icon className={`h-5 w-5 ${sub.color}`} /></div>
                <div>
                  <h3 className="font-bold text-slate-900 dark:text-white">{sub.name}</h3>
                  <p className="text-xs text-slate-500 font-medium">Rank: {sub.rank} in class</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-slate-900 dark:text-white">{sub.score}<span className="text-xs text-slate-400 font-normal">/100</span></p>
                <div className="mt-1 h-1.5 w-24 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div className={`h-full rounded-full ${sub.color.replace('text', 'bg')}`} style={{ width: `${sub.score}%` }} />
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentTestResults;
