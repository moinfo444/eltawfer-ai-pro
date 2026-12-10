/* ===== بيانات المنصات ===== */
const PROVIDERS = {
  gemini:     { title: "Google Gemini (جمناي)", url: "https://gemini.google.com/app", cliHint: "gemini" },
  claude:     { title: "Anthropic Claude (كلود)", url: "https://claude.ai/new", cliHint: "claude" },
  chatgpt:    { title: "ChatGPT / OpenAI", url: "https://chatgpt.com/", cliHint: "codex" },
  deepseek:   { title: "DeepSeek (ديب سيك)", url: "https://chat.deepseek.com/", cliHint: "deepseek" },
  qwen:       { title: "Alibaba Qwen (كوين)", url: "https://chat.qwen.ai/", cliHint: "qwen" },
  perplexity: { title: "Perplexity AI", url: "https://www.perplexity.ai/", cliHint: "perplexity" },
  grok:       { title: "Grok (xAI)", url: "https://grok.com/", cliHint: "grok" },
  mistral:    { title: "Mistral AI (Le Chat)", url: "https://chat.mistral.ai/", cliHint: "mistral" },
  copilot:    { title: "Microsoft Copilot", url: "https://copilot.microsoft.com/", cliHint: "copilot" },
  metaai:     { title: "Meta AI (Llama)", url: "https://www.meta.ai/", cliHint: "llama" },
  kimi:       { title: "Kimi (Moonshot)", url: "https://kimi.moonshot.cn/", cliHint: "kimi" },
  glm:        { title: "Zhipu GLM (ChatGLM)", url: "https://chatglm.cn/", cliHint: "glm" },
  together:   { title: "Together AI", url: "https://api.together.xyz/playground", cliHint: "together" },
  openrouter: { title: "OpenRouter", url: "https://openrouter.ai/chat", cliHint: "openrouter" },
  amazon:     { title: "Amazon Bedrock", url: "https://aws.amazon.com/bedrock/", cliHint: "bedrock" },
  opencode:   { title: "OpenCode (أوبن كود)", url: "https://opencode.ai", cliHint: "opencode" }
};

const DOMAIN_LABELS = {
  all: "جميع المجالات",
  graphics: "جرافيك وتصميم وطباعة",
  software: "برمجيات وتطوير تطبيقات",
  webdev: "عمل صفحات إنترنت وتطوير ويب",
  video: "إنتاج فيديو وصناعة محتوى",
  motion: "موشن جرافيك وأنيميشن",
  writing: "كتابة ومحتوى",
  data: "بيانات وتحليل",
  automation: "أتمتة ووكلاء"
};

const DOMAIN_EN_LABELS = {
  all: "All Domains",
  graphics: "Graphic Design & Commercial Print",
  software: "Software & App Development",
  webdev: "Web Pages & Frontend Development",
  video: "Video Production & Content Creation",
  motion: "Motion Graphics & Animation",
  writing: "Writing & Editorial Content",
  data: "Data & Analytics",
  automation: "Automation & AI Agents"
};

const DOMAIN_QUERIES = {
  all: "claude code skill OR gemini cli skill OR opencode plugin mcp",
  graphics: "graphic design svg print skill claude gemini",
  software: "claude code skill gemini cli opencode software tool",
  webdev: "frontend web builder react html skill claude gemini",
  video: "remotion ffmpeg video skill claude gemini",
  motion: "manim motion graphics animation skill claude",
  writing: "writing assistant skill claude gemini",
  data: "data analysis python skill claude gemini",
  automation: "automation agent mcp skill opencode"
};

const ARABIC_TO_ENGLISH_PHRASES = [
  [/صمّم\s*بوستر\s*عرض\s*طباعة\s*50[×x*]70\s*سم\s*بدقة\s*300\s*DPI/gi, "Design a commercial 50x70 cm print poster at 300 DPI"],
  [/بوستر\s*طباعة\s*300\s*DPI/gi, "300 DPI commercial print poster"],
  [/صفحة\s*ويب\s*متجاوبة/gi, "responsive web page"],
  [/سكربت\s*بايثون/gi, "Python script"],
  [/أتمتة/gi, "automation"],
  [/موشن\s*جرافيك/gi, "motion graphics"],
  [/فيديو/gi, "video"],
  [/تصميم/gi, "design"],
  [/طباعة/gi, "print"],
  [/برمجة/gi, "programming"],
  [/موقع|صفحة/gi, "web page"],
  [/تحليل\s*بيانات/gi, "data analysis"],
  [/مهارات|إضافات/gi, "skills and plugins"]
];

