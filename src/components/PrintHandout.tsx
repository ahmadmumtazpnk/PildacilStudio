import React from 'react';
import { PildacilScript } from '../types';

interface PrintHandoutProps {
  script: PildacilScript;
}

export const PrintHandout: React.FC<PrintHandoutProps> = ({ script }) => {
  return (
    <div className="hidden print:block p-8 bg-white text-black font-sans max-w-4xl mx-auto">
      
      {/* Kop Surat Naskah Lomba Pildacil SDIT */}
      <div className="text-center border-b-2 border-black pb-4 mb-6">
        <h1 className="text-xl font-bold uppercase tracking-wider">
          Naskah Resmi Pidato Dai Cilik (Pildacil) SDIT
        </h1>
        <p className="text-sm font-medium text-gray-700">
          Festival Anak Sholeh & Evaluasi Pembelajaran Public Speaking
        </p>
      </div>

      {/* Biodata Siswa Card */}
      <div className="grid grid-cols-2 gap-4 border border-gray-400 p-4 rounded mb-6 text-sm">
        <div>
          <p><strong>Nama Peserta:</strong> {script.studentName}</p>
          <p><strong>Kelas:</strong> {script.gradeClass}</p>
          <p><strong>Topik / Judul:</strong> {script.topic}</p>
        </div>
        <div>
          <p><strong>Target Durasi:</strong> {script.durationMinutes} Menit (± {script.estimatedTotalSeconds} detik)</p>
          <p><strong>Gaya Pembawaan:</strong> {script.deliveryStyle}</p>
          <p><strong>Jumlah Kata:</strong> {script.wordCount} kata</p>
        </div>
      </div>

      {/* Structured Content */}
      <div className="space-y-6">
        {script.sections.map((sec, idx) => (
          <div key={idx} className="pb-4 border-b border-gray-200">
            <div className="flex justify-between items-center mb-1">
              <h3 className="font-bold text-base text-gray-900">
                {sec.title}
              </h3>
              <span className="text-xs text-gray-600 font-mono">
                [Durasi: ±{sec.targetSeconds} dtk] {sec.intonationGuide ? `| Nada: ${sec.intonationGuide}` : ''}
              </span>
            </div>

            {sec.stageDirections && (
              <p className="text-xs text-gray-600 italic mb-2">
                *Petunjuk Gerak: {sec.stageDirections}*
              </p>
            )}

            {sec.arabicText && (
              <div className="my-3 p-3 bg-gray-50 border border-gray-300 rounded text-right font-arabic text-xl leading-loose" dir="rtl">
                {sec.arabicText}
              </div>
            )}

            {sec.translation && (
              <p className="text-xs text-gray-700 mb-2">
                <strong>Artinya:</strong> {sec.translation}
              </p>
            )}

            <p className="text-sm leading-relaxed whitespace-pre-line text-gray-800">
              {sec.content}
            </p>
          </div>
        ))}
      </div>

      {/* Dewan Juri Scoring Sheet Footer */}
      <div className="mt-8 pt-6 border-t-2 border-gray-300 grid grid-cols-4 gap-4 text-center text-xs">
        <div className="border p-2 rounded">
          <p className="font-bold">1. Materi & Dalil (35)</p>
          <p className="mt-4 text-gray-400">Skor: .....</p>
        </div>
        <div className="border p-2 rounded">
          <p className="font-bold">2. Vokal & Artikulasi (30)</p>
          <p className="mt-4 text-gray-400">Skor: .....</p>
        </div>
        <div className="border p-2 rounded">
          <p className="font-bold">3. Adab & Ekspresi (20)</p>
          <p className="mt-4 text-gray-400">Skor: .....</p>
        </div>
        <div className="border p-2 rounded">
          <p className="font-bold">4. Ketepatan Waktu (15)</p>
          <p className="mt-4 text-gray-400">Skor: .....</p>
        </div>
      </div>

      <div className="mt-8 flex justify-between text-xs text-gray-500">
        <p>PildacilStudio — Dicetak pada {new Date().toLocaleDateString('id-ID')}</p>
        <p>Tanda Tangan Pelatih / Juri: ______________________</p>
      </div>

    </div>
  );
};
