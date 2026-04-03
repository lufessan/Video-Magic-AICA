import { Router } from "express";
import OpenAI from "openai";

const router = Router();

function getOpenAI() {
  const baseURL = process.env.AI_INTEGRATIONS_OPENAI_BASE_URL;
  const apiKey = process.env.AI_INTEGRATIONS_OPENAI_API_KEY || "dummy";
  if (!baseURL) throw new Error("AI_INTEGRATIONS_OPENAI_BASE_URL not set");
  return new OpenAI({ baseURL, apiKey });
}

// Analyze a clip and suggest improvements / effects
router.post("/analyze-clip", async (req, res) => {
  try {
    const { clipName, clipType, duration, effects = [] } = req.body as {
      clipName?: string;
      clipType?: string;
      duration?: number;
      effects?: string[];
    };

    if (!clipName && !clipType) {
      res.status(400).json({ error: "يجب تقديم معلومات المقطع" });
      return;
    }

    const openai = getOpenAI();

    const prompt = `أنت محرر فيديو محترف. تحليل المقطع التالي وقدم اقتراحات قصيرة ومفيدة باللغة العربية:

اسم المقطع: ${clipName || "غير محدد"}
نوع المقطع: ${clipType || "غير محدد"}
المدة: ${duration ? `${duration.toFixed(1)} ثانية` : "غير محددة"}
التأثيرات الحالية: ${effects.length > 0 ? effects.join(', ') : "لا يوجد"}

قدم:
1. تقييم المقطع (جملة واحدة)
2. اقتراح 3 تأثيرات مناسبة
3. نصيحة سريعة للتحسين

أجب بشكل موجز ومنظم بالعربية فقط.`;

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      max_completion_tokens: 512,
      messages: [{ role: "user", content: prompt }],
    });

    const analysis = completion.choices[0]?.message?.content || "لم يتمكن الذكاء الاصطناعي من التحليل";
    res.json({ analysis });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "خطأ غير معروف";
    res.status(500).json({ error: msg });
  }
});

// Generate image from prompt using Pollinations AI (free, no key required)
router.post("/generate-image", async (req, res) => {
  try {
    const { prompt } = req.body as { prompt?: string };
    if (!prompt?.trim()) {
      res.status(400).json({ error: "يجب تقديم وصف الصورة" });
      return;
    }

    const seed = Math.floor(Math.random() * 999999);
    const encodedPrompt = encodeURIComponent(prompt + ', high quality, detailed, professional');
    const imageUrl = `https://image.pollinations.ai/prompt/${encodedPrompt}?width=1024&height=1024&nologo=true&seed=${seed}&enhance=true`;

    // Return the URL directly — Pollinations generates the image on demand
    res.json({ url: imageUrl });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "خطأ غير معروف";
    res.status(500).json({ error: msg });
  }
});

// Generate smart caption for a video title/description
router.post("/generate-caption", async (req, res) => {
  try {
    const { topic, style = "احترافي", lang = "ar", duration } = req.body as {
      topic?: string;
      style?: string;
      lang?: string;
      duration?: number;
    };

    if (!topic?.trim()) {
      res.status(400).json({ error: "يجب تقديم موضوع الفيديو" });
      return;
    }

    const openai = getOpenAI();

    const langMap: Record<string, string> = {
      ar: "العربية",
      en: "الإنجليزية",
      fr: "الفرنسية",
    };
    const langLabel = langMap[lang] || "العربية";

    const durationHint = duration
      ? `مدة الفيديو: ${duration} ثانية - اجعل التعليق مناسباً لهذه المدة.`
      : '';

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      max_completion_tokens: 300,
      messages: [{
        role: "user",
        content: `اكتب تعليقاً إبداعياً قصيراً (جملتان أو ثلاث بحد أقصى) لفيديو عن: "${topic}"
الأسلوب المطلوب: ${style}
اللغة: ${langLabel}
${durationHint}
أجب بالتعليق فقط بدون أي شرح إضافي. يمكن إضافة رمز تعبيري أو اثنين إذا ناسب.`,
      }],
    });

    const caption = completion.choices[0]?.message?.content?.trim() || "";
    res.json({ caption });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "خطأ غير معروف";
    res.status(500).json({ error: msg });
  }
});

// Text-to-Speech using ResponsiveVoice-compatible free Google TTS
router.post("/tts", async (req, res) => {
  try {
    const { text, voice = "ar" } = req.body as { text?: string; voice?: string };
    if (!text?.trim()) {
      res.status(400).json({ error: "يجب تقديم النص" });
      return;
    }

    // Return TTS config for frontend to use Web Speech API (browser native, no API key needed)
    const lang = voice.startsWith('ar') ? 'ar' : voice.startsWith('en') ? 'en' : voice.length <= 3 ? voice : 'ar';
    res.json({
      method: 'webSpeech',
      text: text.slice(0, 500),
      lang,
      rate: 0.9,
      pitch: 1.0,
      volume: 1.0,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "خطأ غير معروف";
    res.status(500).json({ error: msg });
  }
});

// Smart background removal suggestion
router.post("/suggest-background-color", async (req, res) => {
  try {
    const { clipName, clipType } = req.body as { clipName?: string; clipType?: string };
    const openai = getOpenAI();

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      max_completion_tokens: 128,
      messages: [{
        role: "user",
        content: `اقترح لون خلفية مناسب لإزالة الخلفية من مقطع ${clipType || 'فيديو'} باسم "${clipName || 'غير محدد'}". 
أجب فقط بكود HEX واحد مثل #00FF00 بدون أي شرح.`,
      }],
    });

    const color = completion.choices[0]?.message?.content?.trim() || "#00FF00";
    const hexMatch = color.match(/#[0-9A-Fa-f]{6}/);
    res.json({ color: hexMatch ? hexMatch[0] : "#00FF00" });
  } catch {
    res.json({ color: "#00FF00" });
  }
});

export default router;
