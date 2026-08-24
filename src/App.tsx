/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { SpeechForm } from './components/SpeechForm';
import { ScriptViewer } from './components/ScriptViewer';
import { TeleprompterModal } from './components/TeleprompterModal';
import { SavedScriptsDrawer } from './components/SavedScriptsDrawer';
import { ContestTipsModal } from './components/ContestTipsModal';
import { PrintHandout } from './components/PrintHandout';
import { PildacilFormData, PildacilScript, SavedScriptItem } from './types';
import { Sparkles, Award, Play, BookOpen, Clock, Heart, Smile } from 'lucide-react';

const INITIAL_DEMO_SCRIPT: PildacilScript = {
  id: 'demo-script-1',
  title: 'Birrul Walidain: Kunci Ridho Allah dan Pintu Surga',
  studentName: 'Ahmad Mumtaz',
  gradeClass: 'Kelas 4 SDIT',
  durationMinutes: 3,
  deliveryStyle: 'Ceria',
  topic: 'Birrul Walidain: Berbakti Kepada Orang Tua',
  estimatedTotalSeconds: 180,
  wordCount: 385,
  moralKeytakeaway: 'Berbakti kepada ayah bunda dengan tidak membantah, selalu berkata santun, dan rajin mendoakan mereka di setiap sujud.',
  vocalStageTips: [
    'Awali salam dengan senyuman ceria dan tatap ramah seluruh dewan juri.',
    'Beri jeda 1 detik saat penonton atau hadirin menyahut "Cakep!" pada pantun.',
    'Bacakan ayat QS. Al-Isra dengan tartil dan suara bulat.',
    'Gunakan variasi tangan terbuka saat mengajak sahabat-sahabat berbuat baik.',
    'Tutup dengan membungkukkan badan tanda tawadhu dan hormat.'
  ],
  createdAt: new Date().toISOString(),
  sections: [
    {
      id: 'sec-1',
      type: 'salam',
      title: '1. Salam Lengkap & Sapaan Hangat',
      arabicText: 'السَّلاَمُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ',
      latinArabic: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
      content: `[Tersenyum manis, berdiri tegap, tatap ramah dewan juri dan seluruh hadirin]

Assalamu'alaikum Warahmatullahi Wabarakatuh!

[Jeda sejenak, tunggu hadirin menjawab salam]

Alhamdulillah, senang sekali rasanya saya, Ahmad Mumtaz dari Kelas 4 SDIT, dapat berdiri di panggung yang berkah ini di hadapan Bapak/Ibu Dewan Juri yang arif dan bijaksana, Ustadz-Ustadzah yang kami cintai, serta sahabat-sahabat Dai Cilik yang sholeh dan sholehah!`,
      stageDirections: 'Tersenyum lebar, tatap dewan juri, lambaikan tangan sopan.',
      intonationGuide: 'Ceria, ramah, dan penuh semangat',
      targetSeconds: 25
    },
    {
      id: 'sec-2',
      type: 'hamdalah',
      title: '2. Hamdalah & Sholawat Nabi',
      arabicText: 'الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ، وَالصَّلاَةُ وَالسَّلاَمُ عَلَى أَشْرَفِ الأَنْبِيَاءِ وَالْمُرْسَلِينَ ، سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ ، أَمَّا بَعْدُ',
      latinArabic: "Alhamdulillahi rabbil 'alamin, wash-shalatu was-salamu 'ala asyrafil anbiya'i wal mursalin, sayyidina Muhammadin wa 'ala alihi wa shahbihi ajma'in, amma ba'du.",
      content: `[Tangan kanan di dada kiri dengan penuh ketakziman]

Segala puji dan rasa syukur yang tiada terhingga marilah kita panjatkan ke hadirat Allah Subhanahu Wa Ta'ala, Sang Maha Pengasih yang tak pernah pilih kasih, Sang Maha Penyayang yang rasa sayang-Nya tak pernah hilang.

Sholawat berbingkaikan salam semoga senantiasa tercurah kepada tauladan mulia kita, junjungan Nabi Agung Muhammad Rasulullah Shalallahu 'Alaihi Wassalam.`,
      stageDirections: 'Tangan di dada, intonasi khusyuk dan penuh takzim.',
      intonationGuide: 'Khusyuk, berwibawa, dan berirama',
      targetSeconds: 30
    },
    {
      id: 'sec-3',
      type: 'pantun_pembuka',
      title: '3. Pantun Pembuka Ceria',
      content: `[Gerakan tangan berirama, ajak hadirin menyahut 'Cakep!']

Beli kurma manis di pasar Kramat, (Cakep!)
Dimakan bersama para sahabat. (Cakep!)
Kalau teman-teman ingin selamat dunia akhirat,
Ayo dengarkan pidato Mumtaz dengan penuh semangat!

Hadirin yang dirahmati Allah, pada kesempatan yang berbahagia ini, izinkan saya menyampaikan pidato bertajuk: "Birrul Walidain: Kunci Ridho Allah dan Pintu Surga".`,
      stageDirections: 'Beri jeda agar penonton menyahut "Cakep!", senyum interaktif.',
      intonationGuide: 'Jenaka, ceria, dan riang gembira',
      targetSeconds: 25
    },
    {
      id: 'sec-4',
      type: 'dalil',
      title: '4. Ayat Al-Qur\'an Pendek & Terjemahan',
      arabicText: 'وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوٓا۟ إِلَّآ إِيَّاهُ وَبِٱلْوَٰلِدَيْنِ إِحْسَٰنًا',
      latinArabic: "Wa qadhaa Rabbuka allaa ta'buduu illaa iyyaahu wa bil-waalidaini ihsaanaa.",
      translation: 'Dan Tuhanmu telah memerintahkan supaya kamu jangan menyembah selain Dia dan hendaklah kamu berbuat baik pada ibu bapakmu dengan sebaik-baiknya. (QS. Al-Isra: 23)',
      content: `[Suara ditekan lebih berbobot, lantang dan tartil]

Sahabat-sahabatku yang sholeh dan sholehah, Allah Subhanahu Wa Ta'ala berfirman dalam kitab suci Al-Qur'an Surat Al-Isra ayat 23:

"Wa qadhaa Rabbuka allaa ta'buduu illaa iyyaahu wa bil-waalidaini ihsaanaa."

Yang artinya: "Dan Tuhanmu telah memerintahkan agar kamu jangan menyembah selain Dia, dan hendaklah berbuat baik kepada ibu bapakmu dengan sebaik-baiknya."

Ayat ini mengingatkan kita, setelah kewajiban menyembah Allah, kewajiban terbesar kita adalah berbuat ihsan dan berbakti kepada kedua orang tua!`,
      stageDirections: 'Membaca ayat dengan tartil, pandangan mantap ke juri.',
      intonationGuide: 'Tartil, fasih, dan menyentuh hati',
      targetSeconds: 35
    },
    {
      id: 'sec-5',
      type: 'pesan_moral',
      title: '5. Pesan Moral & Teladan Anak SDIT',
      content: `[Gunakan ekspresi wajah bercerita dan gerakan tangan deskriptif]

Teman-temanku, ibu kita telah mengandung selama 9 bulan dengan susah payah, ayah kita memeras keringat membanting tulang mencari nafkah untuk biaya sekolah kita. 

Bagaimana cara kita membalas budi mereka?
Sangat mudah dan bisa kita mulai dari hal sederhana:
Satu, jangan pernah membentak atau berkata "Ah!" saat disuruh sholat atau belajar.
Dua, selalu cium tangan dan minta doa restu sebelum berangkat ke sekolah.
Tiga, doakan mereka setiap selesai sholat: "Rabbighfirli waliwalidayya warhamhuma kama rabbayani shaghira".

Ingat teman-teman, ridho Allah ada pada ridho orang tua, dan murka Allah ada pada murka orang tua!`,
      stageDirections: 'Hitung dengan jari 1, 2, 3 agar juri melihat poin tersusun rapi.',
      intonationGuide: 'Ceria, artikulatif, dan menyentuh kalbu',
      targetSeconds: 45
    },
    {
      id: 'sec-6',
      type: 'pantun_penutup',
      title: '6. Pantun Penutup & Permohonan Maaf',
      content: `[Tersenyum hangat, tangan terbuka]

Sebelum Mumtaz undur diri, ada satu pantun pamungkas:

Pohon beringin rindang daunnya, (Cakep!)
Burung gelatik terbang ke awan. (Cakep!)
Mari sayangi orang tua selamanya,
Semoga kita masuk surga bergandengan tangan!

Burung irian burung cendrawasih, cukup sekian dan terima kasih. Jika ada jarum yang patah jangan disimpan di dalam peti, jika ada kata Mumtaz yang salah jangan disimpan di dalam hati.`,
      stageDirections: 'Pantun berirama, tundukkan kepala sejenak tanda rendah hati.',
      intonationGuide: 'Ceria, berirama, dan berkesan',
      targetSeconds: 20
    },
    {
      id: 'sec-7',
      type: 'salam_penutup',
      title: '7. Salam Penutup Lengkap',
      arabicText: 'وَبِاللهِ التَّوْفِيقُ وَالهِدَايَةُ ، وَالسَّلاَمُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ',
      latinArabic: "Wabillahi taufiq wal hidayah, Wassalamu'alaikum Warahmatullahi Wabarakatuh",
      content: `[Satukan kedua telapak tangan di depan dada, tersenyum tulus]

Wabillahi taufiq wal hidayah, war-ridho wal 'inayah,
Wassalamu'alaikum Warahmatullahi Wabarakatuh!

[Membungkuk hormat kepada dewan juri dan hadirin]`,
      stageDirections: 'Satukan kedua telapak tangan di dada, senyum tulus, tunduk hormat.',
      intonationGuide: 'Lantang, mantap, dan berkumandang indah',
      targetSeconds: 15
    }
  ],
  fullText: `=== 1. Salam Lengkap & Sapaan Hangat ===
[ARAB] السَّلاَمُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ
[Tersenyum manis, berdiri tegap, tatap ramah dewan juri dan seluruh hadirin]

Assalamu'alaikum Warahmatullahi Wabarakatuh!

[Jeda sejenak, tunggu hadirin menjawab salam]

Alhamdulillah, senang sekali rasanya saya, Ahmad Mumtaz dari Kelas 4 SDIT, dapat berdiri di panggung yang berkah ini di hadapan Bapak/Ibu Dewan Juri yang arif dan bijaksana, Ustadz-Ustadzah yang kami cintai, serta sahabat-sahabat Dai Cilik yang sholeh dan sholehah!

=== 2. Hamdalah & Sholawat Nabi ===
[ARAB] الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ، وَالصَّلاَةُ وَالسَّلاَمُ عَلَى أَشْرَفِ الأَنْبِيَاءِ وَالْمُرْسَلِينَ ، سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ ، أَمَّا بَعْدُ
[Tangan kanan di dada kiri dengan penuh ketakziman]

Segala puji dan rasa syukur yang tiada terhingga marilah kita panjatkan ke hadirat Allah Subhanahu Wa Ta'ala, Sang Maha Pengasih yang tak pernah pilih kasih, Sang Maha Penyayang yang rasa sayang-Nya tak pernah hilang.

Sholawat berbingkaikan salam semoga senantiasa tercurah kepada tauladan mulia kita, junjungan Nabi Agung Muhammad Rasulullah Shalallahu 'Alaihi Wassalam.

=== 3. Pantun Pembuka Ceria ===
[Gerakan tangan berirama, ajak hadirin menyahut 'Cakep!']

Beli kurma manis di pasar Kramat, (Cakep!)
Dimakan bersama para sahabat. (Cakep!)
Kalau teman-teman ingin selamat dunia akhirat,
Ayo dengarkan pidato Mumtaz dengan penuh semangat!

Hadirin yang dirahmati Allah, pada kesempatan yang berbahagia ini, izinkan saya menyampaikan pidato bertajuk: "Birrul Walidain: Kunci Ridho Allah dan Pintu Surga".

=== 4. Ayat Al-Qur'an Pendek & Terjemahan ===
[ARAB] وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوٓا۟ إِلَّآ إِيَّاهُ وَبِٱلْوَٰلِدَيْنِ إِحْسَٰنًا
[ARTI] Dan Tuhanmu telah memerintahkan supaya kamu jangan menyembah selain Dia dan hendaklah kamu berbuat baik pada ibu bapakmu dengan sebaik-baiknya. (QS. Al-Isra: 23)
[Suara ditekan lebih berbobot, lantang dan tartil]

Sahabat-sahabatku yang sholeh dan sholehah, Allah Subhanahu Wa Ta'ala berfirman dalam kitab suci Al-Qur'an Surat Al-Isra ayat 23:

"Wa qadhaa Rabbuka allaa ta'buduu illaa iyyaahu wa bil-waalidaini ihsaanaa."

Yang artinya: "Dan Tuhanmu telah memerintahkan agar kamu jangan menyembah selain Dia, dan hendaklah berbuat baik kepada ibu bapakmu dengan sebaik-baiknya."

Ayat ini mengingatkan kita, setelah kewajiban menyembah Allah, kewajiban terbesar kita adalah berbuat ihsan dan berbakti kepada kedua orang tua!

=== 5. Pesan Moral & Teladan Anak SDIT ===
[Gunakan ekspresi wajah bercerita dan gerakan tangan deskriptif]

Teman-temanku, ibu kita telah mengandung selama 9 bulan dengan susah payah, ayah kita memeras keringat membanting tulang mencari nafkah untuk biaya sekolah kita. 

Bagaimana cara kita membalas budi mereka?
Sangat mudah dan bisa kita mulai dari hal sederhana:
Satu, jangan pernah membentak atau berkata "Ah!" saat disuruh sholat atau belajar.
Dua, selalu cium tangan dan minta doa restu sebelum berangkat ke sekolah.
Tiga, doakan mereka setiap selesai sholat: "Rabbighfirli waliwalidayya warhamhuma kama rabbayani shaghira".

Ingat teman-teman, ridho Allah ada pada ridho orang tua, dan murka Allah ada pada murka orang tua!

=== 6. Pantun Penutup & Permohonan Maaf ===
[Tersenyum hangat, tangan terbuka]

Sebelum Mumtaz undur diri, ada satu pantun pamungkas:

Pohon beringin rindang daunnya, (Cakep!)
Burung gelatik terbang ke awan. (Cakep!)
Mari sayangi orang tua selamanya,
Semoga kita masuk surga bergandengan tangan!

Burung irian burung cendrawasih, cukup sekian dan terima kasih. Jika ada jarum yang patah jangan disimpan di dalam peti, jika ada kata Mumtaz yang salah jangan disimpan di dalam hati.

=== 7. Salam Penutup Lengkap ===
[ARAB] وَبِاللهِ التَّوْفِيقُ وَالهِدَايَةُ ، وَالسَّلاَمُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ
[Satukan kedua telapak tangan di depan dada, tersenyum tulus]

Wabillahi taufiq wal hidayah, war-ridho wal 'inayah,
Wassalamu'alaikum Warahmatullahi Wabarakatuh!

[Membungkuk hormat kepada dewan juri dan hadirin]`
};

