import React, { useState } from 'react';
import { 
  Play, 
  Printer, 
  Copy, 
  Check, 
  Bookmark, 
  Sparkles, 
  Edit3, 
  Volume2, 
  Award, 
  Clock, 
  FileText, 
  Smile, 
  Flame, 
  Heart, 
  RefreshCw, 
  ChevronRight,
  Share2,
  BookOpen,
  MessageSquareQuote,
  Lightbulb
} from 'lucide-react';
import { PildacilScript, PildacilSection } from '../types';

interface ScriptViewerProps {
  script: PildacilScript;
  onOpenTeleprompter: () => void;
  onSaveScript: (script: PildacilScript) => void;
  isSaved: boolean;
  onUpdateScript: (updated: PildacilScript) => void;
}

export const ScriptViewer: React.FC<ScriptViewerProps> = ({
  script,
  onOpenTeleprompter,
  onSaveScript,
  isSaved,
  onUpdateScript
}) => {
  const [activeTab, setActiveTab] = useState<'structured' | 'fulltext' | 'stagecoach'>('structured');
  const [copied, setCopied] = useState(false);
  const [isEditingFullText, setIsEditingFullText] = useState(false);
  const [editableFullText, setEditableFullText] = useState(script.fullText);
  const [editingSectionId, setEditingSectionId] = useState<string | null>(null);
  const [sectionContentDraft, setSectionContentDraft] = useState('');
  
  // AI Tweak state
  const [isTweaking, setIsTweaking] = useState(false);
  const [tweakAction, setTweakAction] = useState('Ganti Pantun Lebih Lucu & Jenaka');

  const handleCopy = () => {
    navigator.clipboard.writeText(script.fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleSaveFullText = () => {
    onUpdateScript({
      ...script,
      fullText: editableFullText,
      wordCount: editableFullText.split(/\s+/).filter(Boolean).length
    });
    setIsEditingFullText(false);
  };

  const handleStartEditSection = (section: PildacilSection) => {
    setEditingSectionId(section.id);
    setSectionContentDraft(section.content);
  };

  const handleSaveSection = (sectionId: string) => {
    const updatedSections = script.sections.map(s => {
      if (s.id === sectionId) {
        return { ...s, content: sectionContentDraft };
      }
      return s;
    });

    const newFullText = updatedSections.map(s => `=== ${s.title} ===\n${s.arabicText ? `[ARAB] ${s.arabicText}\n` : ''}${s.content}\n`).join("\n");
    
    onUpdateScript({
      ...script,
      sections: updatedSections,
      fullText: newFullText,
      wordCount: newFullText.split(/\s+/).filter(Boolean).length
    });
    setEditingSectionId(null);
  };

  // AI Tweak Handler
  const handleAITweak = async (customPrompt?: string) => {
    try {
      setIsTweaking(true);
      const action = customPrompt || tweakAction;

      const res = await fetch('/api/tweak-speech', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action,
          currentContent: script.fullText,
          topic: script.topic,
          studentName: script.studentName
        })
      });

      const data = await res.json();
      if (data && data.tweakedContent) {
        // If tweaked specific pantun or section
        setEditableFullText(data.tweakedContent);
        onUpdateScript({
          ...script,
          fullText: data.tweakedContent,
          wordCount: data.tweakedContent.split(/\s+/).filter(Boolean).length
        });
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsTweaking(false);
    }
  };

  const getStyleIcon = () => {
    switch (script.deliveryStyle) {
      case 'Tegas': return <Flame className="w-4 h-4 text-rose-500" />;
      case 'Menyentuh Hati': return <Heart className="w-4 h-4 text-indigo-500" />;
      default: return <Smile className="w-4 h-4 text-amber-500" />;
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Script Summary Header Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-100/70 overflow-hidden">
        {/* Top Indigo Accent Bar */}
        <div className="h-2 bg-indigo-600 w-full" />

        <div className="p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            
            {/* Left info */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200">
                  Naskah Pildacil SDIT Siap Lomba
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-800 border border-slate-200">
                  {getStyleIcon()}
                  Gaya: {script.deliveryStyle}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-slate-100 text-slate-700 border border-slate-200 flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-indigo-600" />
                  Durasi: {script.durationMinutes} Menit (± {script.estimatedTotalSeconds} dtk)
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                {script.title}
              </h1>

              <p className="text-sm text-slate-600 font-medium flex items-center gap-2">
                <span>Dai Cilik: <strong className="text-slate-900">{script.studentName}</strong></span>
                <span>•</span>
                <span className="text-slate-500">{script.gradeClass}</span>
                <span>•</span>
                <span className="text-slate-500">Estimasi: <strong>{script.wordCount}</strong> kata</span>
              </p>
            </div>

            {/* Right Main Teleprompter Trigger Button */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                onClick={onOpenTeleprompter}
                className="px-6 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white font-black text-base shadow-xl shadow-indigo-600/30 flex items-center justify-center gap-3 transition-all cursor-pointer ring-4 ring-indigo-500/20"
              >
                <Play className="w-5 h-5 fill-current" />
                <span>Buka Teleprompter Latihan</span>
              </button>
            </div>

          </div>

          {/* Action Toolbar */}
          <div className="mt-6 pt-6 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
            
            {/* Left: View Tabs */}
            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-2xl border border-slate-200">
              <button
                onClick={() => setActiveTab('structured')}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === 'structured'
                    ? 'bg-white text-indigo-950 shadow-xs border border-slate-200/80'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Naskah Berstruktur
              </button>
              <button
                onClick={() => setActiveTab('fulltext')}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === 'fulltext'
                    ? 'bg-white text-indigo-950 shadow-xs border border-slate-200/80'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Teks Utuh & Edit
              </button>
              <button
                onClick={() => setActiveTab('stagecoach')}
                className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                  activeTab === 'stagecoach'
                    ? 'bg-white text-indigo-950 shadow-xs border border-slate-200/80'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                Panduan Panggung & Vokal
              </button>
            </div>

            {/* Right: Actions (Save, Copy, Print, Remix) */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => onSaveScript(script)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                  isSaved
                    ? 'bg-indigo-50 text-indigo-700 border-indigo-300'
                    : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                }`}
                title="Simpan naskah ke memori browser"
              >
                <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-indigo-600 text-indigo-600' : ''}`} />
                <span>{isSaved ? 'Tersimpan' : 'Simpan'}</span>
              </button>

              <button
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 transition-colors cursor-pointer"
                title="Salin semua teks ke clipboard"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-indigo-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Tersalin!' : 'Salin'}</span>
              </button>

              <button
                onClick={handlePrint}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 transition-colors cursor-pointer"
                title="Cetak Naskah atau Simpan PDF"
              >
                <Printer className="w-3.5 h-3.5 text-slate-600" />
                <span>Cetak / PDF</span>
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* Tab 1: Structured Sections */}
      {activeTab === 'structured' && (
        <div className="space-y-4">
          
          {/* Moral Keytakeaway Banner */}
          {script.moralKeytakeaway && (
            <div className="p-4 sm:p-5 rounded-2xl bg-indigo-50/70 border border-indigo-200 flex items-start gap-3">
              <Lightbulb className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-indigo-900">
                  Pesan Moral Utama Pidato Ini:
                </h4>
                <p className="text-sm font-semibold text-indigo-950 mt-0.5">
                  "{script.moralKeytakeaway}"
                </p>
              </div>
            </div>
          )}

          {/* Section Cards */}
          {script.sections.map((section, idx) => (
            <div 
              key={section.id || idx}
              className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 sm:p-7 hover:border-indigo-300 transition-all"
            >
              {/* Section Header */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-xl bg-indigo-100 text-indigo-800 font-black text-xs flex items-center justify-center">
                    {idx + 1}
                  </span>
                  <h3 className="font-bold text-base sm:text-lg text-slate-900">
                    {section.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  {section.intonationGuide && (
                    <span className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-indigo-50 text-indigo-700 border border-indigo-200 flex items-center gap-1">
                      🎵 {section.intonationGuide}
                    </span>
                  )}
                  <span className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-slate-100 text-slate-600">
                    ± {section.targetSeconds} detik
                  </span>
                </div>
              </div>

              {/* Stage Direction Cue (If available) */}
              {section.stageDirections && (
                <div className="my-4 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-900 text-xs font-medium flex items-center gap-2">
                  <span className="text-base">🎭</span>
                  <span><strong>Petunjuk Panggung & Gerak:</strong> {section.stageDirections}</span>
                </div>
              )}

              {/* Arabic Verse / Hadits / Salam Calligraphy */}
              {section.arabicText && (
                <div className="my-4 p-5 rounded-2xl bg-slate-50 border border-slate-200">
                  <p className="font-arabic text-xl sm:text-2xl text-slate-900 text-right leading-loose" dir="rtl">
                    {section.arabicText}
                  </p>
                  {section.latinArabic && (
                    <p className="text-xs font-semibold text-indigo-700 italic mt-2">
                      Transliterasi: "{section.latinArabic}"
                    </p>
                  )}
                  {section.translation && (
                    <p className="text-xs text-slate-700 mt-1.5 font-medium bg-white p-3 rounded-xl border border-slate-200">
                      <strong>Artinya:</strong> {section.translation}
                    </p>
                  )}
                </div>
              )}

              {/* Section Content (Editable or Display) */}
              <div className="mt-4">
                {editingSectionId === section.id ? (
                  <div className="space-y-3">
                    <textarea
                      value={sectionContentDraft}
                      onChange={(e) => setSectionContentDraft(e.target.value)}
                      rows={5}
                      className="w-full p-4 text-sm rounded-2xl border border-indigo-400 bg-slate-50 focus:bg-white text-slate-900 font-medium outline-none"
                    />
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => setEditingSectionId(null)}
                        className="px-3 py-1.5 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 cursor-pointer"
                      >
                        Batal
                      </button>
                      <button
                        onClick={() => handleSaveSection(section.id)}
                        className="px-4 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 shadow-xs cursor-pointer"
                      >
                        Simpan Perubahan
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="relative group">
                    <p className="text-slate-800 text-sm sm:text-base leading-relaxed whitespace-pre-line font-serif">
                      {section.content}
                    </p>
                    <button
                      onClick={() => handleStartEditSection(section)}
                      className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-indigo-600 hover:text-indigo-800 transition-colors cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      Edit teks bagian ini
                    </button>
                  </div>
                )}
              </div>

            </div>
          ))}

        </div>
      )}

      {/* Tab 2: Full Editable Text */}
      {activeTab === 'fulltext' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-sm">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-lg text-slate-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-indigo-600" />
              Editor Naskah Utuh
            </h3>
            <span className="text-xs text-slate-500">
              Anda dapat mengedit kata-kata secara leluasa sebelum dimasukkan ke Teleprompter.
            </span>
          </div>

          <textarea
            value={editableFullText}
            onChange={(e) => setEditableFullText(e.target.value)}
            rows={18}
            className="w-full p-5 rounded-2xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 font-mono text-sm sm:text-base text-slate-800 leading-relaxed outline-none"
          />

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <div className="text-xs text-slate-500 font-medium">
              Jumlah Kata: <strong className="text-slate-800">{editableFullText.split(/\s+/).filter(Boolean).length}</strong> kata 
              (± {Math.round(editableFullText.split(/\s+/).filter(Boolean).length / 115 * 60)} detik waktu bicara anak)
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => setEditableFullText(script.fullText)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 border border-slate-200 cursor-pointer"
              >
                Kembalikan Teks Asli
              </button>
              <button
                onClick={handleSaveFullText}
                className="px-5 py-2 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 shadow-md shadow-indigo-600/20 cursor-pointer"
              >
                Terapkan Naskah Baru
              </button>
            </div>
          </div>

          {/* Quick AI Remix Bar */}
          <div className="mt-6 p-4 rounded-2xl bg-indigo-50/60 border border-indigo-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-indigo-600 shrink-0" />
              <div>
                <h5 className="text-xs font-bold text-indigo-950">AI Magic Remix</h5>
                <p className="text-[11px] text-indigo-800">Minta AI merombak pantun atau intonasi agar lebih pas.</p>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <select
                value={tweakAction}
                onChange={(e) => setTweakAction(e.target.value)}
                className="px-3 py-2 text-xs rounded-xl bg-white border border-indigo-300 text-slate-800 font-medium outline-none"
              >
                <option value="Ganti Pantun Lebih Lucu & Jenaka">Ganti Pantun Lebih Lucu</option>
                <option value="Sederhanakan Lafadz Bahasa Arab">Sederhanakan Lafadz Arab</option>
                <option value="Tambahkan Contoh Keseharian Sekolah SDIT">Tambah Contoh Sekolah SD</option>
                <option value="Buat Nada Lebih Berapi-api">Buat Nada Lebih Berapi-api</option>
              </select>

              <button
                onClick={() => handleAITweak()}
                disabled={isTweaking}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shrink-0 disabled:opacity-50 cursor-pointer"
              >
                {isTweaking ? 'Meracik...' : 'Remix AI'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: Stage Coach & Vocal Tips */}
      {activeTab === 'stagecoach' && (
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-black text-xl text-slate-900">
                Panduan Panggung & Tips Juara Dai Cilik SDIT
              </h3>
              <p className="text-xs text-slate-500">
                Kiat sukses menaklukkan dewan juri dan memikat audiens bagi siswa SDIT.
              </p>
            </div>
          </div>

          {/* Tips List Generated from Script */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Tips Khusus Naskah Ini:
            </h4>
            {script.vocalStageTips.map((tip, i) => (
              <div key={i} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-indigo-600 text-white font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  {i + 1}
                </span>
                <p className="text-sm font-medium text-slate-800">
                  {tip}
                </p>
              </div>
            ))}
          </div>

          {/* 4 Golden Rules of Pildacil */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
              <h5 className="font-bold text-sm text-amber-900 flex items-center gap-1.5 mb-1">
                <span>🎤</span> 1. Pegang Mic & Sikap Berdiri
              </h5>
              <p className="text-xs text-amber-800 leading-relaxed">
                Jarak mic ke bibir sekitar 2-3 jari. Berdiri tegak tapi santai (kaki selebar bahu). Jangan membungkuk atau bergoyang ke kiri-kanan.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-indigo-50 border border-indigo-200">
              <h5 className="font-bold text-sm text-indigo-900 flex items-center gap-1.5 mb-1">
                <span>👀</span> 2. Kontak Mata & Senyuman
              </h5>
              <p className="text-xs text-indigo-800 leading-relaxed">
                Pandang 3 titik utama: Juri di depan, hadirin sebelah kiri, dan hadirin sebelah kanan. Senyum ceria saat mengucapkan salam dan pantun!
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
              <h5 className="font-bold text-sm text-slate-900 flex items-center gap-1.5 mb-1">
                <span>✋</span> 3. Gestur Tangan Alami
              </h5>
              <p className="text-xs text-slate-700 leading-relaxed">
                Gunakan gerakan tangan terbuka di atas pinggang. Saat menyebut angka "1, 2, 3", tunjukkan dengan jari agar juri mudah mengikuti poin pesan.
              </p>
            </div>

            <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200">
              <h5 className="font-bold text-sm text-purple-900 flex items-center gap-1.5 mb-1">
                <span>⏱️</span> 4. Manajemen Waktu & Jeda
              </h5>
              <p className="text-xs text-purple-800 leading-relaxed">
                Beri jeda 1 detik setelah melontarkan pantun agar hadirin bisa menjawab "Cakep!". Jangan terburu-buru menghabiskan naskah.
              </p>
            </div>
          </div>

          <div className="pt-2">
            <button
              onClick={onOpenTeleprompter}
              className="w-full py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-indigo-600/20 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              Mulai Latihan Teleprompter Sekarang
            </button>
          </div>

        </div>
      )}

    </div>
  );
};
