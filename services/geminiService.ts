
import { GoogleGenAI, Type } from "@google/genai";
import { ModuleData, FullModuleResult } from "../types";

export const generateModuleWithAI = async (data: ModuleData, apiKey: string): Promise<FullModuleResult> => {
  if (!apiKey || apiKey.trim() === "") {
    throw new Error("Kunci API belum dimasukkan. Silakan masukkan Kunci API di halaman utama.");
  }

  const ai = new GoogleGenAI({ apiKey });
  
  const systemInstruction = `Anda adalah pakar Kurikulum Merdeka di Indonesia. 
Tugas Anda adalah menyusun Modul Ajar yang lengkap, kreatif, dan inspiratif. 
Gunakan bahasa Indonesia formal yang mudah dipahami guru. 
Pastikan struktur mengikuti standar Kemendikbudristek secara presisi.
Dilarang memberikan respon selain JSON sesuai schema.`;

  const prompt = `
    Susunlah Modul Ajar Kurikulum Merdeka lengkap berdasarkan data berikut:
    Nama Penyusun: ${data.namaPenyusun}
    Sekolah: ${data.satuanPendidikan}
    Mata Pelajaran: ${data.mataPelajaran}
    Fase/Kelas: ${data.fase} / ${data.kelas}
    Alokasi Waktu: ${data.alokasiWaktu}
    Capaian Pembelajaran (CP): ${data.capaianPembelajaran}
    Tujuan Pembelajaran (TP): ${data.tujuanPembelajaran}
    Materi: ${data.materiPembelajaran}
    Perangkat: ${data.perangkatPembelajaran || 'Standar'}

    Tugas tambahan: Lengkapi komponen Kompetensi Awal, Profil Pelajar Pancasila, Sarana Prasarana, Target Peserta Didik, Model Pembelajaran, Pemahaman Bermakna, Pertanyaan Pemantik, Kegiatan Pembelajaran (Detail: Pendahuluan, Inti, Penutup), Asesmen (Diagnostik, Formatif, Sumatif), Diferensiasi, Refleksi, Bahan Bacaan, Glosarium, dan Daftar Pustaka.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            kompetensiAwal: { type: Type.STRING },
            profilPelajarPancasila: { type: Type.STRING },
            saranaPrasarana: { type: Type.STRING },
            targetPesertaDidik: { type: Type.STRING },
            modelPembelajaran: { type: Type.STRING },
            pemahamanBermakna: { type: Type.STRING },
            pertanyaanPemantik: { type: Type.STRING },
            kegiatanPembelajaran: {
              type: Type.OBJECT,
              properties: {
                pendahuluan: { type: Type.STRING },
                inti: { type: Type.STRING },
                penutup: { type: Type.STRING }
              },
              required: ['pendahuluan', 'inti', 'penutup']
            },
            asesmen: { type: Type.STRING },
            diferensiasi: { type: Type.STRING },
            refleksi: { type: Type.STRING },
            bahanBacaan: { type: Type.STRING },
            glosarium: { type: Type.STRING },
            daftarPustaka: { type: Type.STRING },
          },
          required: [
            'kompetensiAwal', 'profilPelajarPancasila', 'saranaPrasarana', 
            'targetPesertaDidik', 'modelPembelajaran', 'pemahamanBermakna', 
            'pertanyaanPemantik', 'kegiatanPembelajaran', 'asesmen', 
            'diferensiasi', 'refleksi', 'bahanBacaan', 'glosarium', 'daftarPustaka'
          ]
        },
      },
    });

    const resultText = response.text;
    if (!resultText) {
      throw new Error("Server AI tidak memberikan respons yang valid. Pastikan Kunci API Anda benar.");
    }

    const parsed = JSON.parse(resultText);
    return {
      ...data,
      ...parsed,
      targetPesertaDidik: parsed.targetPesertaDidik || parsed.targetPeserta_didik
    };
  } catch (error: any) {
    console.error("AI Error:", error);
    if (error.message?.includes("API_KEY_INVALID") || error.message?.includes("invalid")) {
      throw new Error("Kunci API tidak valid. Silakan periksa kembali kunci yang Anda masukkan.");
    }
    if (error.message?.includes("429")) {
      throw new Error("Batas kuota API terlampaui. Mohon coba lagi beberapa saat lagi.");
    }
    throw error;
  }
};
