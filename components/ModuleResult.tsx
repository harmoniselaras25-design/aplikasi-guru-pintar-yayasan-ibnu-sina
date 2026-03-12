
import React from 'react';
import { FullModuleResult } from '../types';
import { downloadModuleAsDocx } from '../services/docxService';

interface ModuleResultProps {
  data: FullModuleResult;
  onBack: () => void;
}

const ModuleResult: React.FC<ModuleResultProps> = ({ data, onBack }) => {
  const currentDate = new Date().toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Action Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-10 gap-4 no-print">
        <button onClick={onBack} className="flex items-center text-slate-600 hover:text-indigo-600 transition-colors font-medium">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Kembali ke Beranda
        </button>
        <button
          onClick={() => downloadModuleAsDocx(data)}
          className="flex items-center px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl shadow-lg transition-all"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Download DOCX (Word)
        </button>
      </div>

      <div className="bg-white p-8 md:p-14 rounded-3xl shadow-xl border border-slate-100 mb-12 print:shadow-none print:border-none print:p-0">
        <div className="text-center mb-10">
          <h1 className="text-2xl font-bold text-slate-900 mb-2">MODUL AJAR KURIKULUM MERDEKA</h1>
          <div className="w-24 h-1.5 bg-indigo-600 mx-auto rounded-full"></div>
        </div>

        <div className="space-y-12">
          {/* Section 1: Identitas */}
          <section>
            <h2 className="text-lg font-bold bg-slate-900 text-white px-4 py-2 rounded-lg mb-4">I. INFORMASI UMUM</h2>
            <div className="border border-slate-200 overflow-hidden rounded-xl">
              <table className="w-full text-sm border-collapse">
                <tbody>
                  <TableRow label="Nama Penyusun" value={data.namaPenyusun} />
                  <TableRow label="Satuan Pendidikan" value={data.satuanPendidikan} />
                  <TableRow label="Tahun Ajaran" value={data.tahunAjaran} />
                  <TableRow label="Jenjang Sekolah" value={data.jenjangSekolah} />
                  <TableRow label="Fase / Kelas" value={`${data.fase} / ${data.kelas}`} />
                  <TableRow label="Mata Pelajaran" value={data.mataPelajaran} />
                  <TableRow label="Alokasi Waktu" value={data.alokasiWaktu} />
                </tbody>
              </table>
            </div>
          </section>

          <ModuleSection title="A. KOMPETENSI AWAL" content={data.kompetensiAwal} />
          <ModuleSection title="B. PROFIL PELAJAR PANCASILA" content={data.profilPelajarPancasila} />
          <ModuleSection title="C. SARANA DAN PRASARANA" content={data.saranaPrasarana} />
          <ModuleSection title="D. TARGET PESERTA DIDIK" content={data.targetPesertaDidik} />
          <ModuleSection title="E. MODEL PEMBELAJARAN" content={data.modelPembelajaran} />

          <section>
            <h2 className="text-lg font-bold bg-slate-900 text-white px-4 py-2 rounded-lg mb-4 uppercase">II. KOMPONEN INTI</h2>
            <div className="space-y-8">
              <ModuleSectionSub title="A. Capaian Pembelajaran" content={data.capaianPembelajaran} />
              <ModuleSectionSub title="B. Tujuan Pembelajaran" content={data.tujuanPembelajaran} />
              <ModuleSectionSub title="C. Pemahaman Bermakna" content={data.pemahamanBermakna} />
              <ModuleSectionSub title="D. Pertanyaan Pemantik" content={data.pertanyaanPemantik} />
              <ModuleSectionSub title="E. Materi Pembelajaran" content={data.materiPembelajaran} />
              <ModuleSectionSub title="F. Perangkat Pembelajaran" content={data.perangkatPembelajaran || '-'} />

              <section>
                <h3 className="text-md font-bold text-indigo-700 mb-3 border-b border-indigo-100 pb-1">G. Kegiatan Pembelajaran</h3>
                <div className="space-y-6">
                  <ActivityStep step="1" title="Pendahuluan" content={data.kegiatanPembelajaran.pendahuluan} />
                  <ActivityStep step="2" title="Kegiatan Inti" content={data.kegiatanPembelajaran.inti} />
                  <ActivityStep step="3" title="Penutup" content={data.kegiatanPembelajaran.penutup} />
                </div>
              </section>

              <ModuleSectionSub title="H. Asesmen" content={data.asesmen} />
              <ModuleSectionSub title="I. Diferensiasi Pembelajaran" content={data.diferensiasi} />
              <ModuleSectionSub title="J. Refleksi Guru dan Peserta Didik" content={data.refleksi} />
            </div>
          </section>

          <section>
            <h2 className="text-lg font-bold bg-slate-900 text-white px-4 py-2 rounded-lg mb-4 uppercase">III. LAMPIRAN</h2>
            <div className="space-y-6">
              <ModuleSectionSub title="A. Bahan Bacaan Guru & Peserta Didik" content={data.bahanBacaan} />
              <ModuleSectionSub title="B. Glosarium" content={data.glosarium} />
              <ModuleSectionSub title="C. Daftar Pustaka" content={data.daftarPustaka} />
            </div>
          </section>

          {/* Signature Section */}
          <div className="mt-20 pt-10">
            <div className="flex justify-end mb-12">
              <p className="text-slate-800">................................., {currentDate}</p>
            </div>
            <div className="grid grid-cols-2 gap-8 text-center">
              <div>
                <p className="font-bold text-slate-900 mb-24 uppercase">Mengetahui,<br />Kepala Sekolah</p>
                <div className="w-56 border-b-2 border-slate-900 mx-auto mb-1"></div>
                <p className="text-sm font-semibold uppercase">( ........................................ )</p>
                <p className="text-xs text-slate-500">NIP. ........................................</p>
              </div>
              <div>
                <p className="font-bold text-slate-900 mb-24 uppercase">Guru Mata Pelajaran</p>
                <div className="w-56 border-b-2 border-slate-900 mx-auto mb-1"></div>
                <p className="text-sm font-bold uppercase">( {data.namaPenyusun} )</p>
                <p className="text-xs text-slate-500">NIP. ........................................</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const TableRow: React.FC<{ label: string; value: string }> = ({ label, value }) => (
  <tr>
    <td className="p-3 border-r border-b border-slate-200 font-semibold bg-slate-50 w-1/3">{label}</td>
    <td className="p-3 border-b border-slate-200 text-slate-700">{value}</td>
  </tr>
);

const ModuleSection: React.FC<{ title: string; content: string }> = ({ title, content }) => (
  <section>
    <h2 className="text-lg font-bold bg-slate-900 text-white px-4 py-2 rounded-lg mb-4 uppercase">{title}</h2>
    <div className="whitespace-pre-line text-slate-700 bg-white leading-relaxed">{content}</div>
  </section>
);

const ModuleSectionSub: React.FC<{ title: string; content: string }> = ({ title, content }) => (
  <section>
    <h3 className="text-md font-bold text-indigo-700 mb-2 border-b border-indigo-100 pb-1">{title}</h3>
    <div className="whitespace-pre-line text-slate-700 leading-relaxed">{content}</div>
  </section>
);

const ActivityStep: React.FC<{ step: string; title: string; content: string }> = ({ step, title, content }) => (
  <div className="p-5 border border-slate-100 rounded-2xl bg-slate-50/50 shadow-sm">
    <h4 className="font-bold text-slate-800 flex items-center gap-3 mb-3">
      <span className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm">{step}</span>
      {title}
    </h4>
    <div className="whitespace-pre-line text-slate-700 pl-11 leading-relaxed">{content}</div>
  </div>
);

export default ModuleResult;