const EMBEDDED_DEFAULT_PLUGINS = [{"name": "Model Context Protocol (MCP) Servers", "repo": "https://github.com/modelcontextprotocol/servers", "category": "software", "domain_label": "برمجيات وتطوير تطبيقات", "status": "مجاني ومفتوح المصدر ومختبر رسمياً", "safety_note": "مستودع رسمي من منظومة MCP مع مراجعة مجتمعية واسعة.", "install_cmd": "npx -y @modelcontextprotocol/server-filesystem .", "run_instruction": "Connect MCP servers in Claude Code / Gemini CLI / OpenCode settings and invoke the required MCP tool directly.", "favorite": true}, {"name": "Gemini CLI", "repo": "https://github.com/google-gemini/gemini-cli", "category": "software", "domain_label": "برمجيات وتطوير تطبيقات", "status": "مجاني ومفتوح المصدر ومختبر رسمياً", "safety_note": "عميل سطر أوامر مفتوح المصدر من Google.", "install_cmd": "npm install -g @google/gemini-cli", "run_instruction": "Install skill into ~/.gemini/skills/<skill-name>/SKILL.md and run `gemini` in the project directory.", "favorite": true}, {"name": "Claude Code", "repo": "https://github.com/anthropics/claude-code", "category": "software", "domain_label": "برمجيات وتطوير تطبيقات", "status": "مفتوح المصدر ومختبر رسمياً", "safety_note": "أداة برمجة وكيلة من Anthropic.", "install_cmd": "npm install -g @anthropic-ai/claude-code", "run_instruction": "Install skill into ~/.claude/skills/<skill-name>/SKILL.md and trigger `/skill-name` or natural prompt inside `claude`.", "favorite": true}, {"name": "Anthropic Official Skills", "repo": "https://github.com/anthropics/skills", "category": "graphics", "domain_label": "جرافيك وتصميم وطباعة", "status": "مجاني ومفتوح المصدر ومختبر رسمياً", "safety_note": "مهارات رسمية معيارية ومختبرة للتصميم والملفات.", "install_cmd": "git clone https://github.com/anthropics/skills.git ~/.claude/skills/official-skills", "run_instruction": "Load the relevant SKILL.md guidelines (300 DPI print layout, SVG/vector precision, clean export) and execute step-by-step.", "favorite": true}, {"name": "Rembg Local Background Remover", "repo": "https://github.com/danielgatis/rembg", "category": "graphics", "domain_label": "جرافيك وتصميم وطباعة", "status": "مجاني ومفتوح المصدر ومختبر على نطاق واسع", "safety_note": "أداة محلية مجانية لعزل الخلفيات بدقة عالية للطباعة والقص.", "install_cmd": "pip install \"rembg[cli]\"", "run_instruction": "Run `rembg i input.png output.png` locally to isolate subjects cleanly on transparent or solid white backgrounds at 300 DPI.", "favorite": false}, {"name": "OpenCode", "repo": "https://github.com/sst/opencode", "category": "webdev", "domain_label": "عمل صفحات إنترنت وتطوير ويب", "status": "مجاني ومفتوح المصدر ومختبر رسمياً", "safety_note": "بيئة تطوير وكيلة مفتوحة المصدر.", "install_cmd": "npm install -g opencode-ai", "run_instruction": "Sync skill into ~/.config/opencode/skills/ and run `opencode` to scaffold and verify responsive web pages.", "favorite": false}, {"name": "FFmpeg Multimedia Framework", "repo": "https://github.com/FFmpeg/FFmpeg", "category": "video", "domain_label": "إنتاج فيديو وصناعة محتوى", "status": "مجاني ومفتوح المصدر ومختبر على نطاق واسع", "safety_note": "معيار عالمي مفتوح لمعالجة الفيديو والصوت.", "install_cmd": "winget install Gyan.FFmpeg", "run_instruction": "Generate exact `ffmpeg` CLI commands for encoding, trimming, overlaying text/audio, and exporting high-bitrate MP4.", "favorite": false}, {"name": "Manim Community Animation Engine", "repo": "https://github.com/ManimCommunity/manim", "category": "motion", "domain_label": "موشن جرافيك وأنيميشن", "status": "مجاني ومفتوح المصدر ومختبر مجتمعياً", "safety_note": "مكتبة بايثون لإنتاج الرسوم المتحركة برمجياً.", "install_cmd": "pip install manim", "run_instruction": "Write a complete Python Manim `Scene` class and render with `manim -pqh scene.py MainScene`.", "favorite": false}, {"name": "LangChain", "repo": "https://github.com/langchain-ai/langchain", "category": "automation", "domain_label": "أتمتة ووكلاء", "status": "مجاني ومفتوح المصدر ومختبر على نطاق واسع", "safety_note": "إطار بناء تطبيقات LLM والوكلاء الأذكياء.", "install_cmd": "pip install langchain", "run_instruction": "Structure modular tool-calling agent chains with explicit schema validation and error handling.", "favorite": false}, {"name": "Pandoc", "repo": "https://github.com/jgm/pandoc", "category": "writing", "domain_label": "كتابة ومحتوى", "status": "مجاني ومفتوح المصدر ومختبر على نطاق واسع", "safety_note": "محوّل مستندات عالمي للكتابة والنشر.", "install_cmd": "winget install JohnMacFarlane.Pandoc", "run_instruction": "Convert structured Markdown content into clean DOCX/PDF/HTML documents using `pandoc` templates.", "favorite": false}, {"name": "Polars", "repo": "https://github.com/pola-rs/polars", "category": "data", "domain_label": "بيانات وتحليل", "status": "مجاني ومفتوح المصدر ومختبر", "safety_note": "مكتبة تحليل بيانات سريعة بلغة Rust/Python.", "install_cmd": "pip install polars", "run_instruction": "Write high-speed Polars lazy data pipelines to clean, aggregate, and export CSV/Excel reports.", "favorite": false}];

const STORAGE_KEYS = {
  plugins: "eltawfer_plugins_v9",
  theme: "eltawfer_theme",
  history: "eltawfer_prompt_history_v1",
  linkedSkill: "eltawfer_linked_skill_repo_v1"
};

let PLUGINS = [];
let DEFAULT_PLUGINS = [...EMBEDDED_DEFAULT_PLUGINS];
let PROMPT_HISTORY = [];
let ATTACHMENTS = [];
let selectedSkillRepo = "";
let lastGeneratedPrompt = "";
let onlyFavorites = false;

