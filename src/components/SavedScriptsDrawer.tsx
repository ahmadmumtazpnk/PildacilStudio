import React from 'react';
import { X, Trash2, Clock, Play, BookOpen, User, Calendar, Download, Sparkles } from 'lucide-react';
import { SavedScriptItem, PildacilScript } from '../types';

interface SavedScriptsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedScripts: SavedScriptItem[];
  onSelectScript: (script: PildacilScript) => void;
  onDeleteScript: (id: string) => void;
}

export const SavedScriptsDrawer: React.FC<SavedScriptsDrawerProps> = ({
  isOpen,
  onClose,
  savedScripts,
  onSelectScript,
  onDeleteScript
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/50 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col">
          
          {/* Header */}
          <div className="p-6 border-b border-slate-200 flex items-center justify-between bg-slate-50">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center font-bold">
                📚
              </div>
              <div>
                <h3 className="font-extrabold text-base text-slate-900">
                  Naskah Pildacil Tersimpan
                </h3>
                <p className="text-xs text-slate-500">
                  {savedScripts.length} naskah tersimpan di browser
                </p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Scripts List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {savedScripts.length === 0 ? (
              <div className="text-center py-16 text-slate-400 space-y-3">
                <div className="w-16 h-16 rounded-full bg-slate-100 mx-auto flex items-center justify-center text-2xl">
                  📝
                </div>
                <p className="text-sm font-semibold text-slate-600">
                  Belum ada naskah yang disimpan.
                </p>
                <p className="text-xs text-slate-400 max-w-xs mx-auto">
                  Buat naskah baru lalu klik tombol "Simpan" agar tersimpan di riwayat latihan Anda.
                </p>
              </div>
            ) : (
              savedScripts.map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl border border-slate-200 bg-white hover:border-indigo-400 hover:shadow-md transition-all space-y-3"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-200">
                        {item.durationMinutes} Menit • {item.deliveryStyle}
                      </span>
                      <h4 className="font-bold text-sm text-slate-900 mt-1.5 line-clamp-1">
                        {item.title}
                      </h4>
                    </div>

                    <button
                      onClick={() => onDeleteScript(item.id)}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0 cursor-pointer"
                      title="Hapus naskah"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="text-xs text-slate-500 flex items-center justify-between pt-1 border-t border-slate-100">
                    <span className="flex items-center gap-1">
                      <User className="w-3.5 h-3.5 text-slate-400" />
                      {item.studentName}
                    </span>
                    <span className="flex items-center gap-1 text-[11px] text-slate-400">
                      <Clock className="w-3 h-3" />
                      {new Date(item.createdAt).toLocaleDateString('id-ID', {
                        day: 'numeric',
                        month: 'short'
                      })}
                    </span>
                  </div>

                  <button
                    onClick={() => {
                      onSelectScript(item.script);
                      onClose();
                    }}
                    className="w-full py-2 rounded-xl bg-slate-100 hover:bg-indigo-600 hover:text-white text-slate-800 text-xs font-bold transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    Buka Naskah Ini
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          <div className="p-4 border-t border-slate-200 bg-slate-50 text-center">
            <p className="text-xs text-slate-400">
              Naskah tersimpan secara aman di local storage perangkat Anda.
            </p>
          </div>

        </div>
      </div>
    </div>
  );
};
