/* برنامج محمد للبرمجيات — مكتبة التوفير AI Pro
   سجل القدرات (Capability Registry)
   - المهارات (skills): مصدر تعليمات تخصصية تُضاف إلى البرومت. تعمل الآن بالكامل داخل المتصفح.
   - الأدوات (tools): قدرات تنفيذ لها صلاحيات محددة وحالة تشغيل صريحة.
       status = ready        يعمل داخل المتصفح الآن
       status = manual       يحتاج تثبيتاً/تنفيذاً يدوياً على جهازك
       status = needs-agent  يحتاج وكيلاً محلياً لديه صلاحية تشغيل الأوامر
       status = needs-backend يحتاج الخادم الخلفي (Cloudflare Worker) */
const REGISTRY = {
  skills: [
    { id: 'print-design', name: 'تصميم للطباعة', domains: ['graphics'],
      keywords: ['طباعة','بوستر','فلاير','غلاف','بروشور','لافتة','كرت','بطاقة'],
      instructions: 'Print design rules: 300 DPI minimum, CMYK colour space, 3mm bleed, keep key text 5mm inside the trim, convert fonts to outlines, export print-ready PDF plus a PNG preview.' },
    { id: 'brand-visual', name: 'هوية وشعارات', domains: ['graphics'],
      keywords: ['شعار','لوجو','هوية','اعلان','صورة','تصميم'],
      instructions: 'Visual identity rules: propose 3 directions, limited palette (max 4 colours), readable Arabic typography, provide vector and transparent-PNG variants, check contrast.' },
    { id: 'responsive-web', name: 'ويب متجاوب RTL', domains: ['webdev'],
      keywords: ['موقع','صفحه','ويب','html','css','متجر','هبوط'],
      instructions: 'Web rules: mobile-first, RTL Arabic layout, semantic HTML, WCAG AA contrast, no secrets or API keys in client code, lightweight assets, deployable on GitHub Pages as static files.' },
    { id: 'software-dev', name: 'تطوير برمجي آمن', domains: ['software','automation'],
      keywords: ['برنامج','تطبيق','كود','برمجه','سكربت','سكريبت','python','javascript','api'],
      instructions: 'Engineering rules: explain the design briefly, write small testable functions, validate all inputs, handle errors explicitly, never hard-code secrets, include run instructions and a minimal test.' },
    { id: 'data-report', name: 'تحليل بيانات وتقارير', domains: ['data'],
      keywords: ['بيانات','تحليل','excel','اكسل','احصاء','جدول','تقرير','استبيان','رسم بياني'],
      instructions: 'Data rules: state assumptions, clean data first, show the formulas or code used, flag missing values and outliers, present results as a table plus one clear chart, finish with 3 actionable conclusions.' },
    { id: 'arabic-writing', name: 'كتابة عربية احترافية', domains: ['writing'],
      keywords: ['مقال','محتوى','كتابه','تلخيص','ترجمه','سيره ذاتيه','خطاب','تقرير','بحث'],
      instructions: 'Writing rules: clear modern standard Arabic, short paragraphs, accurate terminology, no invented facts or sources (say when unsure), end with a concise summary.' },
    { id: 'video-storyboard', name: 'سيناريو وفيديو', domains: ['video','motion'],
      keywords: ['فيديو','مونتاج','سيناريو','موشن','انيميشن','مشهد','ريلز','يوتيوب'],
      instructions: 'Video rules: deliver a scene-by-scene storyboard with duration, visuals, voice-over text and on-screen text; specify aspect ratio and export settings; keep the hook in the first 3 seconds.' },
    { id: 'safe-automation', name: 'أتمتة آمنة', domains: ['automation'],
      keywords: ['اتمته','أتمتة','workflow','وكيل','agent','تلقائي','جدوله'],
      instructions: 'Automation rules: make every step idempotent, log each step, ask for confirmation before any destructive action, use least privilege, never embed credentials, provide a rollback note.' },
    { id: 'social-publish', name: 'نشر على التواصل', domains: ['social'],
      keywords: ['انشر','نشر','تويتر','لينكدان','انستقرام','تيك توك','منشور','حمله'],
      instructions: 'Social rules: adapt tone and length per platform, add a call to action and relevant hashtags, propose a posting schedule, and have the user approve the final text before anything is published.' }
  ],

  tools: [
    { id: 'prompt_builder', name: 'مولّد البرومت', kind: 'local', status: 'ready', permissions: [],
      domains: ['*'], keywords: [], description: 'يبني برومت منظماً من المهمة والمهارات المرشحة.' },
    { id: 'open_provider', name: 'فتح المنصة المقترحة', kind: 'local', status: 'ready', permissions: ['window.open'],
      domains: ['*'], keywords: [], description: 'يفتح موقع المنصة في تبويب جديد؛ لا يرسل المهمة تلقائياً.' },
    { id: 'github_search', name: 'بحث GitHub (قراءة فقط)', kind: 'browser', status: 'ready', permissions: ['network:api.github.com:read'],
      domains: ['software','webdev','automation','data'], keywords: ['مكتبه','مستودع','github','اداه','مفتوح المصدر'],
      description: 'بحث عام للقراءة فقط عبر واجهة GitHub العامة.' },
    { id: 'ego_browser', name: 'ego-browser (متصفح الوكيل)', kind: 'agent-cli', status: 'needs-agent',
      permissions: ['browser.navigate','browser.read','local.exec(ego-browser)'],
      domains: ['webdev','data','automation','social','writing'],
      keywords: ['تصفح','افتح الموقع','ادخل الموقع','استخرج من موقع','سحب بيانات','تعبئه نموذج','ego-browser'],
      description: 'يتيح لوكيل لديه صلاحية تشغيل الأوامر التحكم بمتصفح. يُجهَّز أمر الربط فقط ولا يُنفَّذ شيء من الصفحة.' },
    { id: 'ffmpeg', name: 'FFmpeg', kind: 'agent-cli', status: 'manual', permissions: ['local.exec(ffmpeg)'],
      domains: ['video'], keywords: ['تحويل فيديو','قص','دمج','ضغط','صوت'], description: 'معالجة الفيديو والصوت من سطر الأوامر.' },
    { id: 'rembg', name: 'Rembg (إزالة الخلفية)', kind: 'agent-cli', status: 'manual', permissions: ['local.exec(rembg)'],
      domains: ['graphics'], keywords: ['ازاله الخلفيه','خلفيه شفافه','قص الصوره'], description: 'عزل الخلفية محلياً دون رفع الصور.' },
    { id: 'shoutrrr', name: 'Shoutrrr (إشعارات ونشر)', kind: 'backend', status: 'needs-backend', permissions: ['network:outbound','secrets:service-urls'],
      domains: ['social'], keywords: ['انشر','نشر','اشعار','تيليجرام','ديسكورد'], description: 'يتطلب خادماً يحفظ روابط الخدمات سرياً.' },
    { id: 'task_log', name: 'سجل المهام السحابي (Supabase)', kind: 'backend', status: 'needs-backend', permissions: ['db:own-rows'],
      domains: ['*'], keywords: [], description: 'حفظ المهام والخطوات لكل مستخدم مع عزل بالصلاحيات.' }
  ],

  domainLabels: {
    graphics: 'جرافيك وتصميم وطباعة', software: 'برمجيات وتطوير تطبيقات', webdev: 'تطوير ويب',
    video: 'فيديو وصناعة محتوى', motion: 'موشن وأنيميشن', writing: 'كتابة ومحتوى', data: 'بيانات وتحليل',
    automation: 'أتمتة ووكلاء', social: 'نشر على التواصل', all: 'عام'
  },
  domainProvider: {
    graphics: 'ideogram', software: 'claude', webdev: 'claude', video: 'runway', motion: 'runway',
    writing: 'claude', data: 'deepseek', automation: 'claude', social: 'chatgpt', all: 'chatgpt'
  },
  statusLabels: {
    ready: 'يعمل الآن', manual: 'تثبيت يدوي', 'needs-agent': 'يحتاج وكيلاً محلياً', 'needs-backend': 'يحتاج Backend'
  }
};
