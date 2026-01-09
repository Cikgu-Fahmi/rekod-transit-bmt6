export enum Gender {
  MALE = 'Lelaki',
  FEMALE = 'Perempuan'
}

export interface Student {
  id: string;
  name: string;
  gender: Gender;
}

export interface StandardPembelajaran {
  code: string;
  description: string;
  category: 'KEMAHIRAN MENDENGAR DAN BERTUTUR' | 'KEMAHIRAN MEMBACA' | 'KEMAHIRAN MENULIS' | 'ASPEK TATABAHASA' | 'ASPEK SENI BAHASA';
}

export interface AssessmentRecord {
  studentId: string;
  spCode: string;
  tp: number; // Tahap Penguasaan 1-6
  date: string;
}

export interface GeneratedComment {
  studentId: string;
  comment: string;
  dateGenerated: string;
}