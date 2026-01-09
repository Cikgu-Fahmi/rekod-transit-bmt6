import { Student, Gender, StandardPembelajaran } from './types';

// Data Kelas 6 Al-Ikhlas
export const STUDENTS_6_AL_IKHLAS: Student[] = [
  { id: '140108070428', name: 'AFRINA NUR IRDINA BINTI DIN MUHAMAD RAFIZ', gender: Gender.FEMALE },
  { id: '140731070403', name: 'AFWI HADIB BIN MOHD HAZRIN', gender: Gender.MALE },
  { id: '140615070676', name: 'AMNI ATHIROH BINTI MOHAMAD ZIHAD', gender: Gender.FEMALE },
  { id: '140924081029', name: 'AMSYAR MUSTAQIM BIN MOHD SOPIAN', gender: Gender.MALE },
  { id: '140703080233', name: 'AQIF NAUFAL BIN NASARUDIN', gender: Gender.MALE },
  { id: '140430080202', name: 'ARISSA MAISARAH BINTI MOHD FILANI', gender: Gender.FEMALE },
  { id: '140108081020', name: "AULIYA' MAWADDAH BINTI MOHAMMAD FIRDAUS", gender: Gender.FEMALE },
  { id: '140820030526', name: 'HAFIYA HANA BINTI MOHD AIZUDDIN', gender: Gender.FEMALE },
  { id: '140512080038', name: 'HAFIZA NASUHA BINTI MOHD HAZWAN', gender: Gender.FEMALE },
  { id: '140425081294', name: 'KHAIRA AREESYA BINTI MOHD AZLAN', gender: Gender.FEMALE },
  { id: '140529081088', name: 'LIYA ZAFIRAH BINTI HASDI NOR HISHAM', gender: Gender.FEMALE },
  { id: '140928050465', name: 'MUHAMMAD ADNY ARSYAD BIN MUHAMMAD FIRDAUS', gender: Gender.MALE },
  { id: '140520080185', name: 'MUHAMMAD AFEEQ MUZAFFAR BIN AMIR', gender: Gender.MALE },
  { id: '140525080803', name: 'MUHAMMAD AQIL IMAN BIN MOHD FAIZA', gender: Gender.MALE },
  { id: '140808080221', name: 'MUHAMMAD DANIAL ZIKRI BIN IDRUS', gender: Gender.MALE },
  { id: '140820080507', name: 'MUHAMMAD DANISH IRFAN BIN SADZARUL KAMAL', gender: Gender.MALE },
  { id: '140919080427', name: 'MUHAMMAD HAZIQ AQWA BIN MOHAMAD SAFAR', gender: Gender.MALE },
  { id: '140911070179', name: 'MUHAMMAD IZZ ZAREEF DANISH BIN MOHD MUSANNIF', gender: Gender.MALE },
  { id: '140803020043', name: 'MUHAMMAD RAYYAN AQEEF BIN SAIFUL REDZUAN', gender: Gender.MALE },
  { id: '141020070460', name: 'NAURAH HAFIYA BINTI MOHAMMAD NAJIB', gender: Gender.FEMALE },
  { id: '140506081122', name: 'NOR AIN BINTI MAZLAN', gender: Gender.FEMALE },
  { id: '140401070136', name: 'NUR ADELIA SOFIA BINTI AHMAD ADZRI', gender: Gender.FEMALE },
  { id: '141109080606', name: 'NUR ADRIANA SOFIYA BINTI ABU HURAIRAH', gender: Gender.FEMALE },
  { id: '141213100304', name: 'NUR AINA NADHIRA BINTI AHMAD REDZUAN', gender: Gender.FEMALE },
  { id: '140216080156', name: 'NUR AINSYAKINAH BINTI MOHD SHARIFF', gender: Gender.FEMALE },
  { id: '140718080340', name: 'NUR AMANINA SAFFIYA BINTI MUHAMMAD ABHAR', gender: Gender.FEMALE },
  { id: '141113102150', name: 'NUR AMNI FARHAH BINTI MOHD FERDAUS', gender: Gender.FEMALE },
  { id: '141120080738', name: 'NUR EDRINA AMANI BINTI SHAH ASFAHANI ASRAF', gender: Gender.FEMALE },
  { id: '140830100460', name: 'NUR HANA SOFIA BINTI MOHD SANI', gender: Gender.FEMALE },
  { id: '140729070156', name: 'NUR HANI SUMAYYAH BINTI MOHD FARIS', gender: Gender.FEMALE },
  { id: '140901070060', name: 'NUR HUSNINA DAMIA BINTI MOHD ABUL HASAN', gender: Gender.FEMALE },
  { id: '140123080034', name: 'NUR INSYIRAH RAUDHAH BINTI AHMAD ROZAIME', gender: Gender.FEMALE },
  { id: '140417021072', name: 'NUR QASEH QALESYA BINTI ABDUL RAZZAQ', gender: Gender.FEMALE },
  { id: '140103080088', name: 'NURUL IMAN INSYIRAH BINTI AMIRUL AZMAN', gender: Gender.FEMALE },
  { id: '140204070268', name: 'RABIATUL ADAWIYAH BINTI NASHARUDDIN', gender: Gender.FEMALE },
  { id: '140605080184', name: 'SYIFA QALEESYA BINTI HAFIZULAMRI', gender: Gender.FEMALE },
];

// Data Standard Pembelajaran DSKP Bahasa Melayu Tahun 6 (KSSR Semakan)
// Rujukan: Muka Surat 28 - 38
export const DSKP_BM_TAHUN_6: StandardPembelajaran[] = [
  // 1.0 KEMAHIRAN MENDENGAR DAN BERTUTUR
  { code: '1.1.1', description: 'Mendengar, mengecam sebutan dan menyebut semula ujaran yang terdapat dalam pelbagai situasi.', category: 'KEMAHIRAN MENDENGAR DAN BERTUTUR' },
  { code: '1.1.2', description: 'Mendengar, memahami dan memberikan respons terhadap maklumat yang diujarkan dalam pelbagai situasi.', category: 'KEMAHIRAN MENDENGAR DAN BERTUTUR' },
  { code: '1.1.3', description: 'Mendengar, mentafsir dan memberikan respons terhadap soalan secara kritis dan kreatif.', category: 'KEMAHIRAN MENDENGAR DAN BERTUTUR' },
  { code: '1.2.1', description: 'Bertutur untuk menyampaikan maklumat dan idea bagi pelbagai tujuan.', category: 'KEMAHIRAN MENDENGAR DAN BERTUTUR' },
  { code: '1.2.2', description: 'Bertutur untuk menghuraikan maklumat daripada bahan yang didengar, ditonton atau dibaca.', category: 'KEMAHIRAN MENDENGAR DAN BERTUTUR' },
  { code: '1.2.3', description: 'Bersoal jawab untuk menjana idea tentang sesuatu perkara.', category: 'KEMAHIRAN MENDENGAR DAN BERTUTUR' },
  { code: '1.3.1', description: 'Bercerita dengan sebutan dan intonasi yang betul, gaya bahasa yang indah serta laras bahasa yang sesuai.', category: 'KEMAHIRAN MENDENGAR DAN BERTUTUR' },
  { code: '1.3.2', description: 'Menceritakan sesuatu perkara yang didengar, ditonton dan dibaca dengan sebutan yang betul dan intonasi serta gaya yang sesuai.', category: 'KEMAHIRAN MENDENGAR DAN BERTUTUR' },

  // 2.0 KEMAHIRAN MEMBACA
  { code: '2.1.1', description: 'Membaca dan memahami ayat dengan sebutan yang betul dan intonasi yang sesuai.', category: 'KEMAHIRAN MEMBACA' },
  { code: '2.1.2', description: 'Membaca dan memahami maklumat tersurat dan tersirat untuk membuat rumusan.', category: 'KEMAHIRAN MEMBACA' },
  { code: '2.2.1', description: 'Membaca dan memahami bahan bacaan untuk mengenal pasti idea utama dan idea sampingan.', category: 'KEMAHIRAN MEMBACA' },
  { code: '2.3.1', description: 'Membaca dan menganalisis kandungan teks karya sastera dan karya bukan sastera.', category: 'KEMAHIRAN MEMBACA' },
  { code: '2.3.2', description: 'Membaca dan menghargai bahan bacaan sastera dan bukan sastera.', category: 'KEMAHIRAN MEMBACA' },

  // 3.0 KEMAHIRAN MENULIS
  { code: '3.1.1', description: 'Menulis ayat dalam perenggan secara mekanis dalam bentuk tulisan berangkai.', category: 'KEMAHIRAN MENULIS' },
  { code: '3.2.1', description: 'Membina dan menulis ayat untuk menyatakan pendapat tentang sesuatu perkara.', category: 'KEMAHIRAN MENULIS' },
  { code: '3.2.2', description: 'Menghasilkan jawapan pemahaman berdasarkan soalan bertumpu dan bercapah secara kritis dan kreatif.', category: 'KEMAHIRAN MENULIS' },
  { code: '3.2.3', description: 'Mencatat maklumat tentang sesuatu perkara dengan betul.', category: 'KEMAHIRAN MENULIS' },
  { code: '3.3.1', description: 'Menghasilkan penulisan berformat dan tidak berformat secara terancang.', category: 'KEMAHIRAN MENULIS' },
  { code: '3.3.2', description: 'Mengedit dan memurnikan hasil penulisan daripada aspek ejaan, tanda baca dan penggunaan imbuhan.', category: 'KEMAHIRAN MENULIS' },

  // 4.0 ASPEK SENI BAHASA
  { code: '4.1.1', description: 'Bercerita dan mengujarkan dialog yang mengandungi peribahasa dan bahasa yang santun.', category: 'ASPEK SENI BAHASA' },
  { code: '4.2.1', description: 'Melafazkan dan melagukan seloka dan gurindam dengan nada dan intonasi yang betul.', category: 'ASPEK SENI BAHASA' },
  { code: '4.2.2', description: 'Mepersembahkan lagu puisi dengan sebutan dan intonasi yang betul.', category: 'ASPEK SENI BAHASA' },
  { code: '4.3.1', description: 'Menghasilkan puisi seperti pantun, syair dan sajak.', category: 'ASPEK SENI BAHASA' },
  { code: '4.3.2', description: 'Mengubah suai cerita secara berpandu dan mempersembahkannya.', category: 'ASPEK SENI BAHASA' },
  { code: '4.3.3', description: 'Mengubah suai seni kata lagu dan mempersembahkannya secara kreatif.', category: 'ASPEK SENI BAHASA' },

  // 5.0 ASPEK TATABAHASA
  { code: '5.1.1', description: 'Memahami dan menggunakan kata nama mengikut konteks.', category: 'ASPEK TATABAHASA' },
  { code: '5.1.2', description: 'Memahami dan menggunakan kata kerja mengikut konteks.', category: 'ASPEK TATABAHASA' },
  { code: '5.1.3', description: 'Memahami dan menggunakan kata adjektif mengikut konteks.', category: 'ASPEK TATABAHASA' },
  { code: '5.1.4', description: 'Memahami dan menggunakan kata tugas mengikut konteks.', category: 'ASPEK TATABAHASA' },
  { code: '5.2.1', description: 'Memahami dan menggunakan kata ganda mengikut konteks.', category: 'ASPEK TATABAHASA' },
  { code: '5.2.2', description: 'Memahami dan menggunakan kata majmuk mengikut konteks.', category: 'ASPEK TATABAHASA' },
  { code: '5.2.3', description: 'Memahami dan menggunakan kata terbitan mengikut konteks.', category: 'ASPEK TATABAHASA' },
  { code: '5.3.1', description: 'Memahami dan membina ayat tunggal dan ayat majmuk.', category: 'ASPEK TATABAHASA' },
  { code: '5.3.2', description: 'Memahami dan membina pelbagai jenis ayat.', category: 'ASPEK TATABAHASA' },
];