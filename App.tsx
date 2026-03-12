
import React, { useState, useEffect } from 'react';
import { ViewState, ModuleData, FullModuleResult } from './types';
import Home from './components/Home';
import ModuleForm from './components/ModuleForm';
import ModuleResult from './components/ModuleResult';
import About from './components/About';
import { generateModuleWithAI } from './services/geminiService';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('HOME');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<FullModuleResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [apiKey, setApiKey] = useState<string>(localStorage.getItem('gemini_api_key') || '');

  const handleNavigate = (view: ViewState) => {
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveKey = (key: string) => {
    setApiKey(key);
    localStorage.setItem('gemini_api_key', key);
  };

  const handleFormSubmit = async (data: ModuleData) => {
    if (!apiKey) {
      setError("Silakan masukkan Kunci API Gemini terlebih dahulu di halaman utama.");
      return;
    }

    setLoading(true);
    setError(null);
    try {
      const fullModule = await generateModuleWithAI(data, apiKey);
      setResult(fullModule);
      setCurrentView('RESULT');
    } catch (err: any) {
      console.error("System Error:", err);
      setError(err.message || "Gagal menghubungi server AI. Pastikan Kunci API benar dan internet stabil.");
    } finally {
      setLoading(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 no-print">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => handleNavigate('HOME')}
          >
            <div className="bg-indigo-600 p-1.5 rounded-lg group-hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="font-bold text-slate-800 text-lg">Renjana Dev. <span className="text-indigo-600">Generator</span></span>
          </div>
          
          <nav className="hidden sm:flex gap-6">
            <button onClick={() => handleNavigate('HOME')} className={`text-sm font-medium transition-colors ${currentView === 'HOME' ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-500'}`}>Beranda</button>
            <button onClick={() => handleNavigate('FORM')} className={`text-sm font-medium transition-colors ${currentView === 'FORM' ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-500'}`}>Buat Modul</button>
            <button onClick={() => handleNavigate('ABOUT')} className={`text-sm font-medium transition-colors ${currentView === 'ABOUT' ? 'text-indigo-600' : 'text-slate-600 hover:text-indigo-500'}`}>Tentang</button>
          </nav>
        </div>
      </header>

      <main className="flex-grow">
        {loading ? (
          <div className="flex flex-col items-center justify-center min-h-[70vh] px-6 text-center">
            <div className="relative mb-8">
              <div className="w-20 h-20 border-4 border-indigo-50 rounded-full"></div>
              <div className="absolute inset-0 border-4 border-indigo-600 rounded-full border-t-transparent animate-spin"></div>
            </div>
            <h2 className="text-3xl font-bold text-slate-900 mb-3 text-center">Menyusun Modul Ajar...</h2>
            <p className="text-slate-600 max-w-md mx-auto leading-relaxed">
              AI sedang merangkai konten pembelajaran. Proses ini memakan waktu sekitar 15-20 detik.
            </p>
          </div>
        ) : error ? (
          <div className="max-w-2xl mx-auto mt-20 p-10 bg-white rounded-3xl shadow-2xl shadow-slate-200 border border-red-100 text-center">
            <div className="w-20 h-20 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-4">Gagal Menghasilkan Modul</h3>
            <p className="text-slate-600 mb-8 leading-relaxed">{error}</p>
            <div className="flex flex-col gap-3">
              <button 
                onClick={() => { setError(null); handleNavigate('HOME'); }}
                className="px-8 py-4 bg-indigo-600 text-white rounded-2xl hover:bg-indigo-700 transition-all font-bold shadow-lg shadow-indigo-100"
              >
                Kembali & Periksa Kunci API
              </button>
            </div>
          </div>
        ) : (
          <>
            {currentView === 'HOME' && <Home onNavigate={handleNavigate} apiKey={apiKey} onSaveKey={handleSaveKey} />}
            {currentView === 'FORM' && <ModuleForm onSubmit={handleFormSubmit} onBack={() => handleNavigate('HOME')} />}
            {currentView === 'RESULT' && result && <ModuleResult data={result} onBack={() => handleNavigate('HOME')} />}
            {currentView === 'ABOUT' && <About onBack={() => handleNavigate('HOME')} />}
          </>
        )}
      </main>

      <footer className="bg-slate-950 text-slate-400 pt-16 pb-12 px-6 mt-20 no-print border-t-4 border-indigo-600">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Column 1: Brand & Desc */}
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 mb-6">
              <div className="bg-indigo-600 p-1 rounded-lg">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <span className="font-bold text-white text-2xl tracking-tight">Renjana Dev | Yudhi Reborn. <span className="text-indigo-400">Generator</span></span>
            </div>
            <p className="text-slate-400 leading-relaxed text-sm">
              Mendigitalisasi administrasi guru untuk efisiensi waktu mengajar. Mendukung implementasi Kurikulum Merdeka yang lebih bermakna di Indonesia.
            </p>
          </div>

          {/* Column 2: Layanan Kami */}
          <div className="text-center sm:text-left">
            <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-widest text-sm">Layanan Kami</h4>
            <ul className="space-y-4 text-sm">
              <li>
                <a href="https://kiblatbio.link/yudhi_adm_guru" target="_blank" rel="noreferrer" className="hover:text-indigo-400 transition-all">
                  Web Development
                </a>
              </li>
              <li>
                <a href="https://kiblatbio.link/yudhi_adm_guru" target="_blank" rel="noreferrer" className="hover:text-indigo-400 transition-all">
                  Digital App
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Navigasi */}
          <div className="text-center sm:text-left">
            <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-widest text-sm">Navigasi</h4>
            <ul className="space-y-4 text-sm">
              <li><button onClick={() => handleNavigate('HOME')} className="hover:text-indigo-400 transition-colors">Beranda</button></li>
              <li><button onClick={() => handleNavigate('FORM')} className="hover:text-indigo-400 transition-colors">Buat Modul</button></li>
              <li><button onClick={() => handleNavigate('ABOUT')} className="hover:text-indigo-400 transition-colors">Tentang Kami</button></li>
            </ul>
          </div>

          {/* Column 4: Kontak */}
          <div className="text-center sm:text-left">
            <h4 className="text-white font-bold text-lg mb-6 uppercase tracking-widest text-sm">Kontak</h4>
            <ul className="space-y-4 text-sm leading-relaxed">
              <li className="flex items-center justify-center sm:justify-start gap-3">
                <svg className="w-4 h-4 text-indigo-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path><path d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                Kota Bogor, Jawa Barat
              </li>
              <li className="flex items-center justify-center sm:justify-start gap-3">
                <svg className="w-4 h-4 text-indigo-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                085718657175
              </li>
              <li className="flex items-center justify-center sm:justify-start gap-3">
                <svg className="w-4 h-4 text-indigo-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"></path></svg>
                yudhiokeh@gmail.com
              </li>
            </ul>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-4 text-center">
          <p className="text-xs font-medium text-slate-500 uppercase tracking-widest">
            &copy; {new Date().getFullYear()} <span className="text-white">Yudhi Reborn - Renjana Dev</span>.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