export default function App() {
  const [currentScript, setCurrentScript] = useState<PildacilScript>(INITIAL_DEMO_SCRIPT);
  const [isLoading, setIsLoading] = useState(false);
  const [savedScripts, setSavedScripts] = useState<SavedScriptItem[]>([]);
  const [isTeleprompterOpen, setIsTeleprompterOpen] = useState(false);
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);
  const [isTipsModalOpen, setIsTipsModalOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Load saved scripts from localStorage on initial mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('pildacil_saved_scripts');
      if (stored) {
        setSavedScripts(JSON.parse(stored));
      }
    } catch (e) {
      console.warn('Could not read saved scripts from localStorage', e);
    }
  }, []);

  // Save scripts to localStorage
  const handleSaveScript = (scriptToSave: PildacilScript) => {
    const existingIndex = savedScripts.findIndex(s => s.id === scriptToSave.id);
    let updated: SavedScriptItem[];

    const item: SavedScriptItem = {
      id: scriptToSave.id,
      title: scriptToSave.title,
      studentName: scriptToSave.studentName,
      gradeClass: scriptToSave.gradeClass,
      topic: scriptToSave.topic,
      durationMinutes: scriptToSave.durationMinutes,
      deliveryStyle: scriptToSave.deliveryStyle,
      createdAt: scriptToSave.createdAt || new Date().toISOString(),
      script: scriptToSave
    };

    if (existingIndex >= 0) {
      updated = [...savedScripts];
      updated[existingIndex] = item;
    } else {
      updated = [item, ...savedScripts];
    }

    setSavedScripts(updated);
    try {
      localStorage.setItem('pildacil_saved_scripts', JSON.stringify(updated));
    } catch (e) {
      console.warn('Could not write to localStorage', e);
    }
  };

  const handleDeleteSavedScript = (id: string) => {
    const updated = savedScripts.filter(s => s.id !== id);
    setSavedScripts(updated);
    try {
      localStorage.setItem('pildacil_saved_scripts', JSON.stringify(updated));
    } catch (e) {
      console.warn('Could not update localStorage', e);
    }
  };

  const handleSelectSavedScript = (script: PildacilScript) => {
    setCurrentScript(script);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Generate Script via Backend Gemini API endpoint
  const handleGenerateScript = async (formData: PildacilFormData) => {
    try {
      setIsLoading(true);
      setErrorMessage(null);

      const response = await fetch('/api/generate-pildacil', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) {
        throw new Error('Gagal menghubungi server generator.');
      }

      const generatedScript: PildacilScript = await response.json();
      setCurrentScript(generatedScript);
      
      // Smooth scroll to script viewer
      setTimeout(() => {
        const viewerEl = document.getElementById('script-viewer-section');
        if (viewerEl) {
          viewerEl.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } catch (error: any) {
      console.error('Generation error:', error);
      setErrorMessage('Terjadi kendala saat meracik naskah dengan AI. Silakan coba beberapa saat lagi.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleNewScript = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isCurrentScriptSaved = savedScripts.some(s => s.id === currentScript.id);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 font-sans">
      
      {/* Navigation Header */}
      <Navbar
        savedCount={savedScripts.length}
        onOpenSaved={() => setIsSavedDrawerOpen(true)}
        onNewScript={handleNewScript}
        onOpenTips={() => setIsTipsModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
        
        {/* Hero Section Banner */}
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 text-white p-6 sm:p-10 shadow-2xl border border-indigo-800/40">
          {/* Subtle Geometric Background pattern */}
          <div className="absolute inset-0 opacity-10 pointer-events-none bg-[radial-gradient(#818cf8_1px,transparent_1px)] [background-size:24px_24px]" />
          
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-400/30">
              <Sparkles className="w-3.5 h-3.5 text-indigo-300" />
              Platform Khusus Dai Cilik SDIT Indonesia
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight leading-tight">
              Kuasai Panggung Pidato Cilik dengan <span className="text-indigo-400">Naskah AI & Teleprompter</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-2xl">
              Rancang pidato pildacil berdurasi 3 atau 5 menit lengkap dengan salam, hamdalah, pantun ceria, ayat/hadits berharakat, pesan moral, serta latihan mandiri dengan teleprompter berkecepatan dinamis.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => setIsTeleprompterOpen(true)}
                className="px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm flex items-center gap-2 shadow-lg shadow-indigo-600/30 transition-all active:scale-95 cursor-pointer ring-4 ring-indigo-500/20"
              >
                <Play className="w-4 h-4 fill-current" />
                Coba Teleprompter Naskah Aktif
              </button>

              <button
                onClick={() => setIsTipsModalOpen(true)}
                className="px-5 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm border border-white/20 transition-all flex items-center gap-2 cursor-pointer"
              >
                <Award className="w-4 h-4 text-amber-300" />
                Tips & Kriteria Penilaian Lomba
              </button>
            </div>
          </div>
        </div>

        {/* Error Toast */}
        {errorMessage && (
          <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm font-medium flex items-center justify-between">
            <span>{errorMessage}</span>
            <button
              onClick={() => setErrorMessage(null)}
              className="text-xs font-bold underline ml-4 hover:text-rose-950 cursor-pointer"
            >
              Tutup
            </button>
          </div>
        )}

        {/* Form Section */}
        <section id="speech-form-section">
          <SpeechForm
            onSubmit={handleGenerateScript}
            isLoading={isLoading}
          />
        </section>

        {/* Script Viewer Section */}
        <section id="script-viewer-section" className="pt-6">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-indigo-600" />
              Naskah Pidato & Studio Latihan
            </h2>
            <span className="text-xs font-semibold text-slate-400">
              Terakhir diperbarui: {new Date(currentScript.createdAt).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>

          <ScriptViewer
            script={currentScript}
            onOpenTeleprompter={() => setIsTeleprompterOpen(true)}
            onSaveScript={handleSaveScript}
            isSaved={isCurrentScriptSaved}
            onUpdateScript={setCurrentScript}
          />
        </section>

      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-slate-200 bg-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex items-center gap-2 font-medium">
            <span className="font-bold text-slate-900">PildacilStudio</span>
            <span>•</span>
            <span>Studio Naskah Pidato & Teleprompter Dai Cilik SDIT</span>
          </div>
          <p>© {new Date().getFullYear()} PildacilStudio. Dibuat untuk mencetak generasi Dai Cilik berakhlak mulia.</p>
        </div>
      </footer>

      {/* Teleprompter Fullscreen Modal */}
      <TeleprompterModal
        script={currentScript}
        isOpen={isTeleprompterOpen}
        onClose={() => setIsTeleprompterOpen(false)}
      />

      {/* Saved Scripts Drawer */}
      <SavedScriptsDrawer
        isOpen={isSavedDrawerOpen}
        onClose={() => setIsSavedDrawerOpen(false)}
        savedScripts={savedScripts}
        onSelectScript={handleSelectSavedScript}
        onDeleteScript={handleDeleteSavedScript}
      />

      {/* Contest Tips Modal */}
      <ContestTipsModal
        isOpen={isTipsModalOpen}
        onClose={() => setIsTipsModalOpen(false)}
      />

      {/* Print Handout Sheet (Visible only when user hits print) */}
      <PrintHandout script={currentScript} />

    </div>
  );
}
