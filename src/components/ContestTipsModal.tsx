import React from 'react';
import { X, Award, CheckCircle, Star, Mic, Smile, ShieldAlert } from 'lucide-react';

interface ContestTipsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContestTipsModal: React.FC<ContestTipsModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-slate-200 relative max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Title */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center">
            <Award className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-xl sm:text-2xl font-black text-slate-900">
              Kriteria Penilaian & Tips Juara Pildacil SDIT
            </h3>
            <p className="text-xs text-slate-500">
              Panduan resmi standar perlombaan Festival Anak Sholeh & Porseni SDIT
            </p>
          </div>
        </div>

        {/* Judging Rubric Breakdown */}
        <div className="space-y-4">
          
          <div className="p-4 rounded-2xl bg-indigo-50/80 border border-indigo-200">
            <h4 className="font-extrabold text-sm text-indigo-950 flex items-center gap-2 mb-1">
              <Star className="w-4 h-4 text-indigo-600 fill-indigo-600" />
              1. Penguasaan Materi & Dalil (Bobot 35%)
            </h4>
            <p className="text-xs text-indigo-900 leading-relaxed">
              Kesesuaian tema dengan isi pidato, kefasihan bacaan ayat Al-Qur'an/hadits berharakat, kejelasan transliterasi & terjemahan, serta kelengkapan rukun salam dan hamdalah.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
            <h4 className="font-extrabold text-sm text-slate-900 flex items-center gap-2 mb-1">
              <Mic className="w-4 h-4 text-indigo-600" />
              2. Vokal, Artikulasi, & Intonasi (Bobot 30%)
            </h4>
            <p className="text-xs text-slate-700 leading-relaxed">
              Volume suara mantap terdengar jelas hingga barisan juri belakang, tempo tidak terburu-buru (100-120 kata/menit), intonasi dinamis (ada saatnya ceria, lembut, dan menggelegar), serta vokal A-I-U-E-O bulat.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200">
            <h4 className="font-extrabold text-sm text-amber-950 flex items-center gap-2 mb-1">
              <Smile className="w-4 h-4 text-amber-600" />
              3. Adab, Penampilan, & Ekspresi Panggung (Bobot 20%)
            </h4>
            <p className="text-xs text-amber-900 leading-relaxed">
              Kerapian busana muslim/muslimah, kesopanan saat naik & turun panggung, tatapan mata percaya diri kepada dewan juri, serta senyum tulus yang memancarkan aura anak sholeh.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200">
            <h4 className="font-extrabold text-sm text-purple-950 flex items-center gap-2 mb-1">
              <CheckCircle className="w-4 h-4 text-purple-600" />
              4. Ketepatan Waktu / Time Management (Bobot 15%)
            </h4>
            <p className="text-xs text-purple-900 leading-relaxed">
              Ketepatan menyelesaikan pidato dalam rentang toleransi waktu (misal: tepat 3 menit atau 5 menit tanpa terpotong bunyi bel juri dan tidak terlalu cepat berhenti).
            </p>
          </div>

        </div>

        {/* Pro Tips for Parents & Teachers */}
        <div className="mt-6 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs space-y-2">
          <p className="font-bold text-slate-800 flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-indigo-600" />
            Tips untuk Ustadz / Guru Pembimbing & Orang Tua:
          </p>
          <ul className="list-disc list-inside space-y-1 text-slate-600">
            <li>Gunakan fitur <strong>Teleprompter Mode</strong> dengan kecepatan 3.0x - 4.5x untuk membiasakan ritme nafas anak.</li>
            <li>Ajak anak membaca pantun dengan memberi jeda 1 detik agar terbiasa menunggu reaksi penonton.</li>
            <li>Cetak naskah pidato berukuran A4 untuk dibawa saat latihan mandiri di rumah.</li>
          </ul>
        </div>

        <button
          onClick={onClose}
          className="mt-6 w-full py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-sm transition-colors cursor-pointer"
        >
          Tutup Panduan
        </button>

      </div>
    </div>
  );
};
