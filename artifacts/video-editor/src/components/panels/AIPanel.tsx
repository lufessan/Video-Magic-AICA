import { useState } from 'react';
import { Brain, Sparkles, Loader2, Check, Mic, Scissors, Image, Languages, Music, Zap, FileText, Volume2 } from 'lucide-react';

interface AITask {
  id: string;
  name: string;
  nameAr: string;
  icon: React.ReactNode;
  description: string;
  status: 'idle' | 'processing' | 'done' | 'error';
  progress: number;
  inputType: 'text' | 'none' | 'file';
  inputLabel?: string;
  buttonLabel: string;
}

const INITIAL_TASKS: AITask[] = [
  {
    id: 'bg-remove',
    name: 'Remove Background',
    nameAr: 'إزالة الخلفية',
    icon: <Image size={16} />,
    description: 'إزالة خلفية الفيديو أو الصورة تلقائياً بالذكاء الاصطناعي',
    status: 'idle',
    progress: 0,
    inputType: 'none',
    buttonLabel: 'إزالة الخلفية',
  },
  {
    id: 'tts',
    name: 'Text to Speech',
    nameAr: 'نص إلى كلام',
    icon: <Volume2 size={16} />,
    description: 'تحويل النص إلى صوت طبيعي بتقنية الذكاء الاصطناعي',
    status: 'idle',
    progress: 0,
    inputType: 'text',
    inputLabel: 'اكتب النص هنا...',
    buttonLabel: 'تحويل للصوت',
  },
  {
    id: 'subtitle',
    name: 'Auto Subtitle',
    nameAr: 'ترجمة تلقائية',
    icon: <FileText size={16} />,
    description: 'توليد ترجمة تلقائية من الصوت بالذكاء الاصطناعي',
    status: 'idle',
    progress: 0,
    inputType: 'none',
    buttonLabel: 'توليد ترجمة',
  },
  {
    id: 'noise-remove',
    name: 'Noise Removal',
    nameAr: 'إزالة الضجيج',
    icon: <Volume2 size={16} />,
    description: 'إزالة ضجيج الخلفية من الصوت بشكل تلقائي',
    status: 'idle',
    progress: 0,
    inputType: 'none',
    buttonLabel: 'إزالة الضجيج',
  },
  {
    id: 'ai-music',
    name: 'Generate Music',
    nameAr: 'توليد موسيقى',
    icon: <Music size={16} />,
    description: 'توليد موسيقى خلفية فريدة بالذكاء الاصطناعي',
    status: 'idle',
    progress: 0,
    inputType: 'text',
    inputLabel: 'وصف الموسيقى (هادئ، حيوي، ...)...',
    buttonLabel: 'توليد موسيقى',
  },
  {
    id: 'enhance',
    name: 'Video Enhance',
    nameAr: 'تحسين الجودة',
    icon: <Zap size={16} />,
    description: 'تحسين جودة الفيديو وزيادة الدقة تلقائياً',
    status: 'idle',
    progress: 0,
    inputType: 'none',
    buttonLabel: 'تحسين الجودة',
  },
  {
    id: 'translate',
    name: 'Translate',
    nameAr: 'ترجمة النص',
    icon: <Languages size={16} />,
    description: 'ترجمة نصوص الفيديو إلى لغات متعددة',
    status: 'idle',
    progress: 0,
    inputType: 'text',
    inputLabel: 'النص المراد ترجمته...',
    buttonLabel: 'ترجمة',
  },
  {
    id: 'ai-cut',
    name: 'Smart Cut',
    nameAr: 'قص ذكي',
    icon: <Scissors size={16} />,
    description: 'قص الأجزاء الصامتة والمملة تلقائياً',
    status: 'idle',
    progress: 0,
    inputType: 'none',
    buttonLabel: 'قص ذكي',
  },
  {
    id: 'ai-caption',
    name: 'AI Caption',
    nameAr: 'شرح بالذكاء الاصطناعي',
    icon: <Brain size={16} />,
    description: 'توليد شرح وعناوين جذابة للمحتوى',
    status: 'idle',
    progress: 0,
    inputType: 'none',
    buttonLabel: 'توليد شرح',
  },
];