const $ = (id) => document.getElementById(id);
const toast = (msg) => {
  const t = $("toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2300);
};

function isSafeHttpUrl(raw) {
  try {
    const u = new URL(String(raw || "").trim());
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

function deriveInstallCommand(repo, name) {
  const cleanRepo = String(repo || "").trim();
  const slug = String(name || "custom-skill").toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "custom-skill";
  if (/github\.com\//i.test(cleanRepo)) {
    const gitUrl = cleanRepo.endsWith(".git") ? cleanRepo : `${cleanRepo}.git`;
    return `git clone ${gitUrl} ~/.claude/skills/${slug}`;
  }
  return `# Open and configure skill from: ${cleanRepo}`;
}

function normalizePluginRecord(item) {
  if (!item || typeof item !== "object") return null;
  const name = String(item.name || "").trim();
  const repo = String(item.repo || "").trim();
  if (!name || !isSafeHttpUrl(repo)) return null;
  const cat = String(item.category || "software").trim();
  const installCmd = String(item.install_cmd || "").trim() || deriveInstallCommand(repo, name);
  const runInst = String(item.run_instruction || "").trim() || `Apply the workflow, standards, and capabilities of "${name}" (${repo}) to execute the task accurately.`;
  return {
    name,
    repo,
    category: cat,
    domain_label: String(item.domain_label || DOMAIN_LABELS[cat] || "برمجيات وتطوير تطبيقات").trim(),
    status: String(item.status || "مجاني ومفتوح ومختبر").trim(),
    safety_note: String(item.safety_note || "").trim(),
    install_cmd: installCmd,
    run_instruction: runInst,
    favorite: Boolean(item.favorite)
  };
}

function getLinkedSkill() {
  if (!selectedSkillRepo) return null;
  return PLUGINS.find(p => p.repo === selectedSkillRepo) || null;
}

function buildSkillExecutionCommand(skill) {
  if (!skill) return "";
  const slug = skill.name.toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "linked-skill";
  return [
    `# === Auto-Install & Sync Skill: ${skill.name} ===`,
    skill.install_cmd,
    `# Sync across Claude Code, Gemini CLI, and OpenCode:`,
    `mkdir -p ~/.claude/skills/${slug} ~/.gemini/skills/${slug} ~/.config/opencode/skills/${slug}`
  ].join("\n");
}

function updateLinkedSkillSelector() {
  const sel = $("linkedSkillSelect");
  const info = $("linkedSkillInfo");
  if (!sel) return;

  const dKey = $("domainSelect").value;
  const domainMatched = PLUGINS.filter(p => dKey === "all" || p.category === dKey);
  const ordered = [
    ...domainMatched,
    ...PLUGINS.filter(p => !domainMatched.some(m => m.repo === p.repo))
  ];

  const options = ['<option value="">— بدون ربط مهارة محددة (تلقائي عام) —</option>']
    .concat(ordered.map(p => {
      const prefix = (dKey !== "all" && p.category === dKey) ? "★ " : "";
      return `<option value="${escapeHtml(p.repo)}">${prefix}${escapeHtml(p.name)} [${escapeHtml(p.domain_label)}]</option>`;
    }));
  sel.innerHTML = options.join("");

  if (selectedSkillRepo && ordered.some(p => p.repo === selectedSkillRepo)) {
    sel.value = selectedSkillRepo;
  } else if (domainMatched.length) {
    selectedSkillRepo = domainMatched[0].repo;
    sel.value = selectedSkillRepo;
  } else if (ordered.length) {
    selectedSkillRepo = ordered[0].repo;
    sel.value = selectedSkillRepo;
  } else {
    selectedSkillRepo = "";
    sel.value = "";
  }

  renderLinkedSkillMeta();
}

function renderLinkedSkillMeta() {
  const info = $("linkedSkillInfo");
  if (!info) return;
  const skill = getLinkedSkill();
  if (!skill) {
    info.innerHTML = "لم يتم تحديد مهارة بعد — اختر مهارة لربطها مباشرة بالبرومت وأمر التشغيل.";
    return;
  }
  info.innerHTML = `المهارة المربوطة: <strong>${escapeHtml(skill.name)}</strong> · أمر التثبيت: <code>${escapeHtml(skill.install_cmd)}</code>`;
}

function bindSkillByRepo(repo, switchToChat = true) {
  const target = PLUGINS.find(p => p.repo === repo);
  if (!target) return;
  selectedSkillRepo = target.repo;
  try { localStorage.setItem(STORAGE_KEYS.linkedSkill, selectedSkillRepo); } catch {}
  updateLinkedSkillSelector();
  renderPlugins();
  if (switchToChat) switchTab("chatTab");
  toast(`تم ربط المهارة: ${target.name}`);
}

function convertRequestToEnglish(rawText) {
  const trimmed = String(rawText || "").trim();
  if (!trimmed) {
    return "Execute the requested task with high quality using verified free and open-source tools/skills.";
  }
  let converted = trimmed;
  for (const [rx, en] of ARABIC_TO_ENGLISH_PHRASES) {
    converted = converted.replace(rx, en);
  }
  const hasArabic = /[\u0600-\u06FF]/.test(converted);
  if (!hasArabic) return converted;

  const asciiParts = converted.match(/[A-Za-z0-9._:/+-]+(?:\s+[A-Za-z0-9._:/+-]+)*/g) || [];
  const extracted = asciiParts.join(" ").trim();
  if (extracted) {
    return `Fulfill the Arabic request accurately (${extracted}). Follow all instructions strictly.`;
  }
  return "Fulfill the user's Arabic task request accurately with practical, verified free and open-source solutions.";
}

function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / Math.pow(1024, idx)).toFixed(idx === 0 ? 0 : 1)} ${units[idx]}`;
}

function handleFilesAdded(fileList, forceImageMode = false) {
  const files = Array.from(fileList || []);
  if (!files.length) return;

  files.forEach(file => {
    const isImg = forceImageMode || /^image\//i.test(file.type || "");
    const item = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      name: file.name,
      size: file.size,
      type: file.type || (isImg ? "image/*" : "application/octet-stream"),
      isImage: isImg,
      previewUrl: ""
    };

    if (isImg && typeof URL !== "undefined" && URL.createObjectURL) {
      try { item.previewUrl = URL.createObjectURL(file); } catch {}
    }

    ATTACHMENTS.push(item);
  });

  renderAttachments();
  toast(`تمت إضافة ${files.length} مرفق`);
}

function renderAttachments() {
  const box = $("attachmentsPreview");
  if (!box) return;
  if (!ATTACHMENTS.length) {
    box.innerHTML = '<div class="muted-sm">لا توجد صور أو مرفقات مضافة حالياً.</div>';
    return;
  }

  box.innerHTML = ATTACHMENTS.map(att => `
    <div class="attach-chip">
      ${att.isImage && att.previewUrl ? `<img src="${escapeHtml(att.previewUrl)}" alt="${escapeHtml(att.name)}" />` : `<span>${att.isImage ? "🖼️" : "📎"}</span>`}
      <div>
        <div><strong>${escapeHtml(att.name)}</strong></div>
        <div class="muted-sm">${escapeHtml(formatBytes(att.size))} · ${escapeHtml(att.type)}</div>
      </div>
      <button type="button" class="attach-remove" title="إزالة المرفق" data-att-id="${escapeHtml(att.id)}">✕</button>
    </div>
  `).join("");

  box.querySelectorAll(".attach-remove").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = ATTACHMENTS.find(a => a.id === btn.dataset.attId);
      if (target && target.previewUrl && typeof URL !== "undefined" && URL.revokeObjectURL) {
        try { URL.revokeObjectURL(target.previewUrl); } catch {}
      }
      ATTACHMENTS = ATTACHMENTS.filter(a => a.id !== btn.dataset.attId);
      renderAttachments();
      toast("تمت إزالة المرفق");
    });
  });
}

function clearAllAttachments() {
  ATTACHMENTS.forEach(a => {
    if (a.previewUrl && typeof URL !== "undefined" && URL.revokeObjectURL) {
      try { URL.revokeObjectURL(a.previewUrl); } catch {}
    }
  });
  ATTACHMENTS = [];
  if ($("extraTextInput")) $("extraTextInput").value = "";
  renderAttachments();
  toast("تم مسح النص الإضافي والمرفقات");
}

async function init() {
  try {
    const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
    if (savedTheme === "light") document.documentElement.setAttribute("data-theme", "light");
  } catch {}

  try {
    $("apiKeyInput").value = localStorage.getItem("eltawfer_ai_key") || "";
  } catch {}

  $("apiKeyInput").addEventListener("change", () => {
    const v = $("apiKeyInput").value.trim();
    try {
      v ? localStorage.setItem("eltawfer_ai_key", v) : localStorage.removeItem("eltawfer_ai_key");
    } catch {}
  });

  const ps = $("providerSelect");
  ps.innerHTML = Object.entries(PROVIDERS)
    .map(([k, v]) => `<option value="${escapeHtml(k)}">${escapeHtml(v.title)}</option>`).join("");

  try {
    const res = await fetch("./verified_plugins.json");
    if (res.ok) {
      const loaded = await res.json();
      if (Array.isArray(loaded) && loaded.length) {
        const cleaned = loaded.map(normalizePluginRecord).filter(Boolean);
        if (cleaned.length) DEFAULT_PLUGINS = cleaned;
      }
    }
  } catch {}

  let loadedSaved = [];
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.plugins);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) loadedSaved = parsed.map(normalizePluginRecord).filter(Boolean);
    }
  } catch {}

  PLUGINS = loadedSaved.length ? loadedSaved : DEFAULT_PLUGINS.map(normalizePluginRecord).filter(Boolean);

  try {
    selectedSkillRepo = localStorage.getItem(STORAGE_KEYS.linkedSkill) || "";
  } catch {}

  try {
    const hist = JSON.parse(localStorage.getItem(STORAGE_KEYS.history) || "[]");
    if (Array.isArray(hist)) PROMPT_HISTORY = hist.map(x => String(x || "").trim()).filter(Boolean);
  } catch { PROMPT_HISTORY = []; }

  bindEvents();
  updateProviderLabel();
  updateLinkedSkillSelector();
  renderHistory();
  renderAttachments();
  renderPlugins();

  await runAutoPluginUpdate(false);
}

function bindEvents() {
  $("themeToggle").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const next = cur === "light" ? "" : "light";
    if (next) document.documentElement.setAttribute("data-theme", "light");
    else document.documentElement.removeAttribute("data-theme");
    try { localStorage.setItem(STORAGE_KEYS.theme, next || "dark"); } catch {}
  });

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  $("linkedSkillSelect").addEventListener("change", () => {
    selectedSkillRepo = $("linkedSkillSelect").value;
    try { localStorage.setItem(STORAGE_KEYS.linkedSkill, selectedSkillRepo); } catch {}
    renderLinkedSkillMeta();
    renderPlugins();
  });

  $("copySkillRunCmdBtn").addEventListener("click", async () => {
    const skill = getLinkedSkill();
    if (!skill) { toast("اختر مهارة أولاً"); return; }
    const cmd = buildSkillExecutionCommand(skill);
    const ok = await copyTextToClipboard(cmd);
    toast(ok ? `تم نسخ أمر تثبيت وتشغيل ${skill.name}` : "تعذر النسخ التلقائي");
  });

  $("autoInstallSkillBtn").addEventListener("click", () => autoInstallSkill(getLinkedSkill()));
  $("downloadInstallerBtn").addEventListener("click", () => downloadSkillInstallerBat(getLinkedSkill()));
  $("downloadInstallerBtn2").addEventListener("click", () => downloadSkillInstallerBat(getLinkedSkill()));

  document.querySelectorAll(".preset-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      $("taskInput").value = chip.dataset.preset || "";
      $("taskInput").focus();
      toast("تم تطبيق القالب السريع");
    });
  });

  $("taskInput").addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.key === "Enter") generateAndDispatchPrompt(false);
  });

  $("imageAttachInput").addEventListener("change", (e) => {
    handleFilesAdded(e.target.files, true);
    e.target.value = "";
  });

  $("multiAttachInput").addEventListener("change", (e) => {
    handleFilesAdded(e.target.files, false);
    e.target.value = "";
  });

  $("clearAttachmentsBtn").addEventListener("click", clearAllAttachments);

  $("clearHistoryBtn").addEventListener("click", () => {
    PROMPT_HISTORY = [];
    try { localStorage.removeItem(STORAGE_KEYS.history); } catch {}
    renderHistory();
    toast("تم مسح سجل الأوامر");
  });

  $("providerSelect").addEventListener("change", () => updateProviderLabel());
  $("domainSelect").addEventListener("change", async () => {
    updateLinkedSkillSelector();
    renderPlugins();
    await runAutoPluginUpdate(false);
  });
  $("searchPlugin").addEventListener("input", renderPlugins);
  $("sortPlugin").addEventListener("change", renderPlugins);

  $("favFilterBtn").addEventListener("click", () => {
    onlyFavorites = !onlyFavorites;
    $("favFilterBtn").classList.toggle("active-filter", onlyFavorites);
    renderPlugins();
  });

  $("generateBtn").addEventListener("click", () => generateAndDispatchPrompt(false));
  $("copyPromptWithAttachBtn").addEventListener("click", copyPromptAndAttachments);
  $("openTabBtn").addEventListener("click", openProviderWithPrompt);
  $("refreshPluginsBtn").addEventListener("click", () => runAutoPluginUpdate(true));
  $("refreshPluginsBtn2").addEventListener("click", () => runAutoPluginUpdate(true));

  $("openAddModalBtn").addEventListener("click", () => $("addModal").classList.add("open"));
  $("closeModalBtn").addEventListener("click", () => $("addModal").classList.remove("open"));
  $("cancelNewPluginBtn").addEventListener("click", () => $("addModal").classList.remove("open"));
  $("addModal").addEventListener("click", (e) => {
    if (e.target === $("addModal")) $("addModal").classList.remove("open");
  });
  $("saveNewPluginBtn").addEventListener("click", saveNewPlugin);

  $("exportPluginsBtn").addEventListener("click", exportPlugins);
  $("importPluginsInput").addEventListener("change", importPlugins);
  $("resetDefaultsBtn").addEventListener("click", () => {
    PLUGINS = DEFAULT_PLUGINS.map(normalizePluginRecord).filter(Boolean);
    persistPlugins();
    updateLinkedSkillSelector();
    renderPlugins();
    toast("تمت استعادة القائمة الافتراضية");
  });

  $("sendLocalAgentBtn").addEventListener("click", sendToLocalAgent);
}

function switchTab(tabId) {
  if (!$(tabId)) return;
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  $(tabId).classList.add("active");
  const activeBtn = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
  if (activeBtn) activeBtn.classList.add("active");
  if (tabId === "pluginsTab") renderPlugins();
}

function updateProviderLabel() {
  const p = PROVIDERS[$("providerSelect").value] || PROVIDERS.gemini;
  $("activeProviderLabel").textContent = p.title;
}

async function copyTextToClipboard(text) {
  if (!text) return false;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {}
  }
  try {
    const helper = document.createElement("textarea");
    helper.value = text;
    helper.setAttribute("readonly", "");
    helper.style.position = "fixed";
    helper.style.opacity = "0";
    document.body.appendChild(helper);
    helper.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(helper);
    return Boolean(ok);
  } catch {
    return false;
  }
}

function buildFullPromptText() {
  const pKey = $("providerSelect").value;
  const dKey = $("domainSelect").value;
  const provider = PROVIDERS[pKey] || PROVIDERS.gemini;
  const rawTask = $("taskInput").value.trim() || "Execute the task with high quality using verified free and open-source tools/skills.";
  const extraText = $("extraTextInput") ? $("extraTextInput").value.trim() : "";
  const englishTask = convertRequestToEnglish(rawTask);
  const englishDomain = DOMAIN_EN_LABELS[dKey] || DOMAIN_EN_LABELS.all;
  const shouldBind = $("autoBindSkillCheck") ? $("autoBindSkillCheck").checked : true;
  const linkedSkill = shouldBind ? getLinkedSkill() : null;

  const lines = [
    `Target Platform: ${provider.title}`,
    `Domain: ${englishDomain} (Eltawfer Bookstore - Afif)`,
    `Task (English): ${englishTask}`,
    `Source Arabic Command: ${rawTask}`
  ];

  if (linkedSkill) {
    const slug = linkedSkill.name.toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "linked-skill";
    lines.push(`--- LINKED SKILL & EXECUTION DIRECTIVE ---`);
    lines.push(`Active Skill / Plugin: ${linkedSkill.name} (${linkedSkill.repo})`);
    lines.push(`Skill Activation Instruction: ${linkedSkill.run_instruction}`);
    lines.push(`CLI / Local Execution Command: ${linkedSkill.install_cmd}`);
    lines.push(`AI Tool Invocation Hint (${provider.cliHint}): Use /${slug} or apply the exact methodology, commands, and output standards of "${linkedSkill.name}" directly in your response.`);
  }

  if (extraText) {
    lines.push(`Additional Text / Context: ${extraText}`);
  }

  if (ATTACHMENTS.length) {
    const attSummary = ATTACHMENTS.map((a, i) =>
      `${i + 1}. ${a.name} (${a.isImage ? "Image" : "Attachment"}, ${a.type}, ${formatBytes(a.size)})`
    ).join(" | ");
    lines.push(`Attached Items (${ATTACHMENTS.length}): ${attSummary}`);
    lines.push("Attachment Handling Instruction: The user is attaching these exact files in the chat. Work directly on the attached image/file context first, and if exact DPI/dimension file modification (e.g., 300 DPI, cm/px sizing) is requested on a local file, provide a ready-to-run local script (Python/Pillow or ImageMagick) AND clear step-by-step instructions.");
  }

  lines.push("Output Language Rule: ALWAYS respond in clear, natural Arabic regardless of this English prompt.");
  lines.push("Constraint: Be direct, practical, and focused on fulfilling the exact request without unnecessary filler.");

  return {
    rawTask,
    provider,
    linkedSkill,
    text: lines.join("\n")
  };
}

async function generateAndDispatchPrompt(openBrowserTab = false) {
  const built = buildFullPromptText();
  lastGeneratedPrompt = built.text;
  $("promptOutput").textContent = built.text;

  const copied = await copyTextToClipboard(built.text);

  PROMPT_HISTORY = [built.rawTask, ...PROMPT_HISTORY.filter(x => x !== built.rawTask)].slice(0, 8);
  try { localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(PROMPT_HISTORY)); } catch {}
  renderHistory();

  const skillNote = built.linkedSkill ? ` مع ربط مهارة [${built.linkedSkill.name}]` : "";
  const attachNote = ATTACHMENTS.length ? ` و${ATTACHMENTS.length} مرفق` : "";

  if (openBrowserTab && isSafeHttpUrl(built.provider.url)) {
    const win = window.open(built.provider.url, "_blank", "noopener,noreferrer");
    $("dispatchNotice").textContent = win
      ? `${copied ? "تم نسخ البرومت وأمر التشغيل" : "البرومت جاهز"}${skillNote}${attachNote} وتم فتح ${built.provider.title}.`
      : `${copied ? "تم نسخ البرومت وأمر التشغيل" : "البرومت جاهز"}${skillNote}${attachNote}؛ اسمح بالنوافذ المنبثقة لفتح ${built.provider.title}.`;
  } else {
    $("dispatchNotice").textContent = `${copied ? "تم توليد ونسخ البرومت وأمر التشغيل للحافظة" : "تم توليد البرومت"}${skillNote}${attachNote}.`;
  }

  toast("تم توليد البرومت وأمر التشغيل بنجاح");
}

async function copyPromptAndAttachments() {
  const built = buildFullPromptText();
  lastGeneratedPrompt = built.text;
  $("promptOutput").textContent = built.text;
  const copied = await copyTextToClipboard(built.text);
  const skillLabel = built.linkedSkill ? ` + مهارة ${built.linkedSkill.name}` : "";
  const msg = copied
    ? `تم نسخ البرومت وأمر التشغيل${skillLabel} (${ATTACHMENTS.length} مرفق)`
    : "تعذر النسخ التلقائي — حدد النص من الصندوق وانسخه";
  $("dispatchNotice").textContent = msg;
  toast(msg);
}

async function openProviderWithPrompt() {
  const currentText = lastGeneratedPrompt || buildFullPromptText().text;
  await copyTextToClipboard(currentText);
  const p = PROVIDERS[$("providerSelect").value] || PROVIDERS.gemini;
  if (isSafeHttpUrl(p.url)) {
    window.open(p.url, "_blank", "noopener,noreferrer");
    $("dispatchNotice").textContent = ATTACHMENTS.length
      ? `تم نسخ البرومت وفتح ${p.title} — ⚠️ مهم: أرفق الملفات (${ATTACHMENTS.map(a => a.name).join("، ")}) يدوياً داخل محادثة ${p.title} ثم الصق البرومت بـ Ctrl+V.`
      : `تم نسخ البرومت المربوط بالمهارة وفتح ${p.title} — الصقه بـ Ctrl+V.`;
  }
}

function downloadSkillInstallerBat(skill) {
  const target = skill || getLinkedSkill();
  if (!target) {
    toast("اختر مهارة أولاً لتحميل سكربت التثبيت");
    return;
  }
  const slug = target.name.toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "linked-skill";
  const batContent = [
    "@echo off",
    "chcp 65001 >nul",
    `echo ==========================================`,
    `echo Auto-Installing Skill: ${target.name}`,
    `echo Repository: ${target.repo}`,
    `echo ==========================================`,
    `if not exist "%USERPROFILE%\.claude\skills" mkdir "%USERPROFILE%\.claude\skills"`,
    `if not exist "%USERPROFILE%\.gemini\skills" mkdir "%USERPROFILE%\.gemini\skills"`,
    `if not exist "%USERPROFILE%\.config\opencode\skills" mkdir "%USERPROFILE%\.config\opencode\skills"`,
    target.install_cmd,
    `echo.`,
    `echo Done! Skill "${target.name}" (${slug}) is ready.`,
    `pause`
  ].join("\r\n");

  const blob = new Blob([batContent], { type: "application/bat;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `install_${slug}.bat`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast(`تم تحميل سكربت التثبيت التلقائي: install_${slug}.bat`);
}

async function autoInstallSkill(skill) {
  const target = skill || getLinkedSkill();
  if (!target) {
    toast("اختر مهارة أولاً للتثبيت الأوتوماتيك");
    return;
  }
  const slug = target.name.toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "linked-skill";
  const installPrompt = `Install and sync skill "${target.name}" (${slug}) from ${target.repo} using command: ${target.install_cmd} into ~/.claude/skills, ~/.gemini/skills, and ~/.config/opencode/skills.`;

  $("localAgentPrompt").value = installPrompt;
  const logBox = $("localAgentLog");
  logBox.textContent = `جاري محاولة التثبيت الأوتوماتيك لمهارة "${target.name}" عبر الوكيل المحلي (127.0.0.1:8787)...`;

  try {
    const res = await fetch("http://127.0.0.1:8787/api/execute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "install_skill",
        skill_name: target.name,
        skill_slug: slug,
        repo: target.repo,
        install_cmd: target.install_cmd,
        prompt: installPrompt
      })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    logBox.textContent = JSON.stringify(data, null, 2);
    switchTab("cliTab");
    toast(`تم إرسال طلب التثبيت الأوتوماتيك لمهارة ${target.name}`);
  } catch {
    await copyTextToClipboard(buildSkillExecutionCommand(target));
    logBox.textContent = [
      `الوكيل المحلي (127.0.0.1:8787) غير مشغّل حالياً.`,
      `تم نسخ أوامر التثبيت للحافظة تلقائياً، وسيتم تحميل ملف التثبيت التلقائي (install_${slug}.bat) لتشغيله بنقرة واحدة:`,
      ``,
      buildSkillExecutionCommand(target)
    ].join("\n");
    downloadSkillInstallerBat(target);
    switchTab("cliTab");
  }
}

function renderHistory() {
  const box = $("historyList");
  if (!PROMPT_HISTORY.length) {
    box.innerHTML = '<div class="muted-sm">لا يوجد سجل محفوظ بعد.</div>';
    return;
  }
  box.innerHTML = PROMPT_HISTORY.map((item, idx) =>
    `<button type="button" class="history-item" title="${escapeHtml(item)}" data-idx="${idx}">${escapeHtml(item)}</button>`
  ).join("");
  box.querySelectorAll(".history-item").forEach(btn => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.idx);
      if (!Number.isNaN(i) && PROMPT_HISTORY[i]) {
        $("taskInput").value = PROMPT_HISTORY[i];
        toast("تم استرجاع الأمر");
      }
    });
  });
}

function buildSummaryText(dKey, newlyAdded, totalMatched) {
  const domainAr = DOMAIN_LABELS[dKey] || DOMAIN_LABELS.all;
  const linked = getLinkedSkill();
  const topNames = (newlyAdded.length ? newlyAdded : PLUGINS.filter(p => dKey === "all" || p.category === dKey).slice(0, 4))
    .slice(0, 4)
    .map(p => `- ${p.name} (${p.repo})`);

  return [
    `الملخص التلقائي للمجال: ${domainAr}`,
    `المهارة المربوطة حالياً بالبرومت: ${linked ? linked.name : "تلقائي"}`,
    `إجمالي العناصر في المكتبة: ${PLUGINS.length} | المرتبطة بالبحث الحالي: ${totalMatched} | الجديدة المضافة الآن: ${newlyAdded.length}`,
    newlyAdded.length
      ? `أحدث الإضافات والمهارات المكتشفة:`
      : `أبرز الإضافات والمهارات المرتبطة بالمجال:`,
    ...topNames,
    `ملاحظة: يتم دمج تعليمات وأمر تشغيل المهارة المربوطة داخل البرومت الإنجليزي تلقائياً مع إلزام النتيجة بالعربية دائماً.`
  ].join("\n");
}

async function runAutoPluginUpdate(showToast) {
  const dKey = $("domainSelect").value;
  const q = encodeURIComponent(DOMAIN_QUERIES[dKey] || DOMAIN_QUERIES.all);
  const newlyAdded = [];
  let totalMatched = 0;

  try {
    const resp = await fetch(`https://api.github.com/search/repositories?q=${q}&sort=updated&order=desc&per_page=6`);
    if (resp.ok) {
      const data = await resp.json();
      const repos = Array.isArray(data.items) ? data.items : [];
      totalMatched = repos.length;
      const existingUrls = new Set(PLUGINS.map(x => x.repo));
      for (const r of repos) {
        const entry = normalizePluginRecord({
          name: r.full_name,
          repo: r.html_url,
          category: dKey === "all" ? "software" : dKey,
          domain_label: DOMAIN_LABELS[dKey] || "برمجيات وتطوير تطبيقات",
          status: `مفتوح المصدر (★ ${Number(r.stargazers_count || 0)})`,
          safety_note: r.description || "مستودع مفتوح على GitHub — راجع الترخيص والصلاحيات.",
          favorite: false
        });
        if (entry && !existingUrls.has(entry.repo)) {
          PLUGINS.unshift(entry);
          existingUrls.add(entry.repo);
          newlyAdded.push(entry);
        }
      }
    }
  } catch {}

  updateLinkedSkillSelector();
  const summary = buildSummaryText(dKey, newlyAdded, totalMatched);
  $("addedSkillBox").value = summary;
  $("tabAddedSkillBox").value = summary;
  persistPlugins();
  renderPlugins();
  if (showToast) toast("تم تحديث البحث والمهارة المربوطة والملخص");
}

