export type DeliveryStyle = 'Ceria' | 'Tegas' | 'Menyentuh Hati';

export interface PildacilFormData {
  topic: string;
  studentName: string;
  gradeClass: string;
  durationMinutes: 3 | 5;
  deliveryStyle: DeliveryStyle;
  subTheme?: string;
  targetAudience?: string;
  includeSpecificPantun?: boolean;
}

export type SectionType = 
  | 'salam' 
  | 'hamdalah' 
  | 'pantun_pembuka' 
  | 'dalil' 
  | 'pesan_moral' 
  | 'pantun_penutup' 
  | 'salam_penutup';

export interface PildacilSection {
  id: string;
  type: SectionType;
  title: string;
  content: string;
  arabicText?: string;
  latinArabic?: string;
  translation?: string;
  stageDirections?: string;
  intonationGuide?: string;
  targetSeconds: number;
}

export interface PildacilScript {
  id: string;
  title: string;
  studentName: string;
  gradeClass: string;
  durationMinutes: number;
  deliveryStyle: DeliveryStyle;
  topic: string;
  sections: PildacilSection[];
  fullText: string;
  estimatedTotalSeconds: number;
  wordCount: number;
  moralKeytakeaway: string;
  vocalStageTips: string[];
  createdAt: string;
}

export interface TeleprompterSettings {
  scrollSpeed: number; // 1 to 10
  fontSize: number; // 24 to 60
  textWidth: 'compact' | 'normal' | 'wide';
  theme: 'dark' | 'yellow-black' | 'sepia' | 'light';
  flipHorizontal: boolean;
  flipVertical: boolean;
  showStageDirections: boolean;
  showFocusBar: boolean;
  showTimer: boolean;
  enableMetronome: boolean;
}

export interface SavedScriptItem {
  id: string;
  title: string;
  studentName: string;
  gradeClass: string;
  topic: string;
  durationMinutes: number;
  deliveryStyle: string;
  createdAt: string;
  script: PildacilScript;
}