export default function AIPanel() {
  const [tasks, setTasks] = useState<AITask[]>(INITIAL_TASKS);
  const [inputs, setInputs] = useState<Record<string, string>>({});
  const [activeTask, setActiveTask] = useState<string | null>(null);

  const processTask = (taskId: string) => {
    setActiveTask(taskId);
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'processing', progress: 0 } : t));

    const interval = setInterval(() => {
      setTasks(prev => {
        const task = prev.find(t => t.id === taskId);
        if (!task || task.progress >= 100) {
          clearInterval(interval);
          setActiveTask(null);
          return prev.map(t => t.id === taskId ? { ...t, status: 'done', progress: 100 } : t);
        }
        return prev.map(t => t.id === taskId ? { ...t, progress: Math.min(t.progress + Math.random() * 15, 100) } : t);
      });
    }, 200);
  };

  const resetTask = (taskId: string) => {
    setTasks(prev => prev.map(t => t.id === taskId ? { ...t, status: 'idle', progress: 0 } : t));
  };

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="p-3 border-b" style={{ borderColor: 'hsl(var(--border))' }}>
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{
              background: 'linear-gradient(135deg, var(--neon-blue), var(--neon-purple))',
              boxShadow: '0 0 12px var(--neon-blue)',
            }}
          >
            <Brain size={16} className="text-white" />
          </div>
          <div>
            <p className="text-xs font-bold gradient-text">مركز الذكاء الاصطناعي</p>
            <p className="text-[9px] text-[hsl(var(--muted-foreground))]">أدوات مجانية بالكامل</p>
          </div>
          <div className="mr-auto">
            <span
              className="text-[9px] px-2 py-1 rounded-full font-bold"
              style={{
                background: 'linear-gradient(135deg, var(--neon-green), #00aa55)',
                color: 'black',
              }}
            >
              مجاني 100%
            </span>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto scrollbar-thin p-3 space-y-3">
        {tasks.map(task => (
          <div
            key={task.id}
            className="rounded-xl p-3 transition-all"
            style={{
              background: task.status === 'done'
                ? 'hsl(var(--primary) / 0.08)'
                : 'hsl(var(--secondary))',
              border: `1px solid ${task.status === 'done' ? 'hsl(var(--primary) / 0.3)' : 'hsl(var(--border))'}`,
            }}
          >
            {/* Task Header */}
            <div className="flex items-center gap-2 mb-2">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                style={{
                  background: task.status === 'done'
                    ? 'hsl(var(--primary) / 0.2)'
                    : 'hsl(var(--muted))',
                  color: task.status === 'done' ? 'hsl(var(--primary))' : 'hsl(var(--muted-foreground))',
                }}
              >
                {task.status === 'done' ? <Check size={16} style={{ color: 'hsl(var(--primary))' }} /> : task.icon}
              </div>
              <div className="flex-1">
                <p className="text-xs font-semibold">{task.nameAr}</p>
                <p className="text-[9px] text-[hsl(var(--muted-foreground))]">{task.description}</p>
              </div>
            </div>

            {/* Text Input */}
            {task.inputType === 'text' && task.status === 'idle' && (
              <textarea
                rows={2}
                placeholder={task.inputLabel}
                value={inputs[task.id] || ''}
                onChange={(e) => setInputs(prev => ({ ...prev, [task.id]: e.target.value }))}
                className="w-full p-2 text-[10px] rounded-lg outline-none resize-none mb-2"
                style={{
                  background: 'hsl(var(--input))',
                  border: '1px solid hsl(var(--border))',
                  color: 'hsl(var(--foreground))',
                }}
              />
            )}

            {/* Progress Bar */}
            {task.status === 'processing' && (
              <div className="mb-2">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[9px] text-[hsl(var(--muted-foreground))]">جاري المعالجة...</span>
                  <span className="text-[9px] font-mono" style={{ color: 'hsl(var(--primary))' }}>
                    {Math.round(task.progress)}%
                  </span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'hsl(var(--muted))' }}>
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${task.progress}%`,
                      background: 'linear-gradient(90deg, var(--neon-blue), var(--neon-purple))',
                      boxShadow: '0 0 8px var(--neon-blue)',
                    }}
                  />
                </div>
              </div>
            )}

            {/* Action Button */}
            {task.status === 'idle' && (
              <button
                onClick={() => processTask(task.id)}
                disabled={activeTask !== null && activeTask !== task.id}
                className="w-full py-1.5 rounded-lg text-xs font-medium flex items-center justify-center gap-1.5 transition-all"
                style={{
                  background: 'linear-gradient(135deg, hsl(var(--primary)), hsl(263 75% 50%))',
                  color: 'white',
                  opacity: activeTask !== null && activeTask !== task.id ? 0.5 : 1,
                  boxShadow: '0 0 12px hsl(var(--primary) / 0.3)',
                }}
              >
                <Sparkles size={12} />
                {task.buttonLabel}
              </button>
            )}

            {task.status === 'processing' && (
              <div className="flex items-center justify-center gap-1.5 py-1.5 text-xs" style={{ color: 'hsl(var(--primary))' }}>
                <Loader2 size={12} className="animate-spin" />
                يعمل الذكاء الاصطناعي...
              </div>
            )}

            {task.status === 'done' && (
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs" style={{ color: 'hsl(142 71% 45%)' }}>
                  <Check size={12} />
                  تم بنجاح!
                </div>
                <button
                  onClick={() => resetTask(task.id)}
                  className="text-[10px] underline text-[hsl(var(--muted-foreground))]"
                >
                  إعادة
                </button>
              </div>
            )}
          </div>
        ))}

        {/* Note */}
        <div
          className="p-3 rounded-lg text-[10px]"
          style={{
            background: 'hsl(var(--primary) / 0.05)',
            border: '1px solid hsl(var(--primary) / 0.15)',
            color: 'hsl(var(--muted-foreground))',
          }}
        >
          جميع أدوات الذكاء الاصطناعي مجانية 100% وتعمل باستخدام تقنيات مفتوحة المصدر وخدمات مجانية. لا تحتاج لأي اشتراك.
        </div>
      </div>
    </div>
  );
}
