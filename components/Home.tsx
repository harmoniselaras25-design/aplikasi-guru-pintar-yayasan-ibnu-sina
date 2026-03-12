
import React, { useState } from 'react';
import { APP_TITLE, APP_SUBTITLE } from '../constants';
import { ViewState } from '../types';

interface HomeProps {
  onNavigate: (view: ViewState) => void;
  apiKey: string;
  onSaveKey: (key: string) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate, apiKey, onSaveKey }) => {
  const [tempKey, setTempKey] = useState(apiKey);
  const [showKey, setShowKey] = useState(false);

  const handleReset = () => {
    if (confirm("Apakah Bapak/Ibu yakin ingin menghapus Kunci API yang tersimpan?")) {
      setTempKey('');
      onSaveKey('');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[70vh] text-center px-4 pt-12 pb-20">
      <div className="bg-white p-8 md:p-14 rounded-[2.5rem] shadow-2xl shadow-slate-200 border border-slate-100 max-w-6xl w-full">
        <div className="mb-8 inline-flex items-center justify-center p-4 bg-indigo-50 text-indigo-600 rounded-3xl">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
          </svg>
        </div>
        
        <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-slate-900 mb-6 leading-tight lg:whitespace-nowrap">
          {APP_TITLE}
        </h1>
        <p className="text-lg text-slate-600 mb-12 leading-relaxed max-w-2xl mx-auto italic font-medium">
          {APP_SUBTITLE}
        </p>

        {/* API Key Input Section */}
        <div className="max-w-xl mx-auto mb-12 p-6 bg-slate-50 rounded-3xl border border-slate-200">
          <div className="flex items-center justify-between mb-3 px-2">
            <label className="text-sm font-bold text-slate-700 uppercase tracking-wider">Kunci API Gemini</label>
            <div className="flex gap-3">
               {apiKey && (
                <button 
                  onClick={handleReset}
                  className="text-xs text-red-500 hover:text-red-700 font-bold flex items-center gap-1 transition-colors"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                  Reset Kunci
                </button>
              )}
              <a href="https://aistudio.google.com/" target="_blank" rel="noreferrer" className="text-xs text-indigo-600 hover:underline flex items-center gap-1 font-bold">
                Dapatkan Kunci Gratis
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
              </a>
            </div>
          </div>
          <div className="relative group">
            <input 
              type={showKey ? "text" : "password"}
              value={tempKey}
              onChange={(e) => setTempKey(e.target.value)}
              placeholder="Tempel Kunci API Anda di sini..."
              className="w-full pl-5 pr-24 py-4 bg-white border-2 border-slate-200 rounded-2xl focus:border-indigo-500 focus:ring-0 outline-none transition-all font-mono text-sm"
            />
            <div className="absolute right-2 top-2 bottom-2 flex gap-1">
               <button 
                onClick={() => setShowKey(!showKey)}
                className="px-3 hover:bg-slate-100 rounded-xl text-slate-400 transition-colors"
                title={showKey ? "Sembunyikan" : "Tampilkan"}
              >
                {showKey ? (
                   <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l18 18" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                ) : (
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path><path d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                )}
              </button>
              <button 
                onClick={() => onSaveKey(tempKey)}
                disabled={!tempKey || tempKey === apiKey}
                className={`px-4 rounded-xl font-bold text-xs transition-all ${tempKey && tempKey !== apiKey ? 'bg-indigo-600 text-white shadow-lg' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
              >
                SIMPAN
              </button>
            </div>
          </div>
          {apiKey && tempKey === apiKey ? (
            <p className="mt-3 text-xs text-emerald-600 font-bold flex items-center justify-center gap-1">
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
              Kunci API Aktif & Tersimpan
            </p>
          ) : tempKey && tempKey !== apiKey ? (
            <p className="mt-3 text-xs text-amber-600 font-bold flex items-center justify-center gap-1">
              ⚠️ Jangan lupa klik tombol SIMPAN di atas
            </p>
          ) : (
            <p className="mt-3 text-xs text-slate-400">
              Kunci API disimpan secara lokal di browser Anda untuk keamanan.
            </p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => onNavigate('FORM')}
            disabled={!apiKey}
            className={`px-10 py-5 font-bold rounded-2xl shadow-xl transition-all transform hover:scale-105 flex items-center justify-center gap-3 ${apiKey ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}`}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M12 4v16m8-8H4" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
            Mulai Buat Modul
          </button>
          <button
            onClick={() => onNavigate('ABOUT')}
            className="px-10 py-5 bg-white border-2 border-slate-200 hover:border-indigo-600 hover:text-indigo-600 text-slate-700 font-bold rounded-2xl transition-all shadow-lg shadow-slate-100"
          >
            Tentang Aplikasi
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