function renderPlugins() {
  const dKey = $("domainSelect").value;
  const q = ($("searchPlugin").value || "").trim().toLowerCase();
  const sort = $("sortPlugin").value;

  let filtered = PLUGINS.filter(item => {
    const matchDomain = (dKey === "all") || (item.category === dKey);
    const matchFav = !onlyFavorites || Boolean(item.favorite);
    const matchSearch = !q || JSON.stringify(item).toLowerCase().includes(q);
    return matchDomain && matchFav && matchSearch;
  });

  if (sort === "name") filtered.sort((a, b) => a.name.localeCompare(b.name, "ar"));
  else if (sort === "category") filtered.sort((a, b) => (a.domain_label || "").localeCompare(b.domain_label || "", "ar"));
  else if (sort === "status") filtered.sort((a, b) => (a.status || "").localeCompare(b.status || "", "ar"));

  $("pluginsCount").textContent = filtered.length;
  $("statTotal").textContent = PLUGINS.length;
  $("statSafe").textContent = PLUGINS.filter(p => /رسمي|مختبر/i.test(p.status || "")).length;
  $("statOpen").textContent = PLUGINS.filter(p => /مفتوح/i.test(p.status || "")).length;
  $("statFavs").textContent = PLUGINS.filter(p => Boolean(p.favorite)).length;
  $("statDomains").textContent = new Set(PLUGINS.map(p => p.category)).size;

  const grid = $("pluginsGrid");
  if (!filtered.length) {
    grid.innerHTML = '<div class="muted-sm">لا توجد عناصر مطابقة حالياً.</div>';
    return;
  }

  grid.innerHTML = filtered.map(item => {
    const isLinked = item.repo === selectedSkillRepo;
    return `
    <div class="plugin-card ${isLinked ? "linked-active" : ""}">
      <div>
        <div class="card-top-row">
          <div>
            <span class="tag">${escapeHtml(item.domain_label || item.category)}</span>
            <span class="tag safe">${escapeHtml(item.status || "مجاني ومفتوح ومختبر")}</span>
          </div>
          <button type="button" class="fav-btn ${item.favorite ? "active" : ""}" title="المفضلة" data-fav="${escapeHtml(item.repo)}">★</button>
        </div>
        <h3 style="margin:10px 0 6px; font-size:15.5px;">${escapeHtml(item.name)}</h3>
        <p style="margin:0 0 8px; font-size:12.5px; color:var(--text); line-height:1.6; opacity:.85;">${escapeHtml(item.safety_note || "")}</p>
        <div class="card-cmd-preview" title="أمر التثبيت والتشغيل">${escapeHtml(item.install_cmd)}</div>
      </div>
      <div class="card-actions-bar">
        <button type="button" class="success mini-action-btn" data-bind-repo="${escapeHtml(item.repo)}">${isLinked ? "✓ مربوطة بالبرومت" : "🔗 ربط بالبرومت"}</button>
        <button type="button" class="warn mini-action-btn" data-auto-install="${escapeHtml(item.repo)}">🚀 تثبيت أوتوماتيك</button>
      </div>
      <div class="card-footer">
        <a href="${escapeHtml(item.repo)}" target="_blank" rel="noopener noreferrer">فتح الرابط ↗</a>
        <button type="button" class="del-btn" data-del="${escapeHtml(item.repo)}">حذف</button>
      </div>
    </div>
  `;
  }).join("");

  grid.querySelectorAll("[data-bind-repo]").forEach(btn => {
    btn.addEventListener("click", () => bindSkillByRepo(btn.dataset.bindRepo, true));
  });

  grid.querySelectorAll("[data-auto-install]").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = PLUGINS.find(p => p.repo === btn.dataset.autoInstall);
      if (target) {
        bindSkillByRepo(target.repo, false);
        autoInstallSkill(target);
      }
    });
  });

  grid.querySelectorAll(".fav-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const target = PLUGINS.find(p => p.repo === btn.dataset.fav);
      if (target) {
        target.favorite = !target.favorite;
        persistPlugins();
        renderPlugins();
      }
    });
  });

  grid.querySelectorAll(".del-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      PLUGINS = PLUGINS.filter(p => p.repo !== btn.dataset.del);
      if (selectedSkillRepo === btn.dataset.del) selectedSkillRepo = "";
      persistPlugins();
      updateLinkedSkillSelector();
      renderPlugins();
      toast("تم حذف العنصر");
    });
  });
}

