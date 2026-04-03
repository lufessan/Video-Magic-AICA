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
      model: "gpt-5-mini",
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
      model: "gpt-image-1",
      prompt,
      size: "1024x1024",
      n: 1,
    });

    const b64 = result.data?.[0]?.b64_json;
    if (!b64) {
      res.status(500).json({ error: "لم يتم توليد الصورة" });
      return;
    }

    res.json({ b64_json: b64 });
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
      model: "gpt-5-mini",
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

export default router;
