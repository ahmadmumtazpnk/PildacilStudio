import React, { useState } from 'react';
import { 
  Sparkles, 
  Smile, 
  Flame, 
  Heart, 
  Clock, 
  User, 
  GraduationCap, 
  BookOpen, 
  Lightbulb, 
  Check, 
  Layers, 
  Send,
  HelpCircle
} from 'lucide-react';
import { PildacilFormData, DeliveryStyle } from '../types';
import { PRESET_TOPICS, GRADE_OPTIONS } from '../data/presetTopics';

interface SpeechFormProps {
  onSubmit: (data: PildacilFormData) => void;
  isLoading: boolean;
}

export const SpeechForm: React.FC<SpeechFormProps> = ({ onSubmit, isLoading }) => {
  const [topic, setTopic] = useState('');
  const [studentName, setStudentName] = useState('');
  const [gradeClass, setGradeClass] = useState('Kelas 4 SDIT (Level Utama Lomba)');
  const [durationMinutes, setDurationMinutes] = useState<3 | 5>(3);
  const [deliveryStyle, setDeliveryStyle] = useState<DeliveryStyle>('Ceria');
  const [subTheme, setSubTheme] = useState('');
  const [targetAudience, setTargetAudience] = useState('Lomba Pildacil SDIT Antar-Sekolah');
  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleSelectPreset = (preset: typeof PRESET_TOPICS[0]) => {
    setTopic(preset.title);
    setDeliveryStyle(preset.recommendedStyle);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    onSubmit({
      topic: topic.trim(),
      studentName: studentName.trim() || 'Dai Cilik',
      gradeClass,
      durationMinutes,
      deliveryStyle,
      subTheme: subTheme.trim(),
      targetAudience: targetAudience.trim()
    });
  };

  // Quick prefill for sample
  const handleQuickDemo = () => {
    setTopic('Birrul Walidain: Berbakti & Membahagiakan Orang Tua');
    setStudentName('Ahmad Mumtaz');
    setGradeClass('Kelas 4 SDIT (Level Utama Lomba)');
    setDurationMinutes(3);
    setDeliveryStyle('Ceria');
    setTargetAudience('Lomba Pildacil FASI / Porseni SDIT');
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-200 shadow-xl shadow-slate-100/70 overflow-hidden transition-all">
      {/* Top Professional Indigo Accent Bar */}
      <div className="h-2 bg-indigo-600 w-full" />

      <div className="p-6 sm:p-8 md:p-10">
        {/* Title & Badge */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 text-indigo-700 border border-indigo-200 mb-2">
              <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
              SPEECH CONFIGURATION ENGINE
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Rancang Naskah Pidato Dai Cilik
            </h2>
            <p className="text-sm text-slate-500 mt-1">
              Lengkapi data siswa & tema ceramah untuk membuat naskah SDIT berstruktur lengkap dengan panduan intonasi panggung.
            </p>
          </div>

          <button
            type="button"
            onClick={handleQuickDemo}
            className="self-start sm:self-auto inline-flex items-center gap-1.5 text-xs font-bold px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border border-slate-200 hover:border-indigo-200 transition-colors cursor-pointer"
          >
            <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
            Isi Contoh Cepat (Demo)
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-8 space-y-7">
          
          {/* Form Inputs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* 1. Nama Siswa */}
            <div>
              <label className="block text-sm font-bold text-slate-800 mb-2">
                <span className="flex items-center gap-2">
                  <User className="w-4 h-4 text-indigo-600" />
                  Nama Siswa / Dai Cilik <span className="text-rose-500">*</span>
                </span>
              </label>
              <input
                type="text"
                value={studentName}
                onChange={(e) => setStudentName(e.target.value)}
                placeholder="Contoh: Ahmad Mumtaz / Fatimah Azzahra"
                required
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-slate-900 placeholder:text-slate-400 font-medium outline-none transition-all"
              />
              <p className="text-xs text-slate-400 mt-1.5">
                Nama ini akan disisipkan dengan santun dan ceria di dalam naskah pidato & pantun.
              </p>
            </div>

            {/* 2. Kelas SDIT */}
            <div>
              <label className="block text-sm font-bold text-slate-800 mb-2">
                <span className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-indigo-600" />
                  Kelas SDIT <span className="text-rose-500">*</span>
                </span>
              </label>
              <select
                value={gradeClass}
                onChange={(e) => setGradeClass(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-slate-900 font-medium outline-none transition-all cursor-pointer"
              >
                {GRADE_OPTIONS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
              <p className="text-xs text-slate-400 mt-1.5">
                Kosakata dan analogi cerita akan disesuaikan dengan tingkat usia kelas ini.
              </p>
            </div>

          </div>

          {/* 3. Topik Ceramah */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="block text-sm font-bold text-slate-800">
                <span className="flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-indigo-600" />
                  Topik / Tema Ceramah <span className="text-rose-500">*</span>
                </span>
              </label>
              <span className="text-xs text-slate-400">Pilih rekomendasi di bawah atau ketik bebas</span>
            </div>

            <input
              type="text"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              placeholder="Contoh: Birrul Walidain: Kunci Ridho Allah dan Pintu Surga"
              required
              className="w-full px-4 py-3.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 text-slate-900 placeholder:text-slate-400 font-semibold outline-none transition-all"
            />

            {/* Quick Preset Topics Chips */}
            <div className="mt-3">
              <p className="text-xs font-bold text-slate-500 mb-2 flex items-center gap-1.5 uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-indigo-600" />
                Pilihan Topik Terpopuler Lomba SDIT:
              </p>
              <div className="flex flex-wrap gap-2">
                {PRESET_TOPICS.map((preset) => {
                  const isSelected = topic === preset.title;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleSelectPreset(preset)}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-xl border transition-all text-left cursor-pointer ${
                        isSelected
                          ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm shadow-indigo-200'
                          : 'bg-slate-50 hover:bg-indigo-50 text-slate-700 hover:text-indigo-700 border-slate-200 hover:border-indigo-300'
                      }`}
                    >
                      {preset.title.split(':')[0]}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 4. Durasi & 5. Gaya Pembawaan */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">

            {/* Durasi (3/5 Menit) */}
            <div className="lg:col-span-5">
              <label className="block text-sm font-bold text-slate-800 mb-2">
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-indigo-600" />
                  Target Durasi Pidato <span className="text-rose-500">*</span>
                </span>
              </label>
              
              <div className="grid grid-cols-2 gap-3">
                {/* 3 Menit */}
                <button
                  type="button"
                  onClick={() => setDurationMinutes(3)}
                  className={`relative p-4 rounded-xl border-2 text-left transition-all cursor-pointer ${
                    durationMinutes === 3
                      ? 'border-indigo-600 bg-indigo-50/70 shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-lg font-black text-slate-900">3 Menit</span>
                    {durationMinutes === 3 && (
                      <span className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-medium text-slate-500">
                    ± 350 - 450 kata
                  </p>
                  <span className="inline-block mt-2 text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded-md">
                    Standar Lomba
                  </span>
                </button>

                {/* 5 Menit */}
                <button
                  type="button"
                  onClick={() => setDurationMinutes(5)}
                  className={`relative p-4 rounded-xl border-2 text-left transition-all cursor-pointer ${
                    durationMinutes === 5
                      ? 'border-indigo-600 bg-indigo-50/70 shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-lg font-black text-slate-900">5 Menit</span>
                    {durationMinutes === 5 && (
                      <span className="w-5 h-5 rounded-full bg-indigo-600 text-white flex items-center justify-center">
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-medium text-slate-500">
                    ± 650 - 750 kata
                  </p>
                  <span className="inline-block mt-2 text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-100 px-2 py-0.5 rounded-md">
                    Kultum & Lomba Senior
                  </span>
                </button>
              </div>
            </div>

            {/* Gaya Pembawaan (Ceria / Tegas / Menyentuh Hati) */}
            <div className="lg:col-span-7">
              <label className="block text-sm font-bold text-slate-800 mb-2">
                <span className="flex items-center gap-2">
                  <Smile className="w-4 h-4 text-indigo-600" />
                  Gaya Pembawaan <span className="text-rose-500">*</span>
                </span>
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                
                {/* Ceria */}
                <button
                  type="button"
                  onClick={() => setDeliveryStyle('Ceria')}
                  className={`p-3.5 rounded-xl border-2 text-left transition-all cursor-pointer ${
                    deliveryStyle === 'Ceria'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-900 shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Smile className={`w-4 h-4 ${deliveryStyle === 'Ceria' ? 'text-indigo-600' : 'text-amber-500'}`} />
                    <span className="text-xs font-bold uppercase tracking-wider">CERIA</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-tight">
                    Humoris, senyum lebar, pantun menggemaskan & interaktif.
                  </p>
                </button>

                {/* Tegas */}
                <button
                  type="button"
                  onClick={() => setDeliveryStyle('Tegas')}
                  className={`p-3.5 rounded-xl border-2 text-left transition-all cursor-pointer ${
                    deliveryStyle === 'Tegas'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-900 shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Flame className={`w-4 h-4 ${deliveryStyle === 'Tegas' ? 'text-indigo-600' : 'text-rose-500'}`} />
                    <span className="text-xs font-bold uppercase tracking-wider">TEGAS</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-tight">
                    Lantang, berwibawa, penuh semangat menggelora.
                  </p>
                </button>

                {/* Menyentuh Hati */}
                <button
                  type="button"
                  onClick={() => setDeliveryStyle('Menyentuh Hati')}
                  className={`p-3.5 rounded-xl border-2 text-left transition-all cursor-pointer ${
                    deliveryStyle === 'Menyentuh Hati'
                      ? 'border-indigo-600 bg-indigo-50 text-indigo-900 shadow-sm'
                      : 'border-slate-200 hover:border-slate-300 bg-white'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Heart className={`w-4 h-4 ${deliveryStyle === 'Menyentuh Hati' ? 'text-indigo-600' : 'text-indigo-500'}`} />
                    <span className="text-xs font-bold uppercase tracking-wider">MENYENTUH</span>
                  </div>
                  <p className="text-[11px] text-slate-600 leading-tight">
                    Lembut, khusyuk, menyentuh kalbu & rasa cinta.
                  </p>
                </button>

              </div>
            </div>

          </div>

          {/* Opsi Tambahan Toggle */}
          <div className="pt-2">
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="text-xs font-semibold text-slate-600 hover:text-indigo-700 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5" />
              {showAdvanced ? 'Sembunyikan Opsi Lanjutan' : '+ Tampilkan Opsi Lanjutan (Fokus Lomba & Target Audiens)'}
            </button>

            {showAdvanced && (
              <div className="mt-4 p-4 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Target Acara / Lomba
                  </label>
                  <input
                    type="text"
                    value={targetAudience}
                    onChange={(e) => setTargetAudience(e.target.value)}
                    placeholder="Contoh: Lomba Pildacil FASI / Pesantren Kilat Ramadhan"
                    className="w-full px-3 py-2 text-xs rounded-lg bg-white border border-slate-200 text-slate-800 outline-none focus:border-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Catatan Khusus / Sisipan Pantun Tambahan
                  </label>
                  <input
                    type="text"
                    value={subTheme}
                    onChange={(e) => setSubTheme(e.target.value)}
                    placeholder="Contoh: Sisipkan pantun tentang sayur bayam & game online"
                    className="w-full px-3 py-2 text-xs rounded-lg bg-white border border-slate-200 text-slate-800 outline-none focus:border-indigo-500"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Mandatory Structure Notice */}
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
            <p className="font-bold flex items-center gap-1.5 mb-1 text-slate-900">
              <Check className="w-4 h-4 text-indigo-600" />
              Struktur Standar Pildacil SDIT Otomatis Terpenuhi:
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2 font-medium text-slate-600">
              <div>1. Salam Lengkap & Sapaan</div>
              <div>2. Hamdalah & Sholawat</div>
              <div>3. Pantun Pembuka Ceria</div>
              <div>4. Ayat/Hadits & Terjemahan</div>
              <div>5. Pesan Moral & Contoh SD</div>
              <div>6. Pantun Penutup & Salam</div>
            </div>
          </div>

          {/* Submit Button */}
          <div>
            <button
              type="submit"
              disabled={isLoading || !topic.trim()}
              className={`w-full py-4 px-6 rounded-xl font-bold text-base sm:text-lg text-white shadow-md flex items-center justify-center gap-2.5 transition-all cursor-pointer ${
                isLoading || !topic.trim()
                  ? 'bg-slate-300 cursor-not-allowed shadow-none'
                  : 'bg-indigo-600 hover:bg-indigo-700 active:scale-[0.99] shadow-indigo-200'
              }`}
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Meracik Naskah Pildacil Berbobot dengan Gemini AI...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>GENERATE SCRIPT & BUKA TELEPROMPTER</span>
                </>
              )}
            </button>
          </div>

        </form>
      </div>
    </div>
  );
};
