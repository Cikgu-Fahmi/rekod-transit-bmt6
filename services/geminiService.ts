import { GoogleGenAI, Type } from "@google/genai";
import { Student, AssessmentRecord, StandardPembelajaran } from '../types';

// Ensure API Key is available
const apiKey = process.env.API_KEY || '';

const ai = new GoogleGenAI({ apiKey });

export const generateStudentComment = async (
  student: Student,
  assessments: AssessmentRecord[],
  standards: StandardPembelajaran[]
): Promise<string> => {
  if (!apiKey) {
    return "Sila masukkan API Key dalam persekitaran pembangunan anda untuk menggunakan ciri AI ini.";
  }

  // Filter assessments for this student
  const studentAssessments = assessments.filter(a => a.studentId === student.id);
  
  if (studentAssessments.length === 0) {
    return "Tiada data pentaksiran direkodkan untuk murid ini.";
  }

  // Construct a prompt summary
  let performanceSummary = `Nama Murid: ${student.name}\nJantina: ${student.gender}\n\nRekod Pentaksiran:\n`;
  
  studentAssessments.forEach(assessment => {
    const standard = standards.find(s => s.code === assessment.spCode);
    if (standard) {
      performanceSummary += `- Kod ${standard.code} (${standard.category}): TP ${assessment.tp} (${standard.description})\n`;
    }
  });

  performanceSummary += `\nArahan: Berdasarkan data di atas, tuliskan satu perenggan ulasan guru yang profesional, membina, dan menggalakkan dalam Bahasa Melayu untuk dimasukkan ke dalam pelaporan PBD. Fokus kepada kekuatan murid dan cadangan penambahbaikan jika ada TP rendah (TP 1-3). Jangan sebut kod SP secara teknikal, sebaliknya sebut kemahiran yang dikuasai.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: performanceSummary,
      config: {
        temperature: 0.7,
        maxOutputTokens: 300,
      }
    });

    return response.text || "Gagal menjana ulasan.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Terdapat ralat semasa menghubungi perkhidmatan AI.";
  }
};
