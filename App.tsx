import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AssessmentTable from './components/AssessmentTable';
import StudentReport from './components/StudentReport';
import TpReport from './components/TpReport';
import { AssessmentRecord, Student, StandardPembelajaran } from './types';
import { STUDENTS_6_AL_IKHLAS, DSKP_BM_TAHUN_6 } from './constants';
import { BookOpen } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [assessments, setAssessments] = useState<AssessmentRecord[]>([]);

  // Load dummy data on mount if empty (simulating persistence or initial state)
  useEffect(() => {
    // Generate some random initial data for demo purposes
    if (assessments.length === 0) {
      const initialData: AssessmentRecord[] = [];
      STUDENTS_6_AL_IKHLAS.forEach(student => {
        // Randomly assign TP for first few standards for each student
        DSKP_BM_TAHUN_6.slice(0, 5).forEach(std => {
          if (Math.random() > 0.2) { // 80% chance to have a record
            initialData.push({
              studentId: student.id,
              spCode: std.code,
              tp: Math.floor(Math.random() * 4) + 3, // Random TP between 3-6
              date: new Date().toISOString()
            });
          }
        });
      });
      setAssessments(initialData);
    }
  }, []);

  const handleUpdateAssessment = (studentId: string, spCode: string, tp: number, date: string) => {
    setAssessments(prev => {
      const existingIndex = prev.findIndex(a => a.studentId === studentId && a.spCode === spCode);
      if (existingIndex >= 0) {
        const newArr = [...prev];
        newArr[existingIndex] = { ...newArr[existingIndex], tp, date: date };
        return newArr;
      } else {
        return [...prev, { studentId, spCode, tp, date: date }];
      }
    });
  };

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard students={STUDENTS_6_AL_IKHLAS} assessments={assessments} standards={DSKP_BM_TAHUN_6} />;
      case 'assessment':
        return (
          <AssessmentTable 
            students={STUDENTS_6_AL_IKHLAS} 
            standards={DSKP_BM_TAHUN_6} 
            assessments={assessments}
            onUpdateAssessment={handleUpdateAssessment}
          />
        );
      case 'analysis':
        return (
          <TpReport 
            students={STUDENTS_6_AL_IKHLAS}
            assessments={assessments}
            standards={DSKP_BM_TAHUN_6}
          />
        );
      case 'students':
      case 'report': // Alias for students view essentially, but showing details
        return (
           <StudentReport 
             students={STUDENTS_6_AL_IKHLAS} 
             assessments={assessments}
             standards={DSKP_BM_TAHUN_6}
           />
        );
      case 'dskp':
        return (
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-200 animate-in fade-in">
            <h2 className="text-xl font-bold mb-6 flex items-center">
              <BookOpen className="mr-2 text-emerald-600" />
              Rujukan DSKP Bahasa Melayu Tahun 6
            </h2>
            <div className="grid grid-cols-1 gap-4">
              {DSKP_BM_TAHUN_6.map(s => (
                <div key={s.code} className="p-4 border border-slate-100 rounded-lg hover:border-emerald-200 hover:bg-emerald-50 transition-colors">
                  <div className="flex items-center mb-1">
                    <span className="font-mono font-bold text-emerald-700 bg-emerald-100 px-2 py-1 rounded text-xs mr-3">
                      {s.code}
                    </span>
                    <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">{s.category}</span>
                  </div>
                  <p className="text-slate-700">{s.description}</p>
                </div>
              ))}
            </div>
          </div>
        );
      default:
        return <Dashboard students={STUDENTS_6_AL_IKHLAS} assessments={assessments} standards={DSKP_BM_TAHUN_6} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />
      
      <main className="flex-1 ml-64 p-8 print:ml-0 print:p-0">
        <header className="mb-8 flex justify-between items-center print:hidden">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">
              {currentView === 'dashboard' && 'Dashboard Prestasi'}
              {currentView === 'assessment' && 'Pentaksiran Bilik Darjah'}
              {currentView === 'analysis' && 'Laporan Analisis TP'}
              {(currentView === 'students' || currentView === 'report') && 'Profil & Pelaporan Murid'}
              {currentView === 'dskp' && 'Rujukan Standard'}
            </h1>
            <p className="text-slate-500 text-sm mt-1">Kelas: 6 Al-Ikhlas | Subjek: Bahasa Melayu</p>
          </div>
          <div className="flex items-center space-x-2">
            <span className="h-3 w-3 bg-emerald-500 rounded-full animate-pulse"></span>
            <span className="text-sm text-emerald-700 font-medium">Sistem Aktif</span>
          </div>
        </header>

        {renderContent()}
      </main>
    </div>
  );
};

export default App;