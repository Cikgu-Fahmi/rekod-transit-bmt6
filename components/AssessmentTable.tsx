import React, { useState } from 'react';
import { Student, StandardPembelajaran, AssessmentRecord } from '../types';
import { Save, Search, Calendar } from 'lucide-react';

interface AssessmentTableProps {
  students: Student[];
  standards: StandardPembelajaran[];
  assessments: AssessmentRecord[];
  onUpdateAssessment: (studentId: string, spCode: string, tp: number, date: string) => void;
}

const AssessmentTable: React.FC<AssessmentTableProps> = ({ 
  students, 
  standards, 
  assessments, 
  onUpdateAssessment 
}) => {
  const [selectedStandard, setSelectedStandard] = useState<string>(standards[0]?.code || '');
  const [searchTerm, setSearchTerm] = useState('');
  const [assessmentDate, setAssessmentDate] = useState<string>(new Date().toISOString().split('T')[0]);

  const currentStandard = standards.find(s => s.code === selectedStandard);

  const getAssessment = (studentId: string) => {
    return assessments.find(a => a.studentId === studentId && a.spCode === selectedStandard);
  };

  const filteredStudents = students.filter(s => 
    s.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <label className="block text-sm font-medium text-slate-700 mb-2">Pilih Standard Pembelajaran (SP)</label>
            <select
              value={selectedStandard}
              onChange={(e) => setSelectedStandard(e.target.value)}
              className="w-full rounded-lg border-slate-300 border p-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
            >
              {standards.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.code} - {s.category} ({s.description.substring(0, 50)}...)
                </option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Tarikh Pentaksiran</label>
            <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="date" 
                  value={assessmentDate}
                  onChange={(e) => setAssessmentDate(e.target.value)}
                  className="w-full pl-10 rounded-lg border-slate-300 border p-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                />
             </div>
          </div>

          <div>
             <label className="block text-sm font-medium text-slate-700 mb-2">Carian Murid</label>
             <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Cari nama murid..." 
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 rounded-lg border-slate-300 border p-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                />
             </div>
          </div>
        </div>

        {currentStandard && (
            <div className="mt-4 p-3 bg-slate-50 rounded-lg border border-slate-100">
                <p className="text-sm text-slate-600 font-medium">Standard Pembelajaran: {currentStandard.code}</p>
                <p className="text-sm text-slate-500 italic mt-1">{currentStandard.description}</p>
            </div>
        )}
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-700 font-semibold border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 w-12 text-center">#</th>
                <th className="px-6 py-4">Nama Murid</th>
                <th className="px-6 py-4 w-32 text-center">Jantina</th>
                <th className="px-6 py-4 min-w-[300px] text-center">Tahap Penguasaan (TP)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredStudents.map((student, index) => {
                const assessment = getAssessment(student.id);
                const currentTp = assessment ? assessment.tp : 0;
                
                return (
                  <tr key={student.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 text-center text-slate-500">{index + 1}</td>
                    <td className="px-6 py-4 font-medium text-slate-900">
                      {student.name}
                      <div className="text-[10px] text-slate-400 mt-0.5">{student.id}</div>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        student.gender === 'Lelaki' ? 'bg-blue-100 text-blue-800' : 'bg-pink-100 text-pink-800'
                      }`}>
                        {student.gender}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col items-center">
                        <div className="flex justify-center space-x-2">
                          {[1, 2, 3, 4, 5, 6].map((tp) => (
                            <button
                              key={tp}
                              onClick={() => onUpdateAssessment(student.id, selectedStandard, tp, assessmentDate)}
                              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all duration-200 ${
                                currentTp === tp
                                  ? 'bg-emerald-600 text-white shadow-md scale-110 ring-2 ring-emerald-300'
                                  : 'bg-slate-100 text-slate-400 hover:bg-slate-200'
                              }`}
                              title={`Tetapkan TP ${tp}`}
                            >
                              {tp}
                            </button>
                          ))}
                        </div>
                        {assessment && (
                          <div className="text-[10px] text-slate-400 mt-2 flex items-center">
                            <Calendar size={10} className="mr-1" />
                            {new Date(assessment.date).toLocaleDateString('ms-MY')}
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredStudents.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-slate-400">
                    Tiada murid dijumpai.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
      
      <div className="fixed bottom-6 right-6">
        <div className="bg-slate-800 text-white px-4 py-2 rounded-full shadow-lg flex items-center space-x-2 text-sm">
          <Save size={16} />
          <span>Data disimpan secara automatik</span>
        </div>
      </div>
    </div>
  );
};

export default AssessmentTable;