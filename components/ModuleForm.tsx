
import React, { useState } from 'react';
import { ModuleData } from '../types';
import { JENJANG_OPTIONS, FASE_OPTIONS } from '../constants';

interface ModuleFormProps {
  onSubmit: (data: ModuleData) => void;
  onBack: () => void;
}

const ModuleForm: React.FC<ModuleFormProps> = ({ onSubmit, onBack }) => {
  const [formData, setFormData] = useState<ModuleData>({
    namaPenyusun: '',
    satuanPendidikan: '',
    tahunAjaran: new Date().getFullYear().toString() + '/' + (new Date().getFullYear() + 1).toString(),
    jenjangSekolah: JENJANG_OPTIONS[0],
    fase: FASE_OPTIONS[0],
    kelas: '',
    mataPelajaran: '',
    alokasiWaktu: '',
    capaianPembelajaran: '',
    tujuanPembelajaran: '',
    materiPembelajaran: '',
    perangkatPembelajaran: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const inputClasses = "w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all text-slate-700 placeholder:text-slate-400";
  const labelClasses = "block text-sm font-semibold text-slate-700 mb-1.5 ml-1";

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      <div className="flex items-center mb-10">
        <button onClick={onBack} className="p-2.5 mr-4 rounded-xl hover:bg-white hover:shadow-md text-slate-600 transition-all border border-transparent hover:border-slate-100">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
        </button>
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Susun Modul Ajar</h2>
          <p className="text-slate-500">Lengkapi data modul di bawah ini. AI akan melengkapi sisanya secara otomatis.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-10">
        {/* Section A: Identitas Modul */}
        <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-xl font-bold text-slate-800 mb-8 flex items-center">
            <span className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center mr-4 text-slate-600 font-bold">1</span>
            Identitas Modul
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
            <div>
              <label className={labelClasses}>Nama Penyusun</label>
              <input required type="text" name="namaPenyusun" value={formData.namaPenyusun} onChange={handleChange} className={inputClasses} placeholder="Nama lengkap dan gelar" />
            </div>
            <div>
              <label className={labelClasses}>Satuan Pendidikan</label>
              <input required type="text" name="satuanPendidikan" value={formData.satuanPendidikan} onChange={handleChange} className={inputClasses} placeholder="Nama sekolah/madrasah" />
            </div>
            <div>
              <label className={labelClasses}>Tahun Ajaran</label>
              <input required type="text" name="tahunAjaran" value={formData.tahunAjaran} onChange={handleChange} className={inputClasses} />
            </div>
            <div>
              <label className={labelClasses}>Jenjang Sekolah</label>
              <select name="jenjangSekolah" value={formData.jenjangSekolah} onChange={handleChange} className={inputClasses}>
                {JENJANG_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClasses}>Fase</label>
              <select name="fase" value={formData.fase} onChange={handleChange} className={inputClasses}>
                {FASE_OPTIONS.map(opt => <option key={opt} value={opt}>{opt}</option>)}
              </select>
            </div>
            <div>
              <label className={labelClasses}>Kelas</label>
              <input required type="text" name="kelas" value={formData.kelas} onChange={handleChange} className={inputClasses} placeholder="Contoh: 1 (Satu)" />
            </div>
            <div>
              <label className={labelClasses}>Mata Pelajaran</label>
              <input required type="text" name="mataPelajaran" value={formData.mataPelajaran} onChange={handleChange} className={inputClasses} placeholder="Nama mata pelajaran" />
            </div>
            <div>
              <label className={labelClasses}>Alokasi Waktu</label>
              <input required type="text" name="alokasiWaktu" value={formData.alokasiWaktu} onChange={handleChange} className={inputClasses} placeholder="Contoh: 2 JP (2 x 45 Menit)" />
            </div>
          </div>
        </section>

        {/* Section B: Isi Utama */}
        <section className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
          <h3 className="text-xl font-bold text-slate-800 mb-8 flex items-center">
            <span className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center mr-4 text-slate-600 font-bold">2</span>
            Isi Utama (Wajib)
          </h3>
          <div className="space-y-8">
            <div>
              <label className={labelClasses}>Capaian Pembelajaran (CP)</label>
              <textarea required name="capaianPembelajaran" value={formData.capaianPembelajaran} onChange={handleChange} rows={5} className={inputClasses} placeholder="Salin CP dari dokumen resmi sesuai fase..." />
            </div>
            <div>
              <label className={labelClasses}>Tujuan Pembelajaran (TP)</label>
              <textarea required name="tujuanPembelajaran" value={formData.tujuanPembelajaran} onChange={handleChange} rows={3} className={inputClasses} placeholder="Apa kompetensi yang ingin dicapai siswa?" />
            </div>
            <div>
              <label className={labelClasses}>Materi Pembelajaran</label>
              <textarea required name="materiPembelajaran" value={formData.materiPembelajaran} onChange={handleChange} rows={3} className={inputClasses} placeholder="Rincian topik atau sub-bab materi" />
            </div>
            <div>
              <label className={labelClasses}>Perangkat Pembelajaran (Opsional)</label>
              <textarea name="perangkatPembelajaran" value={formData.perangkatPembelajaran} onChange={handleChange} rows={2} className={inputClasses} placeholder="Media, buku, atau alat peraga yang digunakan" />
            </div>
          </div>
        </section>

        <div className="flex justify-center pt-6">
          <button
            type="submit"
            className="w-full sm:w-auto px-16 py-4.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl shadow-xl shadow-indigo-100 transition-all transform hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            Generate Modul Ajar
          </button>
        </div>
      </form>
    </div>
  );
};

export default ModuleForm;