function persistPlugins() {
  try { localStorage.setItem(STORAGE_KEYS.plugins, JSON.stringify(PLUGINS)); } catch {}
}

function saveNewPlugin() {
  const name = $("newName").value.trim();
  const repo = $("newRepo").value.trim();
  if (!name || !repo) { toast("الاسم والرابط مطلوبان"); return; }
  if (!isSafeHttpUrl(repo)) { toast("يجب أن يبدأ الرابط بـ https:// أو http://"); return; }
  const cat = $("newCategory").value;
  const entry = normalizePluginRecord({
    name,
    repo,
    category: cat,
    domain_label: DOMAIN_LABELS[cat] || "برمجيات وتطوير تطبيقات",
    install_cmd: $("newInstallCmd").value.trim(),
    status: $("newStatus").value.trim() || "مضاف يدوياً",
    safety_note: $("newSafety").value.trim() || "أضيف يدوياً بواسطة المستخدم.",
    favorite: false
  });
  if (!entry) { toast("تعذر حفظ العنصر"); return; }
  PLUGINS.unshift(entry);
  selectedSkillRepo = entry.repo;
  persistPlugins();
  updateLinkedSkillSelector();
  renderPlugins();
  $("addModal").classList.remove("open");
  ["newName", "newRepo", "newInstallCmd", "newStatus", "newSafety"].forEach(id => $(id).value = "");
  toast("تمت إضافة المهارة وربطها بالبرومت");
}

