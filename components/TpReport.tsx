import React, { useState, useMemo } from 'react';
import { Student, AssessmentRecord, StandardPembelajaran } from '../types';
import { FileBarChart, Printer, AlertCircle } from 'lucide-react';

interface TpReportProps {
  students: Student[];
  assessments: AssessmentRecord[];
  standards: StandardPembelajaran[];
}

const TpReport: React.FC<TpReportProps> = ({ students, assessments, standards }) => {
  const [selectedStandard, setSelectedStandard] = useState<string>(standards[0]?.code || '');

  const currentStandard = standards.find(s => s.code === selectedStandard);

  // Group students by TP
  const groupedData = useMemo(() => {
    const groups: Record<number, Student[]> = { 0: [], 1: [], 2: [], 3: [], 4: [], 5: [], 6: [] };
    
    students.forEach(student => {
      const record = assessments.find(a => a.studentId === student.id && a.spCode === selectedStandard);
      const tp = record ? record.tp : 0; // 0 means not assessed yet
      if (groups[tp]) {
        groups[tp].push(student);
      }
    });

    return groups;
  }, [students, assessments, selectedStandard]);

  const getHeaderColor = (tp: number) => {
     switch (tp) {
      case 6: return 'bg-emerald-600';
      case 5: return 'bg-green-600';
      case 4: return 'bg-blue-600';
      case 3: return 'bg-yellow-500';
      case 1: 
      case 2: return 'bg-red-600';
      default: return 'bg-slate-500';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Print Header - Visible only during printing */}
      <div className="hidden print:block font-sans mb-6">
        <div className="text-center border-b-2 border-slate-800 pb-4 mb-6">
            <h1 className="text-xl font-bold uppercase text-slate-900">Senarai Prestasi Murid Mengikut TP</h1>
            <p className="text-sm text-slate-600 mt-1">Sesi Persekolahan 2024/2025</p>
        </div>
        
        <div className="grid grid-cols-2 gap-4 text-sm mb-6 bg-slate-50 p-4 rounded border border-slate-200">
            <div>
                <p className="mb-1"><span className="font-bold w-32 inline-block">Kelas:</span> 6 Al-Ikhlas</p>
                <p className="mb-1"><span className="font-bold w-32 inline-block">Mata Pelajaran:</span> Bahasa Melayu</p>
                <p className="mb-1"><span className="font-bold w-32 inline-block">Guru:</span> Amirul Fahmi bin Yusup</p>
            </div>
            <div>
                 <p className="mb-1"><span className="font-bold">Standard Pembelajaran (SP):</span> {selectedStandard}</p>
                 <p className="text-slate-700 mt-1 italic leading-relaxed">{currentStandard?.description}</p>
            </div>
        </div>
      </div>

      {/* Controls - Hidden during printing */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 print:hidden">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div className="w-full md:w-2/3">
            <label className="block text-sm font-medium text-slate-700 mb-2">Pilih Standard Pembelajaran (SP) untuk Dianalisis</label>
            <select
              value={selectedStandard}
              onChange={(e) => setSelectedStandard(e.target.value)}
              className="w-full rounded-lg border-slate-300 border p-2.5 text-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
            >
              {standards.map((s) => (
                <option key={s.code} value={s.code}>
                  {s.code} - {s.category} ({s.description.substring(0, 80)}...)
                </option>
              ))}
            </select>
          </div>
          <button 
            onClick={() => window.print()}
            className="flex items-center px-4 py-2.5 bg-slate-800 text-white rounded-lg hover:bg-slate-700 transition-colors text-sm font-medium"
          >
            <Printer size={16} className="mr-2" />
            Cetak Senarai
          </button>
        </div>
        
        {currentStandard && (
            <div className="mt-4 text-sm text-slate-600">
                <span className="font-bold">Deskripsi SP:</span> {currentStandard.description}
            </div>
        )}
      </div>

      {/* Report Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 print:grid-cols-2 print:gap-4">
        {[6, 5, 4, 3, 2, 1, 0].map((tp) => {
          const studentList = groupedData[tp];
          if (tp === 0 && studentList.length === 0) return null; // Hide "Belum Ditaksir" if empty

          return (
            <div key={tp} className={`rounded-xl border shadow-sm overflow-hidden flex flex-col mb-6 print:mb-4 break-inside-avoid print:break-inside-avoid ${tp === 0 ? 'border-dashed border-slate-300' : 'border-slate-200'} bg-white print:border-slate-300 print:shadow-none`}>
              <div className={`p-3 text-white font-bold flex justify-between items-center ${getHeaderColor(tp)} print:bg-slate-100 print:text-slate-900 print:border-b print:border-slate-300`}>
                <span>{tp === 0 ? 'Belum Ditaksir' : `Tahap Penguasaan ${tp}`}</span>
                <span className="bg-white/20 px-2 py-0.5 rounded text-xs print:bg-slate-200 print:text-slate-800">{studentList.length} Murid</span>
              </div>
              
              <div className="p-4 flex-1">
                {studentList.length > 0 ? (
                  <ul className="space-y-2">
                    {studentList.map((s, idx) => (
                      <li key={s.id} className="text-sm flex items-start border-b border-slate-50 last:border-0 pb-1 last:pb-0 mb-1 last:mb-0 print:border-slate-100">
                        <span className="text-slate-400 w-6 text-xs mt-0.5 print:text-slate-600">{idx + 1}.</span>
                        <span className="text-slate-700 font-medium print:text-slate-900">{s.name}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-slate-400 min-h-[50px]">
                    <span className="text-xs italic">Tiada murid</span>
                  </div>
                )}
              </div>
              
              {/* Footer hint for intervention */}
              {(tp === 1 || tp === 2) && studentList.length > 0 && (
                 <div className="bg-red-50 p-2 text-xs text-red-700 flex items-center justify-center border-t border-red-100 print:bg-white print:text-red-600 print:border-red-200">
                    <AlertCircle size={12} className="mr-1" /> Perlu Bimbingan & Pemulihan
                 </div>
              )}
            </div>
          );
        })}
      </div>
      
       {/* Print Footer */}
      <div className="hidden print:flex mt-8 text-[10px] text-slate-400 justify-between border-t border-slate-200 pt-2">
         <p>Dicetak pada: {new Date().toLocaleString('ms-MY')}</p>
         <p>Sistem Rekod Transit PBD</p>
      </div>
    </div>
  );
};

export default TpReport;