import React, { useState } from 'react';
import { Student, AssessmentRecord, StandardPembelajaran, GeneratedComment } from '../types';
import { User, Sparkles, Download, RefreshCw, Award } from 'lucide-react';
import { generateStudentComment } from '../services/geminiService';

interface StudentReportProps {
  students: Student[];
  assessments: AssessmentRecord[];
  standards: StandardPembelajaran[];
}

const StudentReport: React.FC<StudentReportProps> = ({ students, assessments, standards }) => {
  const [selectedStudentId, setSelectedStudentId] = useState<string>(students[0]?.id || '');
  const [aiComment, setAiComment] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const student = students.find(s => s.id === selectedStudentId);
  const studentAssessments = assessments.filter(a => a.studentId === selectedStudentId);

  const handleGenerateComment = async () => {
    if (!student) return;
    setIsLoading(true);
    const comment = await generateStudentComment(student, assessments, standards);
    setAiComment(comment);
    setIsLoading(false);
  };

  if (!student) return <div>Data murid tidak dijumpai.</div>;

  // Group assessments by category
  const categories = Array.from(new Set(standards.map(s => s.category)));

  // Calculate Overall TP (TP Keseluruhan)
  // Logic: Only consider MENDENGAR DAN BERTUTUR, MEMBACA, and MENULIS
  const coreCategories = [
    'KEMAHIRAN MENDENGAR DAN BERTUTUR',
    'KEMAHIRAN MEMBACA',
    'KEMAHIRAN MENULIS'
  ];

  const coreAssessments = studentAssessments.filter(a => {
    const std = standards.find(s => s.code === a.spCode);
    return std && coreCategories.includes(std.category);
  });

  const overallTp = coreAssessments.length > 0
    ? Math.round(coreAssessments.reduce((sum, a) => sum + a.tp, 0) / coreAssessments.length)
    : 0;

  const getTpColor = (tp: number) => {
    if (tp === 6) return 'bg-emerald-500';
    if (tp === 5) return 'bg-green-500';
    if (tp === 4) return 'bg-blue-500';
    if (tp === 3) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 animate-in slide-in-from-bottom-4 duration-500">
      {/* Student Selector */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4 print:hidden">
        <div>
           <h2 className="text-xl font-bold text-slate-800">Pelaporan Individu Murid</h2>
           <p className="text-slate-500 text-sm">Lihat prestasi dan jana ulasan PBD.</p>
        </div>
        <select
          value={selectedStudentId}
          onChange={(e) => {
            setSelectedStudentId(e.target.value);
            setAiComment(''); // Reset comment on change
          }}
          className="min-w-[250px] rounded-lg border-slate-300 border p-2.5 text-sm focus:ring-2 focus:ring-emerald-500 outline-none"
        >
          {students.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
        </select>
      </div>

      {/* Report Card */}
      <div className="bg-white rounded-xl shadow-lg border border-slate-200 overflow-hidden print:shadow-none print:border-0">
        <div className="bg-slate-900 text-white p-8 relative overflow-hidden">
          {/* Decorative Background */}
          <div className="absolute top-0 right-0 p-4 opacity-10">
              <Award size={150} className="text-white" />
          </div>

          <div className="flex flex-col md:flex-row items-start justify-between relative z-10 gap-6">
             <div className="flex items-center space-x-5">
                <div className="h-20 w-20 bg-emerald-500 rounded-full flex items-center justify-center text-3xl font-bold border-4 border-slate-800 shadow-xl">
                  {student.name.charAt(0)}
                </div>
                <div>
                  <h1 className="text-2xl font-bold uppercase tracking-wide">{student.name}</h1>
                  <div className="flex flex-wrap items-center gap-x-4 mt-2 text-slate-300 text-sm">
                    <span className="flex items-center"><User size={14} className="mr-1"/> 6 Al-Ikhlas</span>
                    <span className="hidden md:inline">|</span>
                    <span>{student.gender}</span>
                    <span className="hidden md:inline">|</span>
                    <span className="font-mono">ID: {student.id}</span>
                  </div>
                </div>
             </div>

             {/* Overall TP Badge */}
             <div className="flex flex-col items-end">
                <div className="bg-white/10 backdrop-blur-sm p-4 rounded-xl border border-white/20 text-center min-w-[140px]">
                    <span className="text-xs text-slate-300 uppercase tracking-wider font-semibold">TP Keseluruhan</span>
                    <div className="text-4xl font-extrabold mt-1 text-white">
                        {overallTp > 0 ? overallTp : '-'}
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 block">(Teras Sahaja)</span>
                </div>
             </div>
          </div>
        </div>

        <div className="p-8 space-y-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
             {categories.map(cat => {
                const catStandards = standards.filter(s => s.category === cat);
                const catAssessments = studentAssessments.filter(a => catStandards.some(s => s.code === a.spCode));
                // Calculate average and round to nearest integer
                const avg = catAssessments.length > 0 
                  ? Math.round(catAssessments.reduce((sum, a) => sum + a.tp, 0) / catAssessments.length)
                  : 0;
                
                const isCore = coreCategories.includes(cat);

                return (
                  <div key={cat} className={`p-5 rounded-xl border transition-all ${isCore ? 'bg-slate-50 border-slate-200' : 'bg-white border-slate-100 opacity-80'}`}>
                    <div className="flex justify-between items-start mb-2">
                        <p className={`text-xs font-bold uppercase tracking-wider ${isCore ? 'text-slate-600' : 'text-slate-400'}`}>
                            {cat}
                        </p>
                        {isCore && <Award size={14} className="text-emerald-500" />}
                    </div>
                    <div className="flex items-end space-x-2">
                        <p className="text-3xl font-bold text-slate-800">{avg > 0 ? avg : '-'}</p>
                        <p className="text-xs text-slate-400 mb-1.5 font-medium">/ 6</p>
                    </div>
                    <div className="w-full bg-slate-200 h-1.5 rounded-full mt-3 overflow-hidden">
                        <div 
                            className={`h-full rounded-full ${getTpColor(avg)}`} 
                            style={{ width: `${(avg / 6) * 100}%` }}
                        ></div>
                    </div>
                    <p className="text-[10px] text-slate-400 mt-2 text-right">{catAssessments.length}/{catStandards.length} dinilai</p>
                  </div>
                );
             })}
          </div>

          {/* AI Comments Section */}
          <div className="bg-indigo-50 rounded-xl p-6 border border-indigo-100 relative overflow-hidden print:bg-white print:border-slate-200">
             <div className="absolute top-0 right-0 p-4 opacity-10 print:hidden">
               <Sparkles size={100} className="text-indigo-600" />
             </div>
             
             <div className="relative z-10">
               <div className="flex items-center justify-between mb-4 print:hidden">
                 <h3 className="text-lg font-bold text-indigo-900 flex items-center">
                   <Sparkles size={20} className="mr-2 text-indigo-600" />
                   Ulasan Guru (AI Generated)
                 </h3>
                 <button
                   onClick={handleGenerateComment}
                   disabled={isLoading}
                   className="flex items-center px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors disabled:opacity-50 shadow-sm"
                 >
                   {isLoading ? <RefreshCw className="animate-spin mr-2" size={16} /> : <Sparkles className="mr-2" size={16} />}
                   {aiComment ? 'Jana Semula' : 'Jana Ulasan'}
                 </button>
               </div>
               
               {/* Print Only Header for Comment */}
               <h3 className="hidden print:block text-lg font-bold text-slate-800 mb-2">Ulasan Guru</h3>

               {isLoading ? (
                  <div className="h-24 flex items-center justify-center text-indigo-400 animate-pulse bg-white/50 rounded-lg">
                    Sedang menganalisis data murid...
                  </div>
               ) : aiComment ? (
                 <div className="prose prose-sm text-slate-700 bg-white p-5 rounded-lg border border-indigo-100 shadow-sm print:border-0 print:shadow-none print:p-0">
                   <p>{aiComment}</p>
                 </div>
               ) : (
                 <div className="text-indigo-400 text-sm italic p-4 bg-white/50 rounded-lg border border-indigo-100 border-dashed flex flex-col items-center justify-center h-24 print:hidden">
                   <span>Klik butang "Jana Ulasan" untuk mendapatkan ulasan automatik.</span>
                 </div>
               )}
             </div>
          </div>

          {/* Detailed Table */}
          <div className="print:break-before-page">
            <h3 className="text-lg font-bold text-slate-800 mb-4 border-b pb-2">Perincian Standard Pembelajaran</h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="text-left text-slate-500 border-b border-slate-200 bg-slate-50">
                    <th className="py-3 px-4 w-24 rounded-tl-lg">Kod SP</th>
                    <th className="py-3 px-4">Standard Pembelajaran</th>
                    <th className="py-3 px-4 w-24 text-center rounded-tr-lg">TP</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {standards.map(std => {
                    const record = studentAssessments.find(a => a.spCode === std.code);
                    return (
                      <tr key={std.code} className="group hover:bg-slate-50 break-inside-avoid">
                        <td className="py-3 px-4 font-mono text-xs text-slate-500 align-top">{std.code}</td>
                        <td className="py-3 px-4 text-slate-700 align-top">
                            <span className="block mb-1 font-medium text-xs text-slate-400 uppercase">{std.category}</span>
                            {std.description}
                        </td>
                        <td className="py-3 px-4 text-center align-top">
                          {record ? (
                             <span className={`inline-flex items-center justify-center w-8 h-8 rounded-full font-bold text-sm shadow-sm ${
                               record.tp >= 5 ? 'bg-emerald-100 text-emerald-700' :
                               record.tp >= 3 ? 'bg-blue-100 text-blue-700' :
                               'bg-red-100 text-red-700'
                             }`}>
                               {record.tp}
                             </span>
                          ) : (
                            <span className="text-slate-300">-</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
        
        <div className="bg-slate-50 p-4 border-t border-slate-200 flex justify-end print:hidden">
          <button 
             onClick={() => window.print()}
             className="flex items-center px-4 py-2 bg-slate-800 text-white rounded-lg hover:bg-slate-700 text-sm font-medium transition-colors shadow-sm"
          >
            <Download size={16} className="mr-2" />
            Cetak Laporan
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentReport;