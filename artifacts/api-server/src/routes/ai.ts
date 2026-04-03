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

// Generate image from prompt
router.post("/generate-image", async (req, res) => {
  try {
    const { prompt } = req.body as { prompt?: string };
    if (!prompt?.trim()) {
      res.status(400).json({ error: "يجب تقديم وصف الصورة" });
      return;
    }

    const openai = getOpenAI();

    const result = await openai.images.generate({
      model: "dall-e-3",
      prompt,
      size: "1024x1024",
      n: 1,
      response_format: "b64_json",
    });

    const b64 = result.data?.[0]?.b64_json;
    const url = result.data?.[0]?.url;
    if (!b64 && !url) {
      res.status(500).json({ error: "لم يتم توليد الصورة" });
      return;
    }

    res.json({ b64_json: b64, url });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "خطأ غير معروف";
    res.status(500).json({ error: msg });
  }
});

// Generate smart caption for a video title/description
router.post("/generate-caption", async (req, res) => {
  try {
    const { topic, style = "احترافي", lang = "ar" } = req.body as {
      topic?: string;
      style?: string;
      lang?: string;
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

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      max_completion_tokens: 256,
      messages: [{
        role: "user",
        content: `اكتب تعليقاً إبداعياً قصيراً (جملتان بحد أقصى) لفيديو عن: "${topic}"
الأسلوب المطلوب: ${style}
اللغة: ${langLabel}
أجب بالتعليق فقط بدون أي شرح إضافي.`,
      }],
    });

    const caption = completion.choices[0]?.message?.content?.trim() || "";
    res.json({ caption });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "خطأ غير معروف";
    res.status(500).json({ error: msg });
  }
});

// Text-to-Speech using OpenAI TTS API
router.post("/tts", async (req, res) => {
  try {
    const { text, voice = "alloy" } = req.body as { text?: string; voice?: string };
    if (!text?.trim()) {
      res.status(400).json({ error: "يجب تقديم النص" });
      return;
    }

    const openai = getOpenAI();

    const validVoices = ["alloy", "echo", "fable", "onyx", "nova", "shimmer"];
    const selectedVoice = validVoices.includes(voice) ? voice : "alloy";

    const mp3 = await openai.audio.speech.create({
      model: "tts-1",
      voice: selectedVoice as "alloy" | "echo" | "fable" | "onyx" | "nova" | "shimmer",
      input: text,
      response_format: "mp3",
    });

    const buffer = Buffer.from(await mp3.arrayBuffer());
    res.setHeader("Content-Type", "audio/mpeg");
    res.setHeader("Content-Length", buffer.length);
    res.send(buffer);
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
