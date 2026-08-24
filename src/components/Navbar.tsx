import React from 'react';
import { Sparkles, BookOpen, Clock, Award, History, PlusCircle, Download, CheckCircle2 } from 'lucide-react';

interface NavbarProps {
  savedCount: number;
  onOpenSaved: () => void;
  onNewScript: () => void;
  onOpenTips: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  savedCount,
  onOpenSaved,
  onNewScript,
  onOpenTips
}) => {
  return (
    <header className="sticky top-0 z-30 bg-indigo-900 text-white border-b border-indigo-950 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-18">
          
          {/* Logo & Title */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={onNewScript}>
            <div className="w-10 h-10 bg-indigo-500 rounded-xl flex items-center justify-center font-black text-xl text-white shadow-md shadow-indigo-950/40">
              PS
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl sm:text-2xl font-black tracking-tight text-white">
                  Pildacil<span className="text-indigo-300">Studio</span>
                </span>
                <span className="text-indigo-300 font-medium text-xs hidden sm:inline-block px-2 py-0.5 rounded-md bg-indigo-800/60 border border-indigo-700/50">
                  v2.4 Pro
                </span>
              </div>
              <p className="text-[11px] text-indigo-200/80 font-medium hidden md:block">
                AI Speech Generator & Teleprompter Studio SDIT
              </p>
            </div>
          </div>

          {/* Center Connection Indicator */}
          <div className="hidden lg:flex items-center gap-2 bg-indigo-800/50 border border-indigo-700/40 px-3.5 py-1.5 rounded-full text-xs font-medium text-indigo-100">
            <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
            <span>Gemini AI Connected</span>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onOpenTips}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold text-indigo-100 hover:text-white hover:bg-indigo-800/60 transition-colors"
            >
              <Award className="w-4 h-4 text-amber-300" />
              <span className="hidden sm:inline">Rubrik Lomba</span>
            </button>

            <button
              onClick={onOpenSaved}
              className="relative inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-semibold text-indigo-100 hover:text-white bg-indigo-800/40 hover:bg-indigo-800/80 transition-colors border border-indigo-700/50"
            >
              <History className="w-4 h-4 text-indigo-300" />
              <span className="hidden sm:inline">Naskah Tersimpan</span>
              {savedCount > 0 && (
                <span className="inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-bold leading-none text-indigo-900 bg-indigo-200 rounded-full">
                  {savedCount}
                </span>
              )}
            </button>

            <button
              onClick={onNewScript}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold text-indigo-950 bg-white hover:bg-indigo-50 shadow-sm shadow-indigo-950/20 active:scale-95 transition-all cursor-pointer"
            >
              <PlusCircle className="w-4 h-4 text-indigo-600" />
              <span>Naskah Baru</span>
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
