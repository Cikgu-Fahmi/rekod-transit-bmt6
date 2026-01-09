import React, { useMemo } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { AssessmentRecord, Student, StandardPembelajaran } from '../types';
import { Users, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

interface DashboardProps {
  students: Student[];
  assessments: AssessmentRecord[];
  standards: StandardPembelajaran[];
}

const COLORS = ['#ef4444', '#f97316', '#eab308', '#84cc16', '#22c55e', '#15803d'];

const Dashboard: React.FC<DashboardProps> = ({ students, assessments }) => {
  
  const stats = useMemo(() => {
    if (assessments.length === 0) return { avgTp: 0, completion: 0, distribution: [] };

    const totalRecords = assessments.length;
    const totalTp = assessments.reduce((acc, curr) => acc + curr.tp, 0);
    const avgTp = (totalTp / totalRecords).toFixed(2);

    // TP Distribution
    const dist = [0, 0, 0, 0, 0, 0]; // Index 0 = TP1, Index 5 = TP6
    assessments.forEach(a => {
      if (a.tp >= 1 && a.tp <= 6) dist[a.tp - 1]++;
    });

    const distributionData = dist.map((count, index) => ({
      name: `TP ${index + 1}`,
      value: count
    }));

    return {
      avgTp,
      completion: totalRecords,
      distribution: distributionData
    };
  }, [assessments]);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center space-x-4">
          <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
            <Users size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Jumlah Murid</p>
            <h3 className="text-2xl font-bold text-slate-800">{students.length}</h3>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center space-x-4">
          <div className="p-3 bg-emerald-100 text-emerald-600 rounded-full">
            <TrendingUp size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Purata TP Kelas</p>
            <h3 className="text-2xl font-bold text-slate-800">{stats.avgTp}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center space-x-4">
          <div className="p-3 bg-purple-100 text-purple-600 rounded-full">
            <CheckCircle size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Rekod Pentaksiran</p>
            <h3 className="text-2xl font-bold text-slate-800">{stats.completion}</h3>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex items-center space-x-4">
          <div className="p-3 bg-amber-100 text-amber-600 rounded-full">
            <AlertCircle size={24} />
          </div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Perlu Bimbingan (TP1-2)</p>
            <h3 className="text-2xl font-bold text-slate-800">
              {stats.distribution.slice(0, 2).reduce((a, b) => a + b.value, 0)}
            </h3>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Taburan Tahap Penguasaan (TP)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={stats.distribution}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  cursor={{fill: '#f1f5f9'}}
                  contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                  {stats.distribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-4">Peratusan Pencapaian</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={stats.distribution}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  fill="#8884d8"
                  paddingAngle={5}
                  dataKey="value"
                  label={({name, percent}) => percent > 0 ? `${name} (${(percent * 100).toFixed(0)}%)` : ''}
                >
                  {stats.distribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
