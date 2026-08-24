import express, { Request, Response } from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import { PildacilFormData, PildacilScript, PildacilSection } from "./src/types";

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY is not set in environment variables.");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "",
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

// Fallback script generator if Gemini API key is not configured or in case of transient API error
function generateLocalFallbackScript(data: PildacilFormData): PildacilScript {
  const is5Min = data.durationMinutes === 5;
  const isTegas = data.deliveryStyle === 'Tegas';
  const name = data.studentName || "Dai Cilik";
  const studentClass = data.gradeClass || "Kelas 4 SDIT";
  const topic = data.topic || "Berbakti Kepada Kedua Orang Tua";

  const sections: PildacilSection[] = [
    {
      id: "sec-1",
      type: "salam",
      title: "1. Salam Pembuka Lengkap & Sapaan Hangat",
      arabicText: "السَّلاَمُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ",
      latinArabic: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
      content: `[Tersenyum manis, berdiri tegap, tatap ramah dewan juri dan seluruh hadirin]

Assalamu'alaikum Warahmatullahi Wabarakatuh!

[Jeda sejenak, tunggu hadirin menjawab salam]

Alhamdulillah, senang sekali rasanya ${name}, siswa ${studentClass}, bisa berdiri di hadapan Bapak/Ibu Dewan Juri yang arif dan bijaksana, Ustadz-Ustadzah yang kami muliakan, serta sahabat-sahabat Dai Cilik yang sholeh dan sholehah!`,
      stageDirections: "Tersenyum lebar, tatap dewan juri, lambaikan tangan dengan sopan.",
      intonationGuide: isTegas ? "Lantang, jelas, dan berwibawa" : "Ceria, ramah, dan penuh senyum",
      targetSeconds: is5Min ? 40 : 25
    },
    {
      id: "sec-2",
      type: "hamdalah",
      title: "2. Hamdalah, Syukur, & Sholawat",
      arabicText: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ ، وَالصَّلاَةُ وَالسَّلاَمُ عَلَى أَشْرَفِ الأَنْبِيَاءِ وَالْمُرْسَلِينَ ، سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِينَ ، أَمَّا بَعْدُ",
      latinArabic: "Alhamdulillahi rabbil 'alamin, wash-shalatu was-salamu 'ala asyrafil anbiya'i wal mursalin, sayyidina Muhammadin wa 'ala alihi wa shahbihi ajma'in, amma ba'du.",
      content: `[Tangan kanan di dada kiri dengan penuh ketakziman]

Segala puji dan syukur marilah senantiasa kita panjatkan ke hadirat Allah Subhanahu Wa Ta'ala, Sang Maha Pengasih yang kasih-Nya tak pernah pilih kasih, Sang Maha Penyayang yang sayang-Nya tak pernah hilang!

Tak lupa sholawat berbingkaikan salam semoga tercurah limpahkan kepada uswah hasanah kita, junjungan Nabi Agung Muhammad Shalallahu 'Alaihi Wassalam.`,
      stageDirections: "Tangan di dada, intonasi penuh syukur dan penghayatan.",
      intonationGuide: "Khusyuk, hangat, dan berirama",
      targetSeconds: is5Min ? 45 : 30
    },
    {
      id: "sec-3",
      type: "pantun_pembuka",
      title: "3. Pantun Pembuka Ceria & Pengantar Tema",
      content: `[Gerakan tangan berirama, ajak penonton menjawab 'Cakep!']

Beli kurma manis di pasar Kramat, (Cakep!)
Dimakan bareng bersama sahabat. (Cakep!)
Kalau kita ingin hidup selamat,
Ayo dengarkan pidato ${name} dengan semangat!

Hadirin yang dirahmati Allah, pada kesempatan yang penuh berkah ini, izinkan saya menyampaikan pidato singkat bertajuk: "${topic}".`,
      stageDirections: "Beri jeda agar penonton menyahut 'Cakep!', senyum interaktif.",
      intonationGuide: "Jenaka, ceria, dan bersemangat",
      targetSeconds: is5Min ? 40 : 25
    },
    {
      id: "sec-4",
      type: "dalil",
      title: "4. Dalil Ayat Al-Qur'an / Hadits Pendek & Terjemahan",
      arabicText: "وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوٓا۟ إِلَّآ إِيَّاهُ وَبِٱلْوَٰلِدَيْنِ إِحْسَٰنًا",
      latinArabic: "Wa qadhaa Rabbuka allaa ta'buduu illaa iyyaahu wa bil-waalidaini ihsaanaa.",
      translation: "Dan Tuhanmu telah memerintahkan supaya kamu jangan menyembah selain Dia dan hendaklah kamu berbuat baik pada ibu bapakmu dengan sebaik-baiknya. (QS. Al-Isra: 23)",
      content: `[Suara ditekan lebih berbobot, lantang dan tartil]

Sahabat-sahabatku yang sholeh dan sholehah, Allah Subhanahu Wa Ta'ala berfirman dalam kitab suci Al-Qur'an:

"Wa qadhaa Rabbuka allaa ta'buduu illaa iyyaahu wa bil-waalidaini ihsaanaa."

Yang artinya: "Dan Tuhanmu telah memerintahkan agar kamu jangan menyembah selain Dia, dan hendaklah berbuat baik kepada ibu bapakmu." (QS. Al-Isra: 23).

Ayat ini menegaskan bahwa perintah berbuat baik adalah kunci utama jalan menuju ridho Allah dan surga-Nya!`,
      stageDirections: "Membaca ayat dengan tartil, pandangan fokus ke seluruh hadirin.",
      intonationGuide: "Tartil, fasih, dan menyentuh kalbu",
      targetSeconds: is5Min ? 50 : 35
    },
    {
      id: "sec-5",
      type: "pesan_moral",
      title: "5. Pesan Moral Sederhana & Teladan Sehari-hari",
      content: `[Gunakan ekspresi wajah bercerita dan gerakan tangan deskriptif]

Teman-temanku, bagaimana cara kita menerapkan ${topic} di sekolah dan di rumah?
Sangat mudah dan bisa kita mulai dari hal-hal kecil!

Pertama, dengarkan nasihat guru dan orang tua tanpa mengeluh atau membantah "Ah!".
Kedua, rajin sholat, giat belajar, dan selalu jujur dalam perkataan maupun perbuatan.
Ketiga, selalu doakan kedua orang tua dan bapak ibu guru di setiap sujud sholat kita.

Ingat teman-teman, ridho Allah terletak pada ridho kedua orang tua, dan murka Allah ada pada murka kedua orang tua!`,
      stageDirections: "Hitung dengan jari 1, 2, 3 agar juri melihat sistematika penyampaian.",
      intonationGuide: isTegas ? "Tegas, persuasif, mengajak dengan energi tinggi" : "Ceria, artikulatif, mudah dipahami anak",
      targetSeconds: is5Min ? 85 : 55
    },
    {
      id: "sec-6",
      type: "pantun_penutup",
      title: "6. Pantun Penutup & Permohonan Maaf",
      content: `[Tersenyum hangat, tangan terbuka]

Sebelum ${name} undur diri dari panggung yang mulia ini, ada satu pantun lagi nih teman-teman:

Pohon beringin rindang daunnya, (Cakep!)
Burung pipit terbang ke angkasa. (Cakep!)
Mari amalkan ilmu sebaik-baiknya,
Semoga kita masuk surga bersama-sama!

Burung irian burung cendrawasih, cukup sekian dan terima kasih. Jika ada jarum yang patah jangan disimpan di dalam peti, jika ada kata ${name} yang salah jangan disimpan di dalam hati.`,
      stageDirections: "Pantun berirama, tundukkan kepala sejenak tanda rendah hati.",
      intonationGuide: "Ceria, berirama, dan berkesan",
      targetSeconds: is5Min ? 40 : 25
    },
    {
      id: "sec-7",
      type: "salam_penutup",
      title: "7. Salam Penutup Lengkap",
      arabicText: "وَبِاللهِ التَّوْفِيقُ وَالهِدَايَةُ ، وَالسَّلاَمُ عَلَيْكُمْ وَرَحْمَةُ اللهِ وَبَرَكَاتُهُ",
      latinArabic: "Wabillahi taufiq wal hidayah, Wassalamu'alaikum Warahmatullahi Wabarakatuh",
      content: `[Satukan kedua telapak tangan di depan dada, tersenyum tulus]

Wabillahi taufiq wal hidayah, war-ridho wal 'inayah,
Wassalamu'alaikum Warahmatullahi Wabarakatuh!

[Membungkuk hormat kepada dewan juri dan hadirin]`,
      stageDirections: "Satukan kedua telapak tangan di dada, senyum tulus, tunduk hormat.",
      intonationGuide: "Lantang, mantap, dan berkumandang indah",
      targetSeconds: is5Min ? 20 : 15
    }
  ];

  const fullText = sections.map(s => `=== ${s.title} ===\n\n${s.arabicText ? `[ARAB] ${s.arabicText}\n` : ''}${s.content}\n`).join("\n");
  const wordCount = fullText.split(/\s+/).filter(Boolean).length;
  const estimatedTotalSeconds = sections.reduce((acc, s) => acc + s.targetSeconds, 0);

  return {
    id: `script-${Date.now()}`,
    title: `Naskah Pildacil: ${topic}`,
    studentName: name,
    gradeClass: studentClass,
    durationMinutes: data.durationMinutes,
    deliveryStyle: data.deliveryStyle,
    topic: topic,
    sections,
    fullText,
    estimatedTotalSeconds,
    wordCount,
    moralKeytakeaway: `Menjadi anak sholeh/sholehah yang senantiasa mengamalkan nilai ${topic} dengan ceria, jujur, dan berakhlak mulia.`,
    vocalStageTips: [
      "Awali salam dengan senyuman lebar dan suara bulat (vokal A-I-U-E-O jelas).",
      "Beri jeda 1-2 detik saat penonton atau dewan juri menyahut 'Cakep!' pada pantun.",
      "Gunakan variasi intonasi: lembut saat membaca dalil/terjemahan, berapi-api saat mengajak kebaikan.",
      "Pertahankan kontak mata: 40% ke Dewan Juri, 60% merata ke seluruh hadirin teman-teman.",
      "Gunakan gerakan tangan terbuka setinggi dada, hindari memasukkan tangan ke saku."
    ],
    createdAt: new Date().toISOString()
  };
}

// API Health Check
app.get("/api/health", (req: Request, res: Response) => {
  res.json({ status: "ok", app: "PildacilStudio", time: new Date().toISOString() });
});

// API Endpoint to generate Pildacil Speech Script using Gemini API
app.post("/api/generate-pildacil", async (req: Request, res: Response) => {
  try {
    const formData: PildacilFormData = req.body;
    
    if (!formData || !formData.topic) {
      res.status(400).json({ error: "Topik pidato wajib diisi." });
      return;
    }

    const {
      topic,
      studentName = "Dai Cilik",
      gradeClass = "Kelas 4 SDIT",
      durationMinutes = 3,
      deliveryStyle = "Ceria",
      subTheme = "",
      targetAudience = "Lomba Pildacil SDIT & Pengajian Sekolah"
    } = formData;

    const apiKey = process.env.GEMINI_API_KEY;
    
    // If no API key is set, safely return generated rich template
    if (!apiKey) {
      console.log("No GEMINI_API_KEY found. Using crafted Pildacil generator engine.");
      const fallback = generateLocalFallbackScript(formData);
      res.json(fallback);
      return;
    }

    const ai = getGeminiClient();
    const targetWordRange = durationMinutes === 5 ? "600-750 kata (tempo santai anak)" : "350-450 kata (durasi 3 menit)";

    const systemInstruction = `Kamu adalah Pakar & Pelatih Lomba Pidato Dai Cilik (Pildacil) Nasional tingkat SDIT (Sekolah Dasar Islam Terpadu).
Tugasmu adalah membuat naskah pidato Dai Cilik SDIT berdurasi tepat ${durationMinutes} menit (${targetWordRange}).

STRUKTUR WAJIB PIDATO:
1. Salam Lengkap & Sapaan Hangat (Dewan Juri, Ustadz/Ustadzah, Sahabat Teman Sebaya).
2. Hamdalah, Puji Syukur, & Sholawat Nabi (bahasa santun, penuh takzim).
3. Pantun Pembuka Ceria (pantun jenaka khas anak SDIT berirama a-b-a-b yang memancing hadirin berkata 'Cakep!').
4. 1 Ayat Al-Qur'an atau Hadits Pendek yang Shahih/Masyhur beserta teks Arab berharakat, transliterasi Latin, dan terjemahannya yang pas dengan topik.
5. Pesan Moral Sederhana & Contoh Nyata (pemberian contoh nyata kehidupan anak SD di sekolah/rumah, poin 1-2-3 mudah dipahami).
6. Pantun Penutup & Permohonan Maaf Rendah Hati.
7. Salam Penutup Lengkap.

KARAKTERISTIK GAYA (${deliveryStyle}):
- Jika 'Ceria': Penuh ekspresi gembira, interaktif menyapa audiens, pantun menggemaskan, lincah, analogi kartun/mainan anak yang positif.
- Jika 'Tegas': Berwibawa, nada suara membakar semangat kebaikan, lantang, ajakan amar ma'ruf bernada heroik anak sholeh.
- Jika 'Menyentuh Hati': Penuh penghayatan, lembut, menyentuh rasa kasih sayang kepada orang tua/guru/Rasulullah.

Setiap bagian HARUS dilengkapi:
- Petunjuk panggung/gerakan tubuh [Stage Directions] (misal: [Tersenyum lebar], [Tangan kanan di dada], [Hitung dengan jari 1-2-3], [Beri jeda penonton]).
- Petunjuk intonasi vokal [Intonation Guide].
- Estimasi detik berbicara.`;

    const userPrompt = `Buatkan naskah Pildacil lengkap untuk:
- Nama Siswa: ${studentName}
- Kelas: ${gradeClass}
- Topik: ${topic}
- Durasi: ${durationMinutes} Menit
- Gaya Pembawaan: ${deliveryStyle}
${subTheme ? `- Sub-tema/Fokus Khusus: ${subTheme}` : ''}
${targetAudience ? `- Acara/Audiens: ${targetAudience}` : ''}

Pastikan bahasa sangat pas untuk anak SDIT, mudah dihafal, menghibur, berbobot ilmu agama Islam, dan siap dilombakan!`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING, description: "Judul pidato pildacil yang menarik dan islami" },
            moralKeytakeaway: { type: Type.STRING, description: "Inti pesan moral utama 1-2 kalimat" },
            vocalStageTips: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "5 tips panggung dan vokal khusus untuk siswa ini"
            },
            sections: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  type: { 
                    type: Type.STRING, 
                    description: "salam | hamdalah | pantun_pembuka | dalil | pesan_moral | pantun_penutup | salam_penutup" 
                  },
                  title: { type: Type.STRING, description: "Judul babak/bagian pidato" },
                  arabicText: { type: Type.STRING, description: "Teks Arab berharakat jika ada" },
                  latinArabic: { type: Type.STRING, description: "Transliterasi latin bacaan arab" },
                  translation: { type: Type.STRING, description: "Terjemahan Indonesia dalil/ayat" },
                  content: { type: Type.STRING, description: "Naskah pidato lengkap dengan tanda petunjuk panggung [bracket]" },
                  stageDirections: { type: Type.STRING, description: "Panduan gerakan tubuh, senyum, dan ekspresi" },
                  intonationGuide: { type: Type.STRING, description: "Panduan tempo dan tinggi rendah suara" },
                  targetSeconds: { type: Type.INTEGER, description: "Perkiraan durasi bagian ini dalam detik" }
                },
                required: ["id", "type", "title", "content", "targetSeconds"]
              }
            }
          },
          required: ["title", "moralKeytakeaway", "vocalStageTips", "sections"]
        }
      }
    });

    const rawJsonText = response.text || "";
    const parsed = JSON.parse(rawJsonText);

    // Assemble full script
    const sections: PildacilSection[] = parsed.sections || [];
    const fullText = sections.map(s => {
      let txt = `=== ${s.title} ===\n`;
      if (s.arabicText) txt += `[ARAB] ${s.arabicText}\n`;
      if (s.translation) txt += `[ARTI] ${s.translation}\n`;
      txt += `${s.content}\n`;
      return txt;
    }).join("\n");

    const totalSeconds = sections.reduce((sum, s) => sum + (s.targetSeconds || 30), 0);
    const wordCount = fullText.split(/\s+/).filter(Boolean).length;

    const result: PildacilScript = {
      id: `script-${Date.now()}`,
      title: parsed.title || `Naskah Pildacil: ${topic}`,
      studentName,
      gradeClass,
      durationMinutes: formData.durationMinutes,
      deliveryStyle: formData.deliveryStyle,
      topic,
      sections,
      fullText,
      estimatedTotalSeconds: totalSeconds,
      wordCount,
      moralKeytakeaway: parsed.moralKeytakeaway || "Berakhlak mulia dan membanggakan orang tua serta agama.",
      vocalStageTips: parsed.vocalStageTips || [
        "Jaga senyum tulus dari awal hingga akhir pidato.",
        "Artikulasikan huruf hijaiyah dan bahasa Indonesia dengan jelas.",
        "Pandangan mata dibagi rata ke Dewan Juri dan audiens."
      ],
      createdAt: new Date().toISOString()
    };

    res.json(result);
  } catch (error: any) {
    console.error("Error generating pildacil speech:", error);
    // Graceful fallback to rich template if Gemini parsing or network fails
    const fallback = generateLocalFallbackScript(req.body || {});
    res.json(fallback);
  }
});

// API Endpoint to refine or customize pantun / dalil / stage tips
app.post("/api/tweak-speech", async (req: Request, res: Response) => {
  try {
    const { action, currentContent, topic, studentName } = req.body;
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      res.json({
        success: true,
        tweakedContent: `[Variasi Baru]\nPergi ke kebun memetik delima, (Cakep!)\nBuahnya manis disantap bersama. (Cakep!)\nMari amalkan pesan ${topic} utama,\nAgar berkah hidup kita selamanya!`
      });
      return;
    }

    const ai = getGeminiClient();
    const prompt = `Sebagai pelatih Dai Cilik SDIT, lakukan aksi "${action}" untuk naskah pidato anak bernama "${studentName}" dengan topik "${topic}".
Teks sebelumnya:
${currentContent}

Berikan versi revisi yang lebih segar, memukau, berima indah, dan mudah diucapkan anak SDIT. Sertakan stage direction [bracket].`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        temperature: 0.8
      }
    });

    res.json({
      success: true,
      tweakedContent: response.text || currentContent
    });
  } catch (err: any) {
    res.status(500).json({ error: "Gagal memproses perubahan naskah." });
  }
});

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`PildacilStudio Server running on http://localhost:${PORT}`);
  });
}

startServer();
