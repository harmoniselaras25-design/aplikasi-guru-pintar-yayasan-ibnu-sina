
import React from 'react';

interface AboutProps {
  onBack: () => void;
}

const About: React.FC<AboutProps> = ({ onBack }) => {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <div className="bg-white p-10 rounded-3xl shadow-xl border border-slate-100">
        <button onClick={onBack} className="mb-8 flex items-center text-indigo-600 hover:text-indigo-800 transition-colors font-medium">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Kembali ke Beranda
        </button>
        <h2 className="text-3xl font-bold text-slate-900 mb-6 italic">Tentang Renjana.Dev | Yudhi Reborn</h2>
        <div className="space-y-6 text-slate-700 leading-relaxed text-lg">
          <p>
            <strong>Renjana.Dev Modul Ajar Generator</strong> adalah wujud nyata dari komitmen <strong>Renjana Dev</strong> dalam mendukung transformasi digital di sektor pendidikan Indonesia.
          </p>
          <p>
            Kami menyadari bahwa Bapak/Ibu guru seringkali terbebani oleh beban administrasi yang kompleks, terutama dalam mengimplementasikan struktur Kurikulum Merdeka yang komprehensif. Melalui teknologi AI terbaru, kami hadir untuk mengembalikan fokus utama guru: <strong>Mendidik dan Menginspirasi.</strong>
          </p>
          <div className="bg-indigo-600 p-6 rounded-2xl text-white shadow-lg shadow-indigo-100">
            <h4 className="font-bold text-xl mb-2 italic">Misi Kami</h4>
            <p className="text-indigo-50 leading-relaxed">
              "Mendigitalisasi administrasi pendidikan agar guru di seluruh pelosok Indonesia memiliki waktu lebih banyak untuk berinteraksi dan membentuk karakter siswa."
            </p>
          </div>
          <div className="pt-8 border-t border-slate-100">
            <h3 className="font-bold text-slate-900 mb-4 uppercase tracking-wider text-sm">Mengapa Renjana Dev.?</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <li className="flex items-start gap-3">
                <div className="bg-emerald-100 text-emerald-600 p-1 rounded-full flex-shrink-0">
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                </div>
                <span className="text-sm">Otomatisasi Penuh berbasis Kurikulum Merdeka</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-emerald-100 text-emerald-600 p-1 rounded-full flex-shrink-0">
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                </div>
                <span className="text-sm">Download Format Word Instan</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-emerald-100 text-emerald-600 p-1 rounded-full flex-shrink-0">
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                </div>
                <span className="text-sm">Kualitas AI Standar Pakar Pendidikan</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-emerald-100 text-emerald-600 p-1 rounded-full flex-shrink-0">
                  <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                </div>
                <span className="text-sm">Mudah Diakses & Selalu Gratis</span>
              </li>
            </ul>
          </div>
          <p className="text-xs text-slate-400 italic pt-10 text-center">
            Dikembangkan oleh Tim Inovasi RENJANA DEV. | Yudhi Reborn.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