function exportPlugins() {
  const blob = new Blob([JSON.stringify(PLUGINS, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `plugins_${Date.now()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast("تم تصدير الملف");
}

function importPlugins(ev) {
  const file = ev.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const arr = JSON.parse(e.target.result);
      if (!Array.isArray(arr)) throw new Error("صيغة غير صحيحة");
      const existing = new Set(PLUGINS.map(p => p.repo));
      let added = 0;
      arr.forEach(raw => {
        const p = normalizePluginRecord(raw);
        if (p && !existing.has(p.repo)) {
          PLUGINS.push(p);
          existing.add(p.repo);
          added++;
        }
      });
      persistPlugins();
      updateLinkedSkillSelector();
      renderPlugins();
      toast(`تم استيراد ${added} عنصر`);
    } catch {
      toast("ملف JSON غير صالح");
    }
  };
  reader.readAsText(file);
  ev.target.value = "";
}

async function sendToLocalAgent() {
  const prompt = $("localAgentPrompt").value.trim();
  const logBox = $("localAgentLog");
  if (!prompt) return;
  logBox.textContent = "جاري الإرسال إلى http://127.0.0.1:8787 ...";
  try {
    const res = await fetch("http://127.0.0.1:8787/api/execute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ prompt })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    logBox.textContent = JSON.stringify(data, null, 2);
    toast("تم إرسال الطلب للوكيل المحلي");
  } catch {
    logBox.textContent = "تعذر الاتصال — تأكد من تشغيل web_agent_portal.py محلياً على المنفذ 8787 أو استخدم ملف التثبيت (.bat).";
    toast("فشل الاتصال بالوكيل المحلي");
  }
}

function escapeHtml(s) {
  return String(s || "").replace(/[&<>"']/g, c => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
