
export interface ModuleData {
  namaPenyusun: string;
  satuanPendidikan: string;
  tahunAjaran: string;
  jenjangSekolah: string;
  fase: string;
  kelas: string;
  mataPelajaran: string;
  alokasiWaktu: string;
  capaianPembelajaran: string;
  tujuanPembelajaran: string;
  materiPembelajaran: string;
  perangkatPembelajaran: string;
}

export interface FullModuleResult extends ModuleData {
  kompetensiAwal: string;
  profilPelajarPancasila: string;
  saranaPrasarana: string;
  targetPesertaDidik: string;
  modelPembelajaran: string;
  pemahamanBermakna: string;
  pertanyaanPemantik: string;
  kegiatanPembelajaran: {
    pendahuluan: string;
    inti: string;
    penutup: string;
  };
  asesmen: string;
  diferensiasi: string;
  refleksi: string;
  bahanBacaan: string;
  glosarium: string;
  daftarPustaka: string;
  // Fallback property handling from different AI structures
  targetPeserta_didik?: string; 
}

export type ViewState = 'HOME' | 'FORM' | 'RESULT' | 'ABOUT';
