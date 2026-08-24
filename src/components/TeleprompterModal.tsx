import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Maximize, 
  Minimize, 
  Type, 
  Sliders, 
  Sun, 
  Moon, 
  Volume2, 
  VolumeX, 
  FlipHorizontal, 
  Eye, 
  EyeOff, 
  X, 
  Sparkles, 
  Award, 
  Clock,
  Settings,
  ChevronUp,
  ChevronDown,
  Info
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PildacilScript, TeleprompterSettings } from '../types';
import { playCountdownBeep, playTickSound, playTimeWarningChime } from '../utils/audioMetronome';

interface TeleprompterModalProps {
  script: PildacilScript;
  isOpen: boolean;
  onClose: () => void;
}

export const TeleprompterModal: React.FC<TeleprompterModalProps> = ({
  script,
  isOpen,
  onClose
}) => {
  // Settings state
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(3.5); // 1 to 10
  const [fontSize, setFontSize] = useState(38); // px
  const [theme, setTheme] = useState<'dark' | 'yellow-black' | 'sepia' | 'light'>('yellow-black');
  const [textWidth, setTextWidth] = useState<'compact' | 'normal' | 'wide'>('normal');
  const [flipX, setFlipX] = useState(false);
  const [flipY, setFlipY] = useState(false);
  const [showStageDirections, setShowStageDirections] = useState(true);
  const [showFocusBar, setShowFocusBar] = useState(true);
  const [enableMetronome, setEnableMetronome] = useState(false);
  
  // Timer & Countdown state
  const [countdown, setCountdown] = useState<number | null>(null);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [showShortcutHelp, setShowShortcutHelp] = useState(false);

  // Refs
  const containerRef = useRef<HTMLDivElement | null>(null);
  const scrollContentRef = useRef<HTMLDivElement | null>(null);
  const animFrameRef = useRef<number | null>(null);
  const timerIntervalRef = useRef<any>(null);
  const metronomeIntervalRef = useRef<any>(null);
  const lastScrollYRef = useRef(0);
  const isPlayingRef = useRef(isPlaying);
  const speedRef = useRef(speed);

  isPlayingRef.current = isPlaying;
  speedRef.current = speed;

  const targetDurationSeconds = script.durationMinutes * 60;

  // Auto-scroll loop using requestAnimationFrame
  const scrollStep = useCallback(() => {
    if (!scrollContentRef.current || !isPlayingRef.current) return;

    const el = scrollContentRef.current;
    // Speed factor: 1 is ~15px/s, 10 is ~120px/s
    const pxPerFrame = (speedRef.current * 0.45);
    el.scrollTop += pxPerFrame;

    // Check if reached the bottom
    if (el.scrollTop + el.clientHeight >= el.scrollHeight - 15) {
      setIsPlaying(false);
      setIsFinished(true);
      triggerCelebration();
      return;
    }

    animFrameRef.current = requestAnimationFrame(scrollStep);
  }, []);

  const triggerCelebration = () => {
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.6 }
    });
    playTimeWarningChime();
  };

  // Start / Pause toggle with optional 3-2-1 Countdown
  const handleTogglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    } else {
      if (isFinished) {
        handleReset();
      }
      // Start 3-2-1 countdown if starting from top or user preference
      if (elapsedSeconds === 0) {
        startCountdown();
      } else {
        setIsPlaying(true);
      }
    }
  };

  const startCountdown = () => {
    setCountdown(3);
    playCountdownBeep(false);

    let count = 3;
    const interval = setInterval(() => {
      count -= 1;
      if (count > 0) {
        setCountdown(count);
        playCountdownBeep(false);
      } else if (count === 0) {
        setCountdown(0); // Show "Mulai / GO!"
        playCountdownBeep(true);
      } else {
        clearInterval(interval);
        setCountdown(null);
        setIsPlaying(true);
      }
    }, 900);
  };

  // Play effect hook
  useEffect(() => {
    if (isPlaying) {
      animFrameRef.current = requestAnimationFrame(scrollStep);
      
      // Timer interval
      timerIntervalRef.current = setInterval(() => {
        setElapsedSeconds(prev => {
          const next = prev + 1;
          // Warning chime when target duration reached
          if (next === targetDurationSeconds) {
            playTimeWarningChime();
          }
          return next;
        });
      }, 1000);

      // Metronome interval
      if (enableMetronome) {
        metronomeIntervalRef.current = setInterval(() => {
          playTickSound(600, 0.03, 0.08);
        }, 1000);
      }
    } else {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      if (metronomeIntervalRef.current) clearInterval(metronomeIntervalRef.current);
    }

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
      if (metronomeIntervalRef.current) clearInterval(metronomeIntervalRef.current);
    };
  }, [isPlaying, scrollStep, enableMetronome, targetDurationSeconds]);

  // Reset teleprompter
  const handleReset = () => {
    setIsPlaying(false);
    setIsFinished(false);
    setElapsedSeconds(0);
    if (scrollContentRef.current) {
      scrollContentRef.current.scrollTop = 0;
    }
  };

  // Toggle Fullscreen
  const handleToggleFullscreen = () => {
    if (!document.fullscreenElement) {
      containerRef.current?.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  // Keyboard Shortcuts Handler
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in an input
      if (['input', 'textarea'].includes((e.target as HTMLElement)?.tagName?.toLowerCase())) return;

      switch (e.code) {
        case 'Space':
          e.preventDefault();
          handleTogglePlay();
          break;
        case 'ArrowUp':
          e.preventDefault();
          setSpeed(s => Math.min(10, +(s + 0.5).toFixed(1)));
          break;
        case 'ArrowDown':
          e.preventDefault();
          setSpeed(s => Math.max(1, +(s - 0.5).toFixed(1)));
          break;
        case 'Equal':
        case 'NumpadAdd':
          e.preventDefault();
          setFontSize(f => Math.min(72, f + 4));
          break;
        case 'Minus':
        case 'NumpadSubtract':
          e.preventDefault();
          setFontSize(f => Math.max(20, f - 4));
          break;
        case 'KeyR':
          e.preventDefault();
          handleReset();
          break;
        case 'KeyF':
          e.preventDefault();
          handleToggleFullscreen();
          break;
        case 'KeyM':
          e.preventDefault();
          setFlipX(fx => !fx);
          break;
        case 'Escape':
          if (!document.fullscreenElement) {
            onClose();
          }
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isPlaying, isFinished, elapsedSeconds]);

  if (!isOpen) return null;

  // Format Elapsed & Target Time
  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainder = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remainder.toString().padStart(2, '0')}`;
  };

  // Theme Styles
  const themeStyles = {
    dark: 'bg-black text-slate-100',
    'yellow-black': 'bg-black text-amber-300',
    sepia: 'bg-[#1e1a14] text-[#f7e6c4]',
    light: 'bg-slate-100 text-slate-900'
  };

  const textWidthClasses = {
    compact: 'max-w-xl',
    normal: 'max-w-3xl',
    wide: 'max-w-5xl'
  };

  // Flip classes
  const flipClass = flipX && flipY 
    ? 'teleprompter-flip-both' 
    : flipX 
    ? 'teleprompter-flip-x' 
    : flipY 
    ? 'teleprompter-flip-y' 
    : '';

  // Timing Progress percentage
  const progressPercent = Math.min(100, (elapsedSeconds / targetDurationSeconds) * 100);
  const isOverTime = elapsedSeconds > targetDurationSeconds;

  return (
    <div 
      ref={containerRef}
      className={`fixed inset-0 z-50 flex flex-col select-none ${themeStyles[theme]} font-sans overflow-hidden`}
    >
      {/* Top Status Bar */}
      <div className="flex-shrink-0 z-30 bg-black/60 backdrop-blur border-b border-white/10 px-4 sm:px-6 py-2.5 flex items-center justify-between">
        
        {/* Left: Speech Info */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-indigo-600/40 border border-indigo-500/40 flex items-center justify-center text-indigo-300 font-bold text-xs">
            PS
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-white truncate max-w-[200px] sm:max-w-sm">
                {script.title}
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded-full font-bold bg-indigo-950 text-indigo-300 border border-indigo-800/50 hidden sm:inline-block">
                {script.studentName} ({script.gradeClass})
              </span>
            </div>
          </div>
        </div>

        {/* Center: Live Rehearsal Stopwatch */}
        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-2 px-3.5 py-1 rounded-xl font-mono text-sm font-bold border transition-colors ${
            isOverTime
              ? 'bg-rose-950/80 text-rose-300 border-rose-700 animate-pulse'
              : elapsedSeconds >= targetDurationSeconds - 30
              ? 'bg-amber-950/80 text-amber-300 border-amber-700'
              : 'bg-indigo-950/80 text-indigo-300 border-indigo-700'
          }`}>
            <Clock className="w-4 h-4" />
            <span>{formatTime(elapsedSeconds)}</span>
            <span className="text-white/40">/</span>
            <span className="text-white/60">{formatTime(targetDurationSeconds)}</span>
          </div>

          <button
            onClick={() => setShowShortcutHelp(!showShortcutHelp)}
            className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors hidden md:block cursor-pointer"
            title="Bantuan Tombol Keyboard"
          >
            <Info className="w-4 h-4" />
          </button>
        </div>

        {/* Right: Exit & Close */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleToggleFullscreen}
            className="p-2 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            title="Layar Penuh (F)"
          >
            {isFullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
          </button>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/10 text-white/80 hover:text-white hover:bg-rose-600 transition-colors"
            title="Tutup Teleprompter (Esc)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

      </div>

      {/* Progress Bar */}
      <div className="w-full h-1 bg-white/10 relative z-20">
        <div 
          className={`h-full transition-all duration-300 ${
            isOverTime ? 'bg-rose-500' : 'bg-indigo-500'
          }`}
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Focus Line / Reading Marker in the Center */}
      {showFocusBar && (
        <div className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 z-20 flex items-center justify-between px-6 opacity-40">
          <div className="w-12 h-1 rounded-full bg-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.8)]" />
          <div className="flex-1 mx-4 h-[1px] bg-gradient-to-r from-indigo-500/60 via-indigo-400/80 to-indigo-500/60 shadow-[0_0_8px_rgba(99,102,241,0.4)]" />
          <div className="w-12 h-1 rounded-full bg-indigo-400 shadow-[0_0_12px_rgba(99,102,241,0.8)]" />
        </div>
      )}

      {/* 3-2-1 Countdown Overlay */}
      {countdown !== null && (
        <div className="absolute inset-0 z-40 bg-black/80 backdrop-blur-xs flex flex-col items-center justify-center animate-fade-in">
          <div className="w-36 h-36 rounded-full bg-indigo-600/30 border-4 border-indigo-400 flex items-center justify-center text-6xl sm:text-7xl font-black text-indigo-300 shadow-[0_0_50px_rgba(99,102,241,0.5)] animate-scale">
            {countdown === 0 ? 'GO!' : countdown}
          </div>
          <p className="text-lg font-bold text-white/80 mt-6 tracking-wide">
            {countdown === 0 ? 'Bismillah! Silakan mulai berbicara...' : 'Bersiap di depan kamera / dewan juri...'}
          </p>
        </div>
      )}

      {/* Finished Dialog Notification */}
      {isFinished && (
        <div className="absolute top-20 left-1/2 -translate-x-1/2 z-40 px-6 py-4 rounded-2xl bg-indigo-900/90 border-2 border-indigo-400 text-white shadow-2xl backdrop-blur flex items-center gap-4 animate-bounce">
          <Award className="w-8 h-8 text-amber-300 shrink-0" />
          <div>
            <h4 className="font-extrabold text-base text-amber-200">
              Alhamdulillah! Latihan Selesai 🎉
            </h4>
            <p className="text-xs text-indigo-100">
              Waktu bicara: {formatTime(elapsedSeconds)} (Target: {script.durationMinutes} menit)
            </p>
          </div>
          <button
            onClick={handleReset}
            className="px-3.5 py-1.5 rounded-xl bg-indigo-500 hover:bg-indigo-400 text-white font-bold text-xs transition-colors cursor-pointer"
          >
            Ulangi Lagi
          </button>
        </div>
      )}

      {/* Teleprompter Scrolling Area */}
      <div 
        ref={scrollContentRef}
        className={`flex-1 overflow-y-auto no-scrollbar relative z-10 px-6 sm:px-12 py-32 transition-transform ${flipClass}`}
        style={{
          scrollBehavior: isPlaying ? 'auto' : 'smooth'
        }}
      >
        <div className={`mx-auto ${textWidthClasses[textWidth]} space-y-12`}>
          
          {/* Script Header Banner */}
          <div className="text-center pb-8 border-b border-white/10">
            <span className="text-xs uppercase font-bold tracking-widest text-indigo-300 bg-indigo-950/80 px-3 py-1 rounded-full border border-indigo-800">
              {script.durationMinutes} Menit • Gaya: {script.deliveryStyle}
            </span>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black mt-4 tracking-tight leading-tight">
              {script.title}
            </h1>
            <p className="text-base text-white/60 mt-2 font-medium">
              Dai Cilik: <strong className="text-white">{script.studentName}</strong> ({script.gradeClass})
            </p>
          </div>

          {/* Sections Loop */}
          {script.sections.map((section, idx) => (
            <div 
              key={section.id || idx}
              className="py-6 transition-all border-b border-white/5 last:border-0"
            >
              {/* Section Badge & Title */}
              <div className="flex flex-wrap items-center gap-2 mb-4 opacity-75">
                <span className="text-xs font-black px-2.5 py-1 rounded-md bg-white/15 text-white/90 uppercase tracking-wide">
                  {section.title}
                </span>

                {section.intonationGuide && (
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-purple-900/60 text-purple-200 border border-purple-700/50">
                    🎵 {section.intonationGuide}
                  </span>
                )}

                <span className="text-xs font-mono text-white/40 ml-auto">
                  ± {section.targetSeconds} detik
                </span>
              </div>

              {/* Stage Directions Badge (If enabled) */}
              {showStageDirections && section.stageDirections && (
                <div className="mb-4 p-3 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-200 text-sm font-medium flex items-center gap-2">
                  <span className="text-base">🎭</span>
                  <span><strong>Petunjuk Gerak:</strong> {section.stageDirections}</span>
                </div>
              )}

              {/* Arabic Script if exists */}
              {section.arabicText && (
                <div className="my-6 p-6 rounded-2xl bg-white/5 border border-white/10 text-right font-arabic leading-loose">
                  <p 
                    className="text-emerald-300 font-bold"
                    style={{ fontSize: `${fontSize * 1.15}px`, lineHeight: '1.9' }}
                    dir="rtl"
                  >
                    {section.arabicText}
                  </p>
                  {section.latinArabic && (
                    <p className="text-xs sm:text-sm text-white/60 font-sans italic text-left mt-3">
                      "{section.latinArabic}"
                    </p>
                  )}
                  {section.translation && (
                    <p className="text-xs sm:text-sm text-emerald-200/90 font-sans text-left mt-1.5 font-medium">
                      <strong>Artinya:</strong> {section.translation}
                    </p>
                  )}
                </div>
              )}

              {/* Section Speech Text */}
              <div 
                className="font-medium tracking-wide leading-relaxed transition-all whitespace-pre-line"
                style={{ fontSize: `${fontSize}px`, lineHeight: '1.65' }}
              >
                {section.content}
              </div>

            </div>
          ))}

          {/* Bottom Padding space to scroll past end */}
          <div className="h-96 flex flex-col items-center justify-center text-white/30 text-center">
            <Award className="w-12 h-12 mb-3 text-emerald-400" />
            <p className="text-xl font-bold text-white/70">Akhir Pidato Dai Cilik</p>
            <p className="text-sm text-white/40 mt-1">Lakukan salam penutup dan senyum penghormatan ke dewan juri.</p>
          </div>

        </div>
      </div>

      {/* Floating Bottom Control Bar */}
      <div className="flex-shrink-0 z-30 bg-black/85 backdrop-blur-md border-t border-white/15 px-4 sm:px-8 py-3.5">
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-4">
          
          {/* Left: Playback Controls */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleTogglePlay}
              className={`flex items-center justify-center gap-2 px-6 py-3 rounded-2xl font-bold text-sm sm:text-base shadow-lg transition-all active:scale-95 cursor-pointer ${
                isPlaying
                  ? 'bg-amber-500 hover:bg-amber-600 text-black shadow-amber-500/20'
                  : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-600/30'
              }`}
            >
              {isPlaying ? (
                <>
                  <Pause className="w-5 h-5 fill-current" />
                  <span>Jeda (Spasi)</span>
                </>
              ) : (
                <>
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                  <span>{elapsedSeconds > 0 ? 'Lanjutkan' : 'Mulai Bicara'}</span>
                </>
              )}
            </button>

            <button
              onClick={handleReset}
              className="p-3 rounded-2xl bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              title="Reset ke Awal (R)"
            >
              <RotateCcw className="w-5 h-5" />
            </button>
          </div>

          {/* Center: Speed & Font Size Sliders */}
          <div className="flex items-center gap-4 sm:gap-6 flex-wrap">
            
            {/* Speed Slider */}
            <div className="flex items-center gap-2 bg-white/10 px-3.5 py-1.5 rounded-2xl">
              <span className="text-xs font-bold text-white/70">Kecepatan:</span>
              <button
                onClick={() => setSpeed(s => Math.max(1, +(s - 0.5).toFixed(1)))}
                className="w-6 h-6 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-xs font-bold cursor-pointer"
              >
                -
              </button>
              <input
                type="range"
                min="1"
                max="8"
                step="0.5"
                value={speed}
                onChange={(e) => setSpeed(parseFloat(e.target.value))}
                className="w-20 sm:w-28 accent-indigo-400 cursor-pointer"
              />
              <button
                onClick={() => setSpeed(s => Math.min(8, +(s + 0.5).toFixed(1)))}
                className="w-6 h-6 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center text-xs font-bold cursor-pointer"
              >
                +
              </button>
              <span className="text-xs font-mono font-bold text-indigo-300 w-8 text-right">
                {speed}x
              </span>
            </div>

            {/* Font Size Adjuster */}
            <div className="flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-2xl">
              <Type className="w-3.5 h-3.5 text-white/70" />
              <button
                onClick={() => setFontSize(f => Math.max(22, f - 4))}
                className="px-2 py-0.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer"
              >
                A-
              </button>
              <span className="text-xs font-mono font-bold text-white px-1">
                {fontSize}px
              </span>
              <button
                onClick={() => setFontSize(f => Math.min(68, f + 4))}
                className="px-2 py-0.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer"
              >
                A+
              </button>
            </div>

          </div>

          {/* Right: Quick Options (Mirror, Theme, Stage directions) */}
          <div className="flex items-center gap-2">
            
            {/* Mirror / Flip Horizontal for Glass Rig */}
            <button
              onClick={() => setFlipX(!flipX)}
              className={`p-2.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors ${
                flipX
                  ? 'bg-emerald-600 border-emerald-500 text-white'
                  : 'bg-white/10 border-white/10 text-white/70 hover:text-white'
              }`}
              title="Mirror Horizontal (Kaca Prompter)"
            >
              <FlipHorizontal className="w-4 h-4" />
              <span className="hidden xl:inline">Mirror</span>
            </button>

            {/* Stage Directions Toggle */}
            <button
              onClick={() => setShowStageDirections(!showStageDirections)}
              className={`p-2.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors ${
                showStageDirections
                  ? 'bg-amber-600 border-amber-500 text-white'
                  : 'bg-white/10 border-white/10 text-white/70 hover:text-white'
              }`}
              title="Tampilkan/Sembunyikan Petunjuk Gerak Tubuh"
            >
              {showStageDirections ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
              <span className="hidden xl:inline">Gerakan</span>
            </button>

            {/* Metronome Beat */}
            <button
              onClick={() => setEnableMetronome(!enableMetronome)}
              className={`p-2.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-colors ${
                enableMetronome
                  ? 'bg-teal-600 border-teal-500 text-white'
                  : 'bg-white/10 border-white/10 text-white/70 hover:text-white'
              }`}
              title="Metronom / Ketukan Ritme Tempo Bicara"
            >
              {enableMetronome ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Theme Picker */}
            <div className="flex items-center gap-1 bg-white/10 p-1 rounded-xl">
              <button
                onClick={() => setTheme('yellow-black')}
                className={`w-6 h-6 rounded-lg bg-black text-amber-300 font-black text-[10px] border ${
                  theme === 'yellow-black' ? 'border-amber-400 ring-1 ring-amber-400' : 'border-transparent'
                }`}
                title="Warna Kuning di Hitam (Kontras Tinggi TV)"
              >
                Y
              </button>
              <button
                onClick={() => setTheme('dark')}
                className={`w-6 h-6 rounded-lg bg-black text-white font-black text-[10px] border ${
                  theme === 'dark' ? 'border-white ring-1 ring-white' : 'border-transparent'
                }`}
                title="Warna Putih di Hitam (Studio Dark)"
              >
                W
              </button>
              <button
                onClick={() => setTheme('sepia')}
                className={`w-6 h-6 rounded-lg bg-[#2b241c] text-[#f7e6c4] font-black text-[10px] border ${
                  theme === 'sepia' ? 'border-amber-200 ring-1 ring-amber-200' : 'border-transparent'
                }`}
                title="Warna Sepia Hangat"
              >
                S
              </button>
            </div>

          </div>

        </div>
      </div>

      {/* Keyboard Shortcut Help Modal */}
      {showShortcutHelp && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 p-6 rounded-3xl max-w-md w-full text-white shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Sliders className="w-5 h-5 text-emerald-400" />
                Pintasan Keyboard Teleprompter
              </h3>
              <button
                onClick={() => setShowShortcutHelp(false)}
                className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center py-1.5 border-b border-white/10">
                <span className="text-slate-300">Play / Pause Scroll</span>
                <kbd className="px-2.5 py-1 rounded bg-slate-800 border border-slate-600 font-mono text-xs">Spasi</kbd>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-white/10">
                <span className="text-slate-300">Tambah / Kurang Kecepatan</span>
                <kbd className="px-2.5 py-1 rounded bg-slate-800 border border-slate-600 font-mono text-xs">↑ / ↓</kbd>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-white/10">
                <span className="text-slate-300">Perbesar / Perkecil Font</span>
                <kbd className="px-2.5 py-1 rounded bg-slate-800 border border-slate-600 font-mono text-xs">+ / -</kbd>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-white/10">
                <span className="text-slate-300">Reset ke Baris Pertama</span>
                <kbd className="px-2.5 py-1 rounded bg-slate-800 border border-slate-600 font-mono text-xs">R</kbd>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-white/10">
                <span className="text-slate-300">Layar Penuh (Fullscreen)</span>
                <kbd className="px-2.5 py-1 rounded bg-slate-800 border border-slate-600 font-mono text-xs">F</kbd>
              </div>
              <div className="flex justify-between items-center py-1.5 border-b border-white/10">
                <span className="text-slate-300">Mirror Horizontal (Kaca Prompter)</span>
                <kbd className="px-2.5 py-1 rounded bg-slate-800 border border-slate-600 font-mono text-xs">M</kbd>
              </div>
              <div className="flex justify-between items-center py-1.5">
                <span className="text-slate-300">Keluar Teleprompter</span>
                <kbd className="px-2.5 py-1 rounded bg-slate-800 border border-slate-600 font-mono text-xs">Esc</kbd>
              </div>
            </div>

            <button
              onClick={() => setShowShortcutHelp(false)}
              className="mt-6 w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 font-bold text-white text-sm"
            >
              Mengerti, Lanjutkan Latihan
            </button>
          </div>
        </div>
      )}

    </div>
  );
};
