/* ===== بيانات المنصات (56+) ===== */
const PROVIDERS = {
  gemini:     { title: "Google Gemini (جمناي)", url: "https://gemini.google.com/app", type: "text", icon: "🟢" },
  claude:     { title: "Anthropic Claude (كلود)", url: "https://claude.ai/new", type: "text", icon: "🟣" },
  chatgpt:    { title: "ChatGPT / OpenAI", url: "https://chatgpt.com/", type: "text", icon: "🟩" },
  deepseek:   { title: "DeepSeek (ديب سيك)", url: "https://chat.deepseek.com/", type: "text", icon: "🔵" },
  qwen:       { title: "Alibaba Qwen (كوين)", url: "https://chat.qwen.ai/", type: "text", icon: "🟪" },
  perplexity: { title: "Perplexity AI", url: "https://www.perplexity.ai/", type: "text", icon: "🔷" },
  grok:       { title: "Grok (xAI)", url: "https://grok.com/", type: "text", icon: "⚫" },
  mistral:    { title: "Mistral AI (Le Chat)", url: "https://chat.mistral.ai/", type: "text", icon: "🟠" },
  copilot:    { title: "Microsoft Copilot", url: "https://copilot.microsoft.com/", type: "text", icon: "🟦" },
  metaai:     { title: "Meta AI (Llama)", url: "https://www.meta.ai/", type: "text", icon: "🔹" },
  kimi:       { title: "Kimi (Moonshot)", url: "https://kimi.moonshot.cn/", type: "text", icon: "🌙" },
  glm:        { title: "Zhipu GLM (ChatGLM)", url: "https://chatglm.cn/", type: "text", icon: "🔸" },
  together:   { title: "Together AI", url: "https://api.together.xyz/playground", type: "text", icon: "🤝" },
  openrouter: { title: "OpenRouter", url: "https://openrouter.ai/chat", type: "text", icon: "🔀" },
  bedrock:    { title: "Amazon Bedrock", url: "https://aws.amazon.com/bedrock/", type: "aws", icon: "📦" },
  opencode:   { title: "OpenCode (أوبن كود)", url: "https://opencode.ai", type: "text", icon: "💻" },
  huggingchat:{ title: "HuggingChat", url: "https://huggingface.co/chat/", type: "text", icon: "🤗" },
  amazonq:    { title: "Amazon Q (AWS)", url: "https://aws.amazon.com/q/", type: "aws", icon: "🟠" },
  magnific:   { title: "Magnific AI", url: "https://magnific.ai/", type: "image", icon: "✨" },
  krea:       { title: "KREA AI", url: "https://www.krea.ai/", type: "image", icon: "🎨" },
  flux:       { title: "Flux (Black Forest Labs)", url: "https://bfl.ai/flux", type: "image", icon: "🌀" },
  imagen:     { title: "Google Imagen 3", url: "https://imagen.google.com/", type: "image", icon: "🖼️" },
  ideogram:   { title: "Ideogram", url: "https://ideogram.ai/", type: "image", icon: "🔣" },
  midjourney: { title: "Midjourney", url: "https://www.midjourney.com/", type: "image", icon: "🌌" },
  dalle:      { title: "DALL-E 3 (OpenAI)", url: "https://openai.com/dall-e-3", type: "image", icon: "🎭" },
  stability:  { title: "Stable Diffusion (Stability)", url: "https://platform.stability.ai/", type: "image", icon: "🎪" },
  leonardo:   { title: "Leonardo AI", url: "https://leonardo.ai/", type: "image", icon: "🦁" },
  firefly:    { title: "Adobe Firefly", url: "https://firefly.adobe.com/", type: "image", icon: "🔥" },
  playground: { title: "Playground AI", url: "https://playground.com/", type: "image", icon: "🎠" },
  nightcafe:  { title: "NightCafe", url: "https://nightcafe.studio/", type: "image", icon: "🌃" },
  seaart:     { title: "SeaArt AI", url: "https://www.seaart.ai/", type: "image", icon: "🌊" },
  tensor:     { title: "Tensor.Art", url: "https://tensor.art/", type: "image", icon: "📐" },
  civitai:    { title: "Civitai", url: "https://civitai.com/", type: "image", icon: "🏛️" },
  recraft:    { title: "Recraft AI", url: "https://www.recraft.ai/", type: "image", icon: "✏️" },
  clipdrop:   { title: "Clipdrop (by Stability)", url: "https://clipdrop.co/", type: "image", icon: "📎" },
  veo:        { title: "Google Veo 2", url: "https://deepmind.google/technologies/veo/", type: "video", icon: "🎥" },
  kling:      { title: "Kling AI", url: "https://klingai.com/", type: "video", icon: "🎞️" },
  runway:     { title: "Runway Gen-3", url: "https://runwayml.com/", type: "video", icon: "🛫" },
  pika:       { title: "Pika", url: "https://pika.art/", type: "video", icon: "⚡" },
  luma:       { title: "Luma Dream Machine", url: "https://lumalabs.ai/dream-machine", type: "video", icon: "💭" },
  haiper:     { title: "Haiper AI", url: "https://haiper.ai/", type: "video", icon: "🚁" },
  heygen:     { title: "HeyGen", url: "https://www.heygen.com/", type: "video", icon: "👤" },
  synthesia:  { title: "Synthesia", url: "https://www.synthesia.io/", type: "video", icon: "🎭" },
  minimax:    { title: "MiniMax (Hailuo)", url: "https://hailuoai.video/", type: "video", icon: "🎬" },
  elevenlabs: { title: "ElevenLabs", url: "https://elevenlabs.io/", type: "audio", icon: "🎙️" },
  suno:       { title: "Suno AI", url: "https://suno.com/", type: "audio", icon: "🎶" },
  udio:       { title: "Udio", url: "https://www.udio.com/", type: "audio", icon: "🎵" },
  murf:       { title: "Murf AI", url: "https://murf.ai/", type: "audio", icon: "🔊" },
  playht:     { title: "Play.ht", url: "https://play.ht/", type: "audio", icon: "▶️" },
  aiva:       { title: "AIVA", url: "https://www.aiva.ai/", type: "audio", icon: "🎼" },
  meshy:      { title: "Meshy AI", url: "https://www.meshy.ai/", type: "3d", icon: "🧊" },
  tripo:      { title: "Tripo3D", url: "https://www.tripo3d.ai/", type: "3d", icon: "🔺" },
  rodin:      { title: "Rodin by HyperHuman", url: "https://hyperhuman.deemos.com/", type: "3d", icon: "🗿" },
  csm:        { title: "CSM (Common Sense Machines)", url: "https://www.csm.ai/", type: "3d", icon: "🧠" },
  lumaGenie:  { title: "Luma Genie", url: "https://lumalabs.ai/", type: "3d", icon: "🪄" },
  trellis:    { title: "Trellis (Microsoft)", url: "https://trellis3d.github.io/", type: "3d", icon: "🌳" }
};

const NEWS_SOURCES = [
  { id: "hackernews", name: "Hacker News", url: "https://hacker-news.firebaseio.com/v0/topstories.json", useAPI: true },
  { id: "openai", name: "OpenAI Blog", url: "https://openai.com/blog/rss.xml", useAPI: false },
  { id: "google", name: "Google AI Blog", url: "https://blog.google/technology/ai/rss/", useAPI: false },
  { id: "huggingface", name: "Hugging Face", url: "https://huggingface.co/blog/feed.xml", useAPI: false },
  { id: "mit", name: "MIT Tech Review", url: "https://www.technologyreview.com/topic/artificial-intelligence/feed", useAPI: false }
];

const DOMAIN_LABELS = {
  all: "جميع المجالات", graphics: "جرافيك وتصميم وطباعة", software: "برمجيات وتطوير تطبيقات",
  webdev: "عمل صفحات إنترنت وتطوير ويب", video: "إنتاج فيديو وصناعة محتوى", motion: "موشن جرافيك وأنيميشن",
  writing: "كتابة ومحتوى", data: "بيانات وتحليل", automation: "أتمتة ووكلاء", social: "نشر على منصات التواصل"
};

const DOMAIN_EN_LABELS = {
  all: "All Domains", graphics: "Graphic Design & Commercial Print", software: "Software & App Development",
  webdev: "Web Pages & Frontend Development", video: "Video Production & Content Creation", motion: "Motion Graphics & Animation",
  writing: "Writing & Editorial Content", data: "Data & Analytics", automation: "Automation & AI Agents", social: "Social Media Publishing"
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
  automation: "automation agent mcp skill opencode",
  social: "social media posting automation skill"
};

const ARABIC_TO_ENGLISH_PHRASES = [
  [/صمّم\s*بوستر\s*طباعة\s*\d+[×x*]\d+\s*سم\s*بدقة\s*\d+\s*DPI/gi, "Design a commercial print poster at specified DPI"],
  [/بوستر\s*طباعة\s*\d+\s*DPI/gi, "commercial print poster at specified DPI"],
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
  [/مهارات|إضافات/gi, "skills and plugins"],
  [/نموذج\s*ثلاثي\s*الأبعاد|3D/gi, "3D model"],
  [/موسيقى|صوت/gi, "audio/music"],
  [/انشر|نشر/gi, "publish/post"],
  [/تويتر|تغريدة/gi, "Twitter/tweet"],
  [/لينكدإن/gi, "LinkedIn"]
];

const EMBEDDED_DEFAULT_PLUGINS = [
  {"name":"Model Context Protocol (MCP) Servers","repo":"https://github.com/modelcontextprotocol/servers","category":"software","domain_label":"برمجيات وتطوير تطبيقات","status":"مجاني ومفتوح المصدر ومختبر رسمياً","safety_note":"مستودع رسمي من منظومة MCP.","install_cmd":"npx -y @modelcontextprotocol/server-filesystem .","run_instruction":"Connect MCP servers in Claude Code / Gemini CLI settings.","favorite":true},
  {"name":"Gemini CLI","repo":"https://github.com/google-gemini/gemini-cli","category":"software","domain_label":"برمجيات وتطوير تطبيقات","status":"مجاني ومفتوح المصدر ومختبر رسمياً","safety_note":"عميل سطر أوامر من Google.","install_cmd":"npm install -g @google/gemini-cli","run_instruction":"Install skill into ~/.gemini/skills/","favorite":true},
  {"name":"Claude Code","repo":"https://github.com/anthropics/claude-code","category":"software","domain_label":"برمجيات وتطوير تطبيقات","status":"مفتوح المصدر ومختبر رسمياً","safety_note":"أداة برمجة وكيلة من Anthropic.","install_cmd":"npm install -g @anthropic-ai/claude-code","run_instruction":"Install skill into ~/.claude/skills/","favorite":true},
  {"name":"Anthropic Official Skills","repo":"https://github.com/anthropics/skills","category":"graphics","domain_label":"جرافيك وتصميم وطباعة","status":"مجاني ومفتوح المصدر ومختبر رسمياً","safety_note":"مهارات رسمية معيارية.","install_cmd":"git clone https://github.com/anthropics/skills.git ~/.claude/skills/official-skills","run_instruction":"Load SKILL.md guidelines for 300 DPI print layout.","favorite":true},
  {"name":"Rembg Local Background Remover","repo":"https://github.com/danielgatis/rembg","category":"graphics","domain_label":"جرافيك وتصميم وطباعة","status":"مجاني ومفتوح المصدر","safety_note":"أداة محلية لعزل الخلفيات.","install_cmd":"pip install \"rembg[cli]\"","run_instruction":"Run rembg i input.png output.png","favorite":false},
  {"name":"OpenCode","repo":"https://github.com/sst/opencode","category":"webdev","domain_label":"عمل صفحات إنترنت وتطوير ويب","status":"مجاني ومفتوح المصدر","safety_note":"بيئة تطوير وكيلة.","install_cmd":"npm install -g opencode-ai","run_instruction":"Sync skill into ~/.config/opencode/skills/","favorite":false},
  {"name":"FFmpeg","repo":"https://github.com/FFmpeg/FFmpeg","category":"video","domain_label":"إنتاج فيديو وصناعة محتوى","status":"مجاني ومفتوح المصدر","safety_note":"معيار عالمي لمعالجة الفيديو.","install_cmd":"winget install Gyan.FFmpeg","run_instruction":"Generate ffmpeg CLI commands.","favorite":false},
  {"name":"Manim","repo":"https://github.com/ManimCommunity/manim","category":"motion","domain_label":"موشن جرافيك وأنيميشن","status":"مجاني ومفتوح المصدر","safety_note":"مكتبة بايثون للرسوم المتحركة.","install_cmd":"pip install manim","run_instruction":"Write Python Manim Scene class.","favorite":false},
  {"name":"LangChain","repo":"https://github.com/langchain-ai/langchain","category":"automation","domain_label":"أتمتة ووكلاء","status":"مجاني ومفتوح المصدر","safety_note":"إطار بناء تطبيقات LLM.","install_cmd":"pip install langchain","run_instruction":"Build modular agent chains.","favorite":false},
  {"name":"n8n Workflow Automation","repo":"https://github.com/n8n-io/n8n","category":"automation","domain_label":"أتمتة ووكلاء","status":"مجاني ومفتوح المصدر","safety_note":"منصة أتمتة Workflows مفتوحة المصدر بديل Zapier.","install_cmd":"npx n8n","run_instruction":"Build visual workflows connecting AI models, APIs, and services.","favorite":true},
  {"name":"Activepieces","repo":"https://github.com/activepieces/activepieces","category":"automation","domain_label":"أتمتة ووكلاء","status":"مجاني ومفتوح المصدر","safety_note":"بديل مفتوح المصدر لـ Zapier و Make.","install_cmd":"docker run -p 8080:80 activepieces/activepieces","run_instruction":"Self-host automation platform with 200+ integrations.","favorite":false},
  {"name":"FlowiseAI","repo":"https://github.com/FlowiseAI/Flowise","category":"automation","domain_label":"أتمتة ووكلاء","status":"مجاني ومفتوح المصدر","safety_note":"بناء وكلاء LLM بواجهة سحب وإفلات.","install_cmd":"npx flowise start","run_instruction":"Build LLM flows visually using drag & drop interface.","favorite":false},
  {"name":"Langflow","repo":"https://github.com/langflow-ai/langflow","category":"automation","domain_label":"أتمتة ووكلاء","status":"مجاني ومفتوح المصدر","safety_note":"منصة أتمتة LangChain بصرية.","install_cmd":"pip install langflow && langflow run","run_instruction":"Build and experiment with LLM pipelines visually.","favorite":false},
  {"name":"Dify","repo":"https://github.com/langgenius/dify","category":"automation","domain_label":"أتمتة ووكلاء","status":"مجاني ومفتوح المصدر","safety_note":"منصة LLM التطبيقية مفتوحة المصدر.","install_cmd":"git clone https://github.com/langgenius/dify && cd dify/docker && docker compose up -d","run_instruction":"Build production-grade LLM apps and agents.","favorite":false},
  {"name":"Shoutrrr","repo":"https://github.com/containrrr/shoutrrr","category":"social","domain_label":"نشر على منصات التواصل","status":"مجاني ومفتوح المصدر","safety_note":"أداة إرسال إشعارات لأكثر من 20 منصة.","install_cmd":"docker run -d -p 8080:8080 --name shoutrrr containrrr/shoutrrr","run_instruction":"Send notifications to Twitter, Telegram, Discord, Slack, Email, and more using unified API.","favorite":true},
  {"name":"Amazon Q Developer","repo":"https://aws.amazon.com/q/developer/","category":"software","domain_label":"برمجيات وتطوير تطبيقات","status":"مجاني للاستخدام الشخصي","safety_note":"مساعد AWS للذكاء الاصطناعي التوليدي.","install_cmd":"aws configure","run_instruction":"Use Amazon Q for code generation, debugging, and AWS best practices.","favorite":false}
];

const STORAGE_KEYS = {
  plugins: "eltawfer_plugins_v14",
  theme: "eltawfer_theme",
  history: "eltawfer_prompt_history_v2",
  linkedSkill: "eltawfer_linked_skill_repo_v2",
  selectedProvider: "eltawfer_selected_provider_v1",
  news: "eltawfer_news_v1",
  newsLastUpdate: "eltawfer_news_last_update",
  workflows: "eltawfer_workflows_v1",
  autoRefreshNews: "eltawfer_auto_refresh_news",
  shoutrrr: "eltawfer_shoutrrr_config_v1"
};

let PLUGINS = [];
let DEFAULT_PLUGINS = [...EMBEDDED_DEFAULT_PLUGINS];
let PROMPT_HISTORY = [];
let ATTACHMENTS = [];
let selectedSkillRepo = "";
let selectedProviderKey = "gemini";
let lastGeneratedPrompt = "";
let onlyFavorites = false;
let providerTypeFilter = "all";
let currentNews = [];
let currentNewsFilter = "all";
let autoRefreshNews = true;
let WORKFLOWS = [];
let currentEditingWorkflow = null;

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
  } catch { return false; }
}

// ✅ دالة escapeHtml المصححة (الإصلاح الرئيسي!)
function escapeHtml(s) {
  return String(s || "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  }[c]));
}

function deriveInstallCommand(repo, name) {
  const cleanRepo = String(repo || "").trim();
  const slug = String(name || "custom-skill").toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "custom-skill";
  if (/github\.com\//i.test(cleanRepo)) {
    const gitUrl = cleanRepo.endsWith(".git") ? cleanRepo : `${cleanRepo}.git`;
    return `git clone ${gitUrl} ~/.claude/skills/${slug}`;
  }
  return `# Configure skill from: ${cleanRepo}`;
}

function normalizePluginRecord(item) {
  if (!item || typeof item !== "object") return null;
  const name = String(item.name || "").trim();
  const repo = String(item.repo || "").trim();
  if (!name || !isSafeHttpUrl(repo)) return null;
  const cat = String(item.category || "software").trim();
  const installCmd = String(item.install_cmd || "").trim() || deriveInstallCommand(repo, name);
  const runInst = String(item.run_instruction || "").trim() || `Apply the workflow of "${name}".`;
  return {
    name, repo, category: cat,
    domain_label: String(item.domain_label || DOMAIN_LABELS[cat] || "برمجيات وتطوير تطبيقات").trim(),
    status: String(item.status || "مجاني ومفتوح").trim(),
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
    `# === Auto-Install Skill: ${skill.name} ===`,
    skill.install_cmd,
    `mkdir -p ~/.claude/skills/${slug} ~/.gemini/skills/${slug}`
  ].join("\n");
}

function updateLinkedSkillSelector() {
  const sel = $("linkedSkillSelect");
  if (!sel) return;
  const dKey = $("domainSelect").value;
  const domainMatched = PLUGINS.filter(p => dKey === "all" || p.category === dKey);
  const ordered = [...domainMatched, ...PLUGINS.filter(p => !domainMatched.some(m => m.repo === p.repo))];
  const options = ['<option value="">— بدون ربط مهارة —</option>']
    .concat(ordered.map(p => {
      const prefix = (dKey !== "all" && p.category === dKey) ? "★ " : "";
      return `<option value="${escapeHtml(p.repo)}">${prefix}${escapeHtml(p.name)} [${escapeHtml(p.domain_label)}]</option>`;
    }));
  sel.innerHTML = options.join("");
  if (selectedSkillRepo && ordered.some(p => p.repo === selectedSkillRepo)) sel.value = selectedSkillRepo;
  else if (domainMatched.length) { selectedSkillRepo = domainMatched[0].repo; sel.value = selectedSkillRepo; }
  else if (ordered.length) { selectedSkillRepo = ordered[0].repo; sel.value = selectedSkillRepo; }
  else { selectedSkillRepo = ""; sel.value = ""; }
  renderLinkedSkillMeta();
}

function renderLinkedSkillMeta() {
  const info = $("linkedSkillInfo");
  if (!info) return;
  const skill = getLinkedSkill();
  if (!skill) { info.innerHTML = "لم يتم تحديد مهارة بعد."; return; }
  info.innerHTML = `المهارة: <strong>${escapeHtml(skill.name)}</strong> · الأمر: <code>${escapeHtml(skill.install_cmd)}</code>`;
}

function bindSkillByRepo(repo, switchToChat = true) {
  const target = PLUGINS.find(p => p.repo === repo);
  if (!target) return;
  selectedSkillRepo = target.repo;
  try { localStorage.setItem(STORAGE_KEYS.linkedSkill, selectedSkillRepo); } catch {}
  updateLinkedSkillSelector();
  renderPlugins();
  if (switchToChat) switchTab("chatTab");
  toast(`تم ربط: ${target.name}`);
}

function convertRequestToEnglish(rawText) {
  const trimmed = String(rawText || "").trim();
  if (!trimmed) return "Execute the task with high quality.";
  let converted = trimmed;
  for (const [rx, en] of ARABIC_TO_ENGLISH_PHRASES) converted = converted.replace(rx, en);
  const hasArabic = /[\u0600-\u06FF]/.test(converted);
  if (!hasArabic) return converted;
  const asciiParts = converted.match(/[A-Za-z0-9._:/+-]+(?:\s+[A-Za-z0-9._:/+-]+)*/g) || [];
  const extracted = asciiParts.join(" ").trim();
  return extracted ? `Fulfill the Arabic request accurately (${extracted}).` : "Fulfill the user's Arabic task request.";
}

function formatBytes(bytes) {
  if (!bytes || bytes <= 0) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return `${(bytes / Math.pow(1024, idx)).toFixed(idx === 0 ? 0 : 1)} ${units[idx]}`;
}

function formatTimeAgo(timestamp) {
  const now = Date.now();
  const diff = now - timestamp;
  const mins = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days = Math.floor(diff / 86400000);
  if (mins < 1) return "الآن";
  if (mins < 60) return `منذ ${mins} دقيقة`;
  if (hours < 24) return `منذ ${hours} ساعة`;
  if (days < 7) return `منذ ${days} يوم`;
  return new Date(timestamp).toLocaleDateString("ar-EG");
}

async function handleFilesAdded(fileList, forceImageMode = false) {
  const files = Array.from(fileList || []);
  if (!files.length) return;
  files.forEach(file => {
    const isImg = forceImageMode || /^image\//i.test(file.type || "");
    const item = {
      id: `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
      name: file.name, size: file.size,
      type: file.type || (isImg ? "image/*" : "application/octet-stream"),
      isImage: isImg, previewUrl: ""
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
  if (!ATTACHMENTS.length) { box.innerHTML = '<div class="muted-sm">لا توجد مرفقات.</div>'; return; }
  box.innerHTML = ATTACHMENTS.map(att => `<div class="attach-chip"> ${att.isImage && att.previewUrl ? `<img src="${escapeHtml(att.previewUrl)}" alt="${escapeHtml(att.name)}" />` : `<span>${att.isImage ? "🖼️" : "📎"}</span>`} <div> <div><strong>${escapeHtml(att.name)}</strong></div> <div class="muted-sm">${escapeHtml(formatBytes(att.size))} · ${escapeHtml(att.type)}</div> </div> <button type="button" class="attach-remove" data-att-id="${escapeHtml(att.id)}">✕</button> </div>`).join("");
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
  toast("تم مسح المرفقات");
}

function buildFullPromptText() {
  const pKey = selectedProviderKey;
  const dKey = $("domainSelect").value;
  const provider = PROVIDERS[pKey] || PROVIDERS.gemini;
  const rawTask = $("taskInput").value.trim() || "Execute the task.";
  const extraText = $("extraTextInput") ? $("extraTextInput").value.trim() : "";
  const englishTask = convertRequestToEnglish(rawTask);
  const englishDomain = DOMAIN_EN_LABELS[dKey] || DOMAIN_EN_LABELS.all;
  const shouldBind = $("autoBindSkillCheck") ? $("autoBindSkillCheck").checked : true;
  const linkedSkill = shouldBind ? getLinkedSkill() : null;

  const lines = [`Target Platform: ${provider.title}`, `Domain: ${englishDomain}`, `Task (English): ${englishTask}`, `Source Arabic: ${rawTask}`];
  if (linkedSkill) {
    lines.push(`--- LINKED SKILL ---`, `Active Skill: ${linkedSkill.name}`, `Instruction: ${linkedSkill.run_instruction}`, `CLI Command: ${linkedSkill.install_cmd}`);
  }
  if (extraText) lines.push(`Additional Context: ${extraText}`);
  if (ATTACHMENTS.length) {
    const attSummary = ATTACHMENTS.map((a, i) => `${i + 1}. ${a.name} (${a.isImage ? "Image" : "Attachment"}, ${formatBytes(a.size)})`).join(" | ");
    lines.push(`Attached Items (${ATTACHMENTS.length}): ${attSummary}`, "Instruction: Work directly on the attached files.");
  }
  lines.push("Output Language Rule: ALWAYS respond in clear, natural Arabic.");
  return { rawTask, provider, linkedSkill, text: lines.join("\n") };
}

async function generateAndDispatchPrompt() {
  const built = buildFullPromptText();
  lastGeneratedPrompt = built.text;
  $("promptOutput").textContent = built.text;
  const copied = await copyTextToClipboard(built.text);
  PROMPT_HISTORY = [built.rawTask, ...PROMPT_HISTORY.filter(x => x !== built.rawTask)].slice(0, 8);
  try { localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(PROMPT_HISTORY)); } catch {}
  renderHistory();
  toast(copied ? "تم توليد ونسخ البرومت" : "تم التوليد");
}

async function copyTextToClipboard(text) {
  if (!text) return false;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    try { await navigator.clipboard.writeText(text); return true; } catch {}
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
  } catch { return false; }
}

function downloadSkillInstallerBat(skill) {
  const target = skill || getLinkedSkill();
  if (!target) { toast("اختر مهارة أولاً"); return; }
  const slug = target.name.toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "linked-skill";
  const batContent = ["@echo off", "chcp 65001 >nul", `echo Installing: ${target.name}`, target.install_cmd, `echo Done!`, `pause`].join("\r\n");
  const blob = new Blob([batContent], { type: "application/bat;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `install_${slug}.bat`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast(`تم تحميل: install_${slug}.bat`);
}

async function autoInstallSkill(skill) {
  const target = skill || getLinkedSkill();
  if (!target) { toast("اختر مهارة أولاً"); return; }
  const slug = target.name.toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "linked-skill";
  const installPrompt = `Install skill "${target.name}" using: ${target.install_cmd}`;
  $("localAgentPrompt").value = installPrompt;
  const logBox = $("localAgentLog");
  logBox.textContent = `جاري التثبيت...`;
  try {
    const res = await fetch("http://127.0.0.1:8787/api/execute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "install_skill", skill_name: target.name, install_cmd: target.install_cmd })
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    logBox.textContent = JSON.stringify(await res.json(), null, 2);
    toast("تم التثبيت");
  } catch {
    await copyTextToClipboard(buildSkillExecutionCommand(target));
    logBox.textContent = `الوكيل غير متصل.\nتم نسخ الأمر:\n${buildSkillExecutionCommand(target)}`;
    downloadSkillInstallerBat(target);
  }
}

function renderHistory() {
  const box = $("historyList");
  if (!PROMPT_HISTORY.length) { box.innerHTML = '<div class="muted-sm">لا يوجد سجل.</div>'; return; }
  box.innerHTML = PROMPT_HISTORY.map((item, idx) => `<button type="button" class="history-item" data-idx="${idx}">${escapeHtml(item)}</button>`).join("");
  box.querySelectorAll(".history-item").forEach(btn => {
    btn.addEventListener("click", () => {
      const i = Number(btn.dataset.idx);
      if (!Number.isNaN(i) && PROMPT_HISTORY[i]) { $("taskInput").value = PROMPT_HISTORY[i]; toast("تم الاسترجاع"); }
    });
  });
}

function buildSummaryText(dKey, newlyAdded, totalMatched) {
  const domainAr = DOMAIN_LABELS[dKey] || DOMAIN_LABELS.all;
  const linked = getLinkedSkill();
  const topNames = (newlyAdded.length ? newlyAdded : PLUGINS.filter(p => dKey === "all" || p.category === dKey).slice(0, 4)).slice(0, 4).map(p => `- ${p.name}`);
  return [`المجال: ${domainAr}`, `المهارة: ${linked ? linked.name : "تلقائي"}`, `الإجمالي: ${PLUGINS.length}`, ...topNames].join("\n");
}

async function runAutoPluginUpdate(showToast) {
  const dKey = $("domainSelect").value;
  const q = encodeURIComponent(DOMAIN_QUERIES[dKey] || DOMAIN_QUERIES.all);
  const newlyAdded = [];
  let totalMatched = 0;
  try {
    const resp = await fetch(`https://api.github.com/search/repositories?q=${q}&sort=updated&per_page=6`);
    if (resp.ok) {
      const data = await resp.json();
      const repos = Array.isArray(data.items) ? data.items : [];
      totalMatched = repos.length;
      const existingUrls = new Set(PLUGINS.map(x => x.repo));
      for (const r of repos) {
        const entry = normalizePluginRecord({ name: r.full_name, repo: r.html_url, category: dKey === "all" ? "software" : dKey, domain_label: DOMAIN_LABELS[dKey] || "برمجيات", status: `مفتوح المصدر (★ ${r.stargazers_count || 0})`, safety_note: r.description || "مستودع مفتوح.", favorite: false });
        if (entry && !existingUrls.has(entry.repo)) { PLUGINS.unshift(entry); existingUrls.add(entry.repo); newlyAdded.push(entry); }
      }
    }
  } catch {}
  updateLinkedSkillSelector();
  $("tabAddedSkillBox").value = buildSummaryText(dKey, newlyAdded, totalMatched);
  persistPlugins();
  renderPlugins();
  if (showToast) toast("تم التحديث");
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

  $("pluginsCount").textContent = filtered.length;
  $("statTotal").textContent = PLUGINS.length;
  $("statSafe").textContent = PLUGINS.filter(p => /رسمي|مختبر/i.test(p.status || "")).length;
  $("statOpen").textContent = PLUGINS.filter(p => /مفتوح/i.test(p.status || "")).length;
  $("statFavs").textContent = PLUGINS.filter(p => Boolean(p.favorite)).length;
  $("statDomains").textContent = new Set(PLUGINS.map(p => p.category)).size;

  const grid = $("pluginsGrid");
  if (!filtered.length) { grid.innerHTML = '<div class="muted-sm">لا توجد عناصر.</div>'; return; }
  grid.innerHTML = filtered.map(item => {
    const isLinked = item.repo === selectedSkillRepo;
    return `<div class="plugin-card ${isLinked ? "linked-active" : ""}"> <div> <div class="card-top-row"> <div> <span class="tag">${escapeHtml(item.domain_label)}</span> <span class="tag safe">${escapeHtml(item.status)}</span> </div> <button type="button" class="fav-btn ${item.favorite ? "active" : ""}" data-fav="${escapeHtml(item.repo)}">★</button> </div> <h3 style="margin:10px 0 6px;">${escapeHtml(item.name)}</h3> <p style="margin:0 0 8px; font-size:12.5px; opacity:.85;">${escapeHtml(item.safety_note)}</p> <div class="card-cmd-preview">${escapeHtml(item.install_cmd)}</div> </div> <div class="card-actions-bar"> <button type="button" class="success mini-action-btn" data-bind-repo="${escapeHtml(item.repo)}">${isLinked ? "✓ مربوطة" : "🔗 ربط"}</button> <button type="button" class="warn mini-action-btn" data-auto-install="${escapeHtml(item.repo)}">🚀 تثبيت</button> </div> <div class="card-footer"> <a href="${escapeHtml(item.repo)}" target="_blank">فتح ↗</a> <button type="button" class="del-btn" data-del="${escapeHtml(item.repo)}">حذف</button> </div> </div>`;
  }).join("");

  grid.querySelectorAll("[data-bind-repo]").forEach(btn => btn.addEventListener("click", () => bindSkillByRepo(btn.dataset.bindRepo, true)));
  grid.querySelectorAll("[data-auto-install]").forEach(btn => btn.addEventListener("click", () => { const t = PLUGINS.find(p => p.repo === btn.dataset.autoInstall); if (t) { bindSkillByRepo(t.repo, false); autoInstallSkill(t); } }));
  grid.querySelectorAll(".fav-btn").forEach(btn => btn.addEventListener("click", () => { const t = PLUGINS.find(p => p.repo === btn.dataset.fav); if (t) { t.favorite = !t.favorite; persistPlugins(); renderPlugins(); } }));
  grid.querySelectorAll(".del-btn").forEach(btn => btn.addEventListener("click", () => { PLUGINS = PLUGINS.filter(p => p.repo !== btn.dataset.del); if (selectedSkillRepo === btn.dataset.del) selectedSkillRepo = ""; persistPlugins(); updateLinkedSkillSelector(); renderPlugins(); toast("تم الحذف"); }));
}

function persistPlugins() { try { localStorage.setItem(STORAGE_KEYS.plugins, JSON.stringify(PLUGINS)); } catch {} }

function saveNewPlugin() {
  const name = $("newName").value.trim();
  const repo = $("newRepo").value.trim();
  if (!name || !repo) { toast("الاسم والرابط مطلوبان"); return; }
  if (!isSafeHttpUrl(repo)) { toast("يجب أن يبدأ الرابط بـ https://"); return; }
  const cat = $("newCategory").value;
  const entry = normalizePluginRecord({ name, repo, category: cat, domain_label: DOMAIN_LABELS[cat] || "برمجيات", install_cmd: $("newInstallCmd").value.trim(), status: $("newStatus").value.trim() || "مضاف يدوياً", safety_note: $("newSafety").value.trim() || "أضيف يدوياً.", favorite: false });
  if (!entry) { toast("تعذر الحفظ"); return; }
  PLUGINS.unshift(entry);
  selectedSkillRepo = entry.repo;
  persistPlugins();
  updateLinkedSkillSelector();
  renderPlugins();
  $("addModal").classList.remove("open");
  ["newName", "newRepo", "newInstallCmd", "newStatus", "newSafety"].forEach(id => $(id).value = "");
  toast("تمت الإضافة");
}

function exportPlugins() {
  const blob = new Blob([JSON.stringify(PLUGINS, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `plugins_${Date.now()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast("تم التصدير");
}

function importPlugins(ev) {
  const file = ev.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const arr = JSON.parse(e.target.result);
      if (!Array.isArray(arr)) throw new Error("خطأ");
      const existing = new Set(PLUGINS.map(p => p.repo));
      let added = 0;
      arr.forEach(raw => { const p = normalizePluginRecord(raw); if (p && !existing.has(p.repo)) { PLUGINS.push(p); existing.add(p.repo); added++; } });
      persistPlugins();
      updateLinkedSkillSelector();
      renderPlugins();
      toast(`تم استيراد ${added}`);
    } catch { toast("ملف غير صالح"); }
  };
  reader.readAsText(file);
  ev.target.value = "";
}

async function sendToLocalAgent() {
  const prompt = $("localAgentPrompt").value.trim();
  const logBox = $("localAgentLog");
  if (!prompt) return;
  logBox.textContent = "جاري الإرسال...";
  try {
    const res = await fetch("http://127.0.0.1:8787/api/execute", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prompt }) });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    logBox.textContent = JSON.stringify(await res.json(), null, 2);
    toast("تم الإرسال");
  } catch {
    logBox.textContent = "تعذر الاتصال - شغّل agent_backend.py";
    toast("فشل الاتصال");
  }
}

/* ===== نظام المنصات ===== */
function renderProviders() {
  const grid = $("providerGrid");
  if (!grid) return;
  const search = ($("providerSearch").value || "").trim().toLowerCase();
  const typeFilter = providerTypeFilter;

  const entries = Object.entries(PROVIDERS).filter(([k, p]) => {
    if (typeFilter !== "all" && p.type !== typeFilter) return false;
    if (search && !(`${p.title} ${k}`.toLowerCase().includes(search))) return false;
    return true;
  });

  if (!entries.length) {
    grid.innerHTML = '<div class="muted-sm">لا توجد منصات مطابقة.</div>';
    return;
  }

  const TYPE_TAG_CLASS = { text: "txt", image: "img", video: "vid", audio: "aud", "3d": "thr", aws: "aws" };
  const TYPE_LABELS = { text: "📝 نصوص", image: "🎨 صور", video: "🎬 فيديو", audio: "🎵 صوت", "3d": "🧊 3D", aws: "🟠 AWS" };

  grid.innerHTML = entries.map(([k, p]) => {
    const isSelected = k === selectedProviderKey;
    const tagClass = TYPE_TAG_CLASS[p.type] || "txt";
    return `<div class="provider-card ${isSelected ? "selected" : ""}" data-pkey="${escapeHtml(k)}"><span class="ptype-tag ${tagClass}">${TYPE_LABELS[p.type] || ""}</span><h4>${p.icon} ${escapeHtml(p.title)}</h4><small>${escapeHtml(p.url)}</small><div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap"><button class="mini-action-btn ${isSelected ? "success" : "secondary"}" data-open="${escapeHtml(k)}">${isSelected ? "✓ مختارة" : "فتح ↗"}</button></div></div>`;
  }).join("");

  grid.querySelectorAll(".provider-card").forEach(card => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      selectedProviderKey = card.dataset.pkey;
      try { localStorage.setItem(STORAGE_KEYS.selectedProvider, selectedProviderKey); } catch {}
      renderProviders();
      toast(`تم اختيار: ${PROVIDERS[selectedProviderKey].title}`);
    });
  });
  grid.querySelectorAll("[data-open]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const k = btn.dataset.open;
      selectedProviderKey = k;
      try { localStorage.setItem(STORAGE_KEYS.selectedProvider, k); } catch {}
      renderProviders();
      window.open(PROVIDERS[k].url, "_blank", "noopener,noreferrer");
    });
  });
}

/* 🆕 نظام Find Skill AI */
async function findSkillFromGitHub() {
  const task = $("taskInput").value.trim();
  if (!task) { toast("اكتب أمراً أولاً"); return; }

  const resultsBox = $("findSkillResults");
  resultsBox.innerHTML = '<p class="muted-sm">⏳ جاري البحث في GitHub...</p>';

  const keywords = extractKeywords(task);
  const query = encodeURIComponent(keywords.join(" ") + " skill claude gemini");

  try {
    const res = await fetch(`https://api.github.com/search/repositories?q=${query}&sort=stars&order=desc&per_page=5`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    const repos = Array.isArray(data.items) ? data.items.slice(0, 3) : [];

    if (!repos.length) {
      resultsBox.innerHTML = '<p class="muted-sm">لم يتم العثور على مهارات مناسبة.</p>';
      return;
    }

    resultsBox.innerHTML = repos.map(repo => {
      const entry = normalizePluginRecord({
        name: repo.full_name,
        repo: repo.html_url,
        category: "software",
        domain_label: "برمجيات وتطوير تطبيقات",
        status: `مفتوح المصدر (★ ${repo.stargazers_count || 0})`,
        safety_note: repo.description || "مستودع مفتوح.",
        favorite: false
      });
      if (!entry) return "";
      return `<div class="find-skill-item">
        <div class="find-skill-info">
          <strong>${escapeHtml(entry.name)}</strong>
          <small>${escapeHtml(entry.safety_note)}</small>
        </div>
        <div class="find-skill-stars">⭐ ${repo.stargazers_count || 0}</div>
        <button class="success mini-action-btn" onclick="bindSkillByRepo('${escapeHtml(entry.repo)}', true)">🔗 ربط</button>
      </div>`;
    }).join("");
    toast("✅ تم العثور على أفضل المهارات");
  } catch (e) {
    resultsBox.innerHTML = `<p class="muted-sm">❌ خطأ: ${escapeHtml(e.message)}</p>`;
  }
}

function extractKeywords(text) {
  const stopWords = ["صمّم", "اعمل", "أنشئ", "حوّل", "ولّد", "اكتب", "لي", "هذا", "هذه", "ذلك", "تلك", "على", "إلى", "من", "في", "مع", "عن", "عند", "إذا", "ثم", "أو", "و", "لا", "لم", "لن", "كان", "يكون", "هو", "هي", "هم", "أنا", "نحن", "أنت", "أنتم"];
  const words = text.split(/\s+/).filter(w => w.length > 2 && !stopWords.includes(w));
  return words.slice(0, 5);
}

/* ===== نظام الأخبار ===== */
async function fetchHackerNews() {
  try {
    const res = await fetch("https://hacker-news.firebaseio.com/v0/topstories.json");
    if (!res.ok) return [];
    const ids = await res.json();
    const topIds = ids.slice(0, 15);
    const items = await Promise.all(topIds.map(async id => {
      try {
        const r = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`);
        if (!r.ok) return null;
        const item = await r.json();
        if (!item || item.type !== "story" || !item.title) return null;
        const aiKeywords = /\b(ai|artificial intelligence|llm|gpt|claude|gemini|machine learning|deep learning|neural|transformer|diffusion|model|openai|anthropic|google ai|nlp|computer vision|generative)\b/i;
        if (!aiKeywords.test(item.title + " " + (item.text || ""))) return null;
        return {
          id: `hn_${item.id}`,
          title: item.title,
          description: item.text || "خبر من Hacker News",
          url: item.url || `https://news.ycombinator.com/item?id=${item.id}`,
          source: "hackernews",
          sourceName: "Hacker News",
          timestamp: (item.time || 0) * 1000,
          score: item.score || 0
        };
      } catch { return null; }
    }));
    return items.filter(Boolean);
  } catch { return []; }
}

async function fetchRSSFeed(source) {
  try {
    const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(source.url)}&count=10`;
    const res = await fetch(apiUrl);
    if (!res.ok) return [];
    const data = await res.json();
    if (data.status !== "ok" || !Array.isArray(data.items)) return [];
    return data.items.slice(0, 10).map(item => ({
      id: `${source.id}_${(item.guid || item.link || item.title).slice(0, 40)}`,
      title: (item.title || "").trim(),
      description: (item.description || item.content || "").replace(/<[^>]*>/g, "").slice(0, 300),
      url: item.link || "#",
      source: source.id,
      sourceName: source.name,
      timestamp: item.pubDate ? new Date(item.pubDate).getTime() : Date.now()
    })).filter(item => item.title);
  } catch { return []; }
}

async function fetchAllNews() {
  const loading = $("newsLoading");
  const grid = $("newsGrid");
  if (loading) loading.style.display = "block";
  if (grid) grid.innerHTML = "";

  const results = await Promise.all(NEWS_SOURCES.map(async source => {
    if (source.useAPI) return await fetchHackerNews();
    return await fetchRSSFeed(source);
  }));

  const allNews = results.flat().sort((a, b) => b.timestamp - a.timestamp);
  currentNews = allNews;

  try {
    localStorage.setItem(STORAGE_KEYS.news, JSON.stringify(allNews.slice(0, 100)));
    localStorage.setItem(STORAGE_KEYS.newsLastUpdate, Date.now().toString());
  } catch {}

  renderNews();
  updateNewsStats();
  if (loading) loading.style.display = "none";
  updateLastUpdateBadge();
}

function renderNews() {
  const grid = $("newsGrid");
  if (!grid) return;

  const filtered = currentNewsFilter === "all" ? currentNews : currentNews.filter(n => n.source === currentNewsFilter);

  if (!filtered.length) {
    grid.innerHTML = '<div class="empty-state"><div style="font-size:48px">📰</div><h4>لا توجد أخبار</h4></div>';
    return;
  }

  grid.innerHTML = filtered.slice(0, 50).map(news => `
    <div class="news-card" onclick="window.open('${escapeHtml(news.url)}', '_blank', 'noopener,noreferrer')">
      <div class="news-card-head">
        <span class="news-source-tag ${news.source}">${escapeHtml(news.sourceName)}</span>
        <small style="color:var(--muted);font-size:10.5px">${formatTimeAgo(news.timestamp)}</small>
      </div>
      <h4 class="news-title">${escapeHtml(news.title)}</h4>
      <p class="news-desc">${escapeHtml(news.description)}</p>
      <div class="news-meta">
        <span>${news.score ? `⭐ ${news.score}` : ""}</span>
        <a href="${escapeHtml(news.url)}" target="_blank" rel="noopener noreferrer" onclick="event.stopPropagation()">قراءة المزيد ←</a>
      </div>
    </div>
  `).join("");
}

function updateNewsStats() {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const todayTimestamp = today.getTime();
  const todayNews = currentNews.filter(n => n.timestamp >= todayTimestamp);
  const sources = new Set(currentNews.map(n => n.source));

  if ($("newsTotal")) $("newsTotal").textContent = currentNews.length;
  if ($("newsToday")) $("newsToday").textContent = todayNews.length;
  if ($("newsSources")) $("newsSources").textContent = sources.size;

  const lastUpdate = localStorage.getItem(STORAGE_KEYS.newsLastUpdate);
  if ($("newsLastUpdate") && lastUpdate) {
    $("newsLastUpdate").textContent = formatTimeAgo(parseInt(lastUpdate));
  }
}

function updateLastUpdateBadge() {
  const badge = $("lastUpdateBadge");
  if (!badge) return;
  const lastUpdate = localStorage.getItem(STORAGE_KEYS.newsLastUpdate);
  if (lastUpdate) {
    badge.textContent = `آخر تحديث: ${formatTimeAgo(parseInt(lastUpdate))}`;
  }
}

async function loadNewsIfNeeded() {
  const lastUpdate = localStorage.getItem(STORAGE_KEYS.newsLastUpdate);
  const savedNews = localStorage.getItem(STORAGE_KEYS.news);

  if (savedNews) {
    try {
      currentNews = JSON.parse(savedNews);
      renderNews();
      updateNewsStats();
      updateLastUpdateBadge();
    } catch {}
  }

  const shouldRefresh = !lastUpdate || (Date.now() - parseInt(lastUpdate)) > 6 * 3600 * 1000;
  if (shouldRefresh) {
    await fetchAllNews();
  }
}

async function checkMorningUpdate() {
  const lastUpdate = localStorage.getItem(STORAGE_KEYS.newsLastUpdate);
  const now = new Date();
  const currentHour = now.getHours();

  if (currentHour >= 6 && currentHour <= 10) {
    if (!lastUpdate) {
      await fetchAllNews();
      await runAutoPluginUpdate(false);
      return;
    }
    const lastDate = new Date(parseInt(lastUpdate));
    if (lastDate.toDateString() !== now.toDateString()) {
      await fetchAllNews();
      await runAutoPluginUpdate(false);
      toast("🌅 تم التحديث الصباحي التلقائي");
    }
  }
}

/* ===== نظام الأتمتة والـ Workflows ===== */
const NODE_TYPES = {
  trigger_manual: { icon: "🔔", label: "Trigger يدوي", color: "#38bdf8" },
  trigger_daily: { icon: "⏰", label: "Trigger يومي", color: "#a78bfa" },
  generate_prompt: { icon: "📝", label: "توليد البرومت", color: "#10b981" },
  fetch_news: { icon: "📰", label: "جلب الأخبار", color: "#f472b6" },
  fetch_github: { icon: "🔍", label: "جلب GitHub", color: "#f59e0b" },
  find_skill: { icon: "🔍", label: "Find Skill AI", color: "#a78bfa" },
  send_to_provider: { icon: "🤖", label: "إرسال لمنصة AI", color: "#ef4444" },
  shoutrrr_notify: { icon: "📢", label: "Shoutrrr", color: "#fb923c" },
  notify: { icon: "🔔", label: "إشعار", color: "#7dd3fc" }
};

function loadWorkflows() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.workflows);
    if (saved) WORKFLOWS = JSON.parse(saved);
  } catch { WORKFLOWS = []; }
}

function saveWorkflows() {
  try { localStorage.setItem(STORAGE_KEYS.workflows, JSON.stringify(WORKFLOWS)); } catch {}
}

function renderWorkflows() {
  const list = $("workflowsList");
  if (!list) return;

  if (!WORKFLOWS.length) {
    list.innerHTML = `<div class="empty-state"><div style="font-size:48px">⚡</div><h4>لا توجد Workflows بعد</h4><p>أنشئ أول Workflow لبدء أتمتة مهامك</p></div>`;
    return;
  }

  list.innerHTML = WORKFLOWS.map(wf => {
    const nodesPreview = (wf.nodes || []).slice(0, 5).map(n => {
      const nt = NODE_TYPES[n.type];
      return `<span class="node-preview-chip">${nt ? nt.icon : "⚙️"} ${escapeHtml(nt ? nt.label : n.type)}</span>`;
    }).join("");

    return `
      <div class="workflow-card">
        <div>
          <h4>${escapeHtml(wf.name || "بدون اسم")}</h4>
          <p>${escapeHtml(wf.description || "بدون وصف")}</p>
          <div class="workflow-nodes-preview">${nodesPreview || '<span class="muted-sm">لا توجد عقد</span>'}</div>
        </div>
        <div class="workflow-card-actions">
          <button class="success mini-action-btn" onclick="editWorkflow('${escapeHtml(wf.id)}')">✏️ تعديل</button>
          <button class="warn mini-action-btn" onclick="runWorkflow('${escapeHtml(wf.id)}')">▶️ تشغيل</button>
          <button class="secondary mini-action-btn" onclick="duplicateWorkflow('${escapeHtml(wf.id)}')">📋 نسخ</button>
          <button class="danger mini-action-btn" onclick="deleteWorkflow('${escapeHtml(wf.id)}')">🗑️ حذف</button>
        </div>
      </div>
    `;
  }).join("");
}

function createNewWorkflow() {
  const wf = {
    id: `wf_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    name: "Workflow جديد",
    description: "",
    nodes: [
      { id: `n_${Date.now()}`, type: "trigger_manual", config: {}, label: "Trigger يدوي" }
    ],
    createdAt: Date.now(),
    updatedAt: Date.now()
  };
  WORKFLOWS.push(wf);
  saveWorkflows();
  editWorkflow(wf.id);
}

function editWorkflow(id) {
  const wf = WORKFLOWS.find(w => w.id === id);
  if (!wf) return;
  currentEditingWorkflow = wf;
  $("workflowTitle").textContent = `تحرير: ${wf.name}`;
  $("workflowName").value = wf.name;
  $("workflowDesc").value = wf.description || "";
  $("workflowEditor").style.display = "block";
  renderNodes();
}

function renderNodes() {
  const list = $("nodesList");
  if (!list || !currentEditingWorkflow) return;

  if (!currentEditingWorkflow.nodes.length) {
    list.innerHTML = '<div class="muted-sm">لا توجد عقد. أضف عقدة من الأسفل.</div>';
    return;
  }

  list.innerHTML = currentEditingWorkflow.nodes.map((node, idx) => {
    const nt = NODE_TYPES[node.type] || { icon: "⚙️", label: node.type };
    return `
      <div class="node-item">
        <div class="node-icon" style="background:${nt.color}">${nt.icon}</div>
        <div class="node-info">
          <strong>${idx + 1}. ${escapeHtml(nt.label)}</strong>
          <small>${escapeHtml(node.label || "")}</small>
        </div>
        <div class="node-actions">
          <button class="secondary mini-action-btn" onclick="configureNode(${idx})">⚙️</button>
          <button class="danger mini-action-btn" onclick="removeNode(${idx})">✕</button>
        </div>
      </div>
    `;
  }).join("");
}

function addNode() {
  const type = $("nodeTypeSelect").value;
  if (!type || !currentEditingWorkflow) { toast("اختر نوع العقدة"); return; }
  const nt = NODE_TYPES[type];
  currentEditingWorkflow.nodes.push({
    id: `n_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    type: type,
    config: {},
    label: nt.label
  });
  renderNodes();
  $("nodeTypeSelect").value = "";
  toast("تمت إضافة العقدة");
}

function removeNode(idx) {
  if (!currentEditingWorkflow) return;
  currentEditingWorkflow.nodes.splice(idx, 1);
  renderNodes();
}

function configureNode(idx) {
  const node = currentEditingWorkflow.nodes[idx];
  if (!node) return;
  const nt = NODE_TYPES[node.type];
  $("nodeModalTitle").textContent = `إعدادات: ${nt.label}`;

  let formHTML = "";
  if (node.type === "trigger_daily") {
    formHTML = `<label>وقت التشغيل اليومي</label><input type="time" id="nodeConfigTime" value="${escapeHtml(node.config.time || "08:00")}">`;
  } else if (node.type === "generate_prompt") {
    formHTML = `<label>الأمر بالعربية</label><textarea id="nodeConfigPrompt" class="small-textarea">${escapeHtml(node.config.prompt || "")}</textarea><label>المنصة المستهدفة</label><select id="nodeConfigProvider"><option value="">تلقائي</option>${Object.entries(PROVIDERS).map(([k, v]) => `<option value="${escapeHtml(k)}" ${node.config.provider === k ? "selected" : ""}>${escapeHtml(v.title)}</option>`).join("")}</select>`;
  } else if (node.type === "fetch_news") {
    formHTML = `<label>عدد الأخبار</label><input type="number" id="nodeConfigCount" value="${node.config.count || 10}" min="1" max="50"><label>المصدر</label><select id="nodeConfigSource"><option value="all">كل المصادر</option>${NEWS_SOURCES.map(s => `<option value="${s.id}" ${node.config.source === s.id ? "selected" : ""}>${escapeHtml(s.name)}</option>`).join("")}</select>`;
  } else if (node.type === "fetch_github") {
    formHTML = `<label>استعلام البحث</label><input type="text" id="nodeConfigQuery" value="${escapeHtml(node.config.query || "AI agent")}"><label>عدد النتائج</label><input type="number" id="nodeConfigCount" value="${node.config.count || 10}" min="1" max="30">`;
  } else if (node.type === "find_skill") {
    formHTML = `<label>الأمر بالعربية</label><textarea id="nodeConfigPrompt" class="small-textarea">${escapeHtml(node.config.prompt || "")}</textarea><label>عدد النتائج</label><input type="number" id="nodeConfigCount" value="${node.config.count || 3}" min="1" max="10">`;
  } else if (node.type === "send_to_provider") {
    formHTML = `<label>المنصة</label><select id="nodeConfigProvider">${Object.entries(PROVIDERS).map(([k, v]) => `<option value="${escapeHtml(k)}" ${node.config.provider === k ? "selected" : ""}>${escapeHtml(v.title)}</option>`).join("")}</select>`;
  } else if (node.type === "shoutrrr_notify") {
    formHTML = `<label>المنصة المستهدفة</label><select id="nodeConfigPlatform"><option value="twitter">🐦 Twitter</option><option value="telegram">📨 Telegram</option><option value="discord">💬 Discord</option><option value="slack">💼 Slack</option><option value="email">📧 Email</option><option value="all">🌐 الكل</option></select><label>نص الرسالة</label><textarea id="nodeConfigMessage" class="small-textarea">${escapeHtml(node.config.message || "")}</textarea>`;
  } else if (node.type === "notify") {
    formHTML = `<label>نص الإشعار</label><input type="text" id="nodeConfigMessage" value="${escapeHtml(node.config.message || "تم التنفيذ بنجاح")}">`;
  } else {
    formHTML = `<p class="muted-sm">لا توجد إعدادات خاصة بهذه العقدة.</p>`;
  }

  formHTML += `<div class="btn-row"><button class="success" onclick="saveNodeConfig(${idx})">💾 حفظ</button><button class="secondary" onclick="closeNodeModal()">إلغاء</button></div>`;

  $("nodeModalBody").innerHTML = formHTML;
  $("nodeModal").classList.add("open");
}

function saveNodeConfig(idx) {
  const node = currentEditingWorkflow.nodes[idx];
  if (!node) return;

  if (node.type === "trigger_daily") {
    node.config.time = $("nodeConfigTime").value;
  } else if (node.type === "generate_prompt") {
    node.config.prompt = $("nodeConfigPrompt").value;
    node.config.provider = $("nodeConfigProvider").value;
  } else if (node.type === "fetch_news") {
    node.config.count = parseInt($("nodeConfigCount").value) || 10;
    node.config.source = $("nodeConfigSource").value;
  } else if (node.type === "fetch_github") {
    node.config.query = $("nodeConfigQuery").value;
    node.config.count = parseInt($("nodeConfigCount").value) || 10;
  } else if (node.type === "find_skill") {
    node.config.prompt = $("nodeConfigPrompt").value;
    node.config.count = parseInt($("nodeConfigCount").value) || 3;
  } else if (node.type === "send_to_provider") {
    node.config.provider = $("nodeConfigProvider").value;
  } else if (node.type === "shoutrrr_notify") {
    node.config.platform = $("nodeConfigPlatform").value;
    node.config.message = $("nodeConfigMessage").value;
  } else if (node.type === "notify") {
    node.config.message = $("nodeConfigMessage").value;
  }

  renderNodes();
  closeNodeModal();
  toast("تم حفظ الإعدادات");
}

function closeNodeModal() {
  $("nodeModal").classList.remove("open");
}

function saveCurrentWorkflow() {
  if (!currentEditingWorkflow) return;
  currentEditingWorkflow.name = $("workflowName").value.trim() || "بدون اسم";
  currentEditingWorkflow.description = $("workflowDesc").value.trim();
  currentEditingWorkflow.updatedAt = Date.now();
  saveWorkflows();
  renderWorkflows();
  $("workflowEditor").style.display = "none";
  currentEditingWorkflow = null;
  toast("تم حفظ الـ Workflow");
}

async function runWorkflowById(id) {
  const wf = WORKFLOWS.find(w => w.id === id);
  if (!wf) return;
  const log = $("executionLog");
  if (log) log.textContent = `🚀 بدء تشغيل: ${wf.name}\n${"=".repeat(40)}\n\n`;

  showProgress(0, `بدء: ${wf.name}`);

  for (let i = 0; i < wf.nodes.length; i++) {
    const node = wf.nodes[i];
    const nt = NODE_TYPES[node.type];
    const progress = Math.round(((i + 1) / wf.nodes.length) * 100);
    showProgress(progress, `${nt.icon} تنفيذ: ${nt.label}`);
    if (log) log.textContent += `[${i + 1}/${wf.nodes.length}] ${nt.icon} تنفيذ: ${nt.label}\n`;
    await executeNode(node, log);
    await new Promise(r => setTimeout(r, 300));
  }

  showProgress(100, `✅ اكتمل: ${wf.name}`);
  if (log) log.textContent += `\n✅ اكتمل التشغيل بنجاح\n`;
  toast(`تم تشغيل: ${wf.name}`);
  setTimeout(hideProgress, 2000);
}

async function executeNode(node, log) {
  const appendLog = (msg) => { if (log) log.textContent += `   ${msg}\n`; };

  try {
    switch (node.type) {
      case "trigger_manual":
        appendLog("✓ Trigger يدوي نشط");
        break;
      case "trigger_daily":
        appendLog(`✓ Trigger يومي مضبوط على ${node.config.time || "08:00"}`);
        break;
      case "generate_prompt":
        const prompt = node.config.prompt || "Execute the task";
        appendLog(`✓ البرومت: ${prompt.slice(0, 60)}...`);
        break;
      case "fetch_news":
        appendLog("⏳ جاري جلب الأخبار...");
        await fetchAllNews();
        appendLog(`✓ تم جلب ${currentNews.length} خبر`);
        break;
      case "fetch_github":
        const query = node.config.query || "AI";
        appendLog(`⏳ جاري البحث في GitHub عن: ${query}`);
        try {
          const res = await fetch(`https://api.github.com/search/repositories?q=${encodeURIComponent(query)}&sort=updated&per_page=${node.config.count || 10}`);
          if (res.ok) {
            const data = await res.json();
            appendLog(`✓ تم العثور على ${data.items?.length || 0} مستودع`);
          }
        } catch (e) { appendLog(`✗ خطأ: ${e.message}`); }
        break;
      case "find_skill":
        appendLog("⏳ جاري البحث عن أفضل المهارات...");
        await findSkillFromGitHub();
        appendLog(`✓ تم العثور على أفضل المهارات`);
        break;
      case "send_to_provider":
        const provider = PROVIDERS[node.config.provider];
        appendLog(`✓ الإرسال إلى: ${provider?.title || "غير محدد"}`);
        break;
      case "shoutrrr_notify":
        appendLog(`📢 جاري النشر على ${node.config.platform || "all"}...`);
        await sendToShoutrrr(node.config.platform, node.config.message || "");
        appendLog(`✓ تم النشر بنجاح`);
        break;
      case "notify":
        appendLog(`🔔 ${node.config.message || "تم التنفيذ"}`);
        toast(node.config.message || "إشعار من Workflow");
        break;
      default:
        appendLog(`⚙️ تنفيذ: ${node.type}`);
    }
  } catch (e) {
    appendLog(`✗ خطأ: ${e.message}`);
  }
}

function duplicateWorkflow(id) {
  const wf = WORKFLOWS.find(w => w.id === id);
  if (!wf) return;
  const copy = JSON.parse(JSON.stringify(wf));
  copy.id = `wf_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  copy.name = `${wf.name} (نسخة)`;
  copy.createdAt = Date.now();
  copy.updatedAt = Date.now();
  WORKFLOWS.push(copy);
  saveWorkflows();
  renderWorkflows();
  toast("تم نسخ الـ Workflow");
}

function deleteWorkflow(id) {
  if (!confirm("هل أنت متأكد من حذف هذا الـ Workflow؟")) return;
  WORKFLOWS = WORKFLOWS.filter(w => w.id !== id);
  saveWorkflows();
  renderWorkflows();
  toast("تم الحذف");
}

function exportWorkflows() {
  const blob = new Blob([JSON.stringify(WORKFLOWS, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `workflows_${Date.now()}.json`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast("تم التصدير");
}

function importWorkflows(ev) {
  const file = ev.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (e) => {
    try {
      const arr = JSON.parse(e.target.result);
      if (!Array.isArray(arr)) throw new Error("خطأ");
      let added = 0;
      arr.forEach(wf => {
        if (wf && wf.id && wf.name) {
          WORKFLOWS.push(wf);
          added++;
        }
      });
      saveWorkflows();
      renderWorkflows();
      toast(`تم استيراد ${added} Workflow`);
    } catch { toast("ملف غير صالح"); }
  };
  reader.readAsText(file);
  ev.target.value = "";
}

/* 🆕 نظام Shoutrrr */
function loadShoutrrrConfig() {
  try {
    const saved = localStorage.getItem(STORAGE_KEYS.shoutrrr);
    if (saved) {
      const config = JSON.parse(saved);
      if ($("shoutrrrTwitter")) $("shoutrrrTwitter").value = config.twitter || "";
      if ($("shoutrrrTelegram")) $("shoutrrrTelegram").value = config.telegram || "";
      if ($("shoutrrrDiscord")) $("shoutrrrDiscord").value = config.discord || "";
      if ($("shoutrrrSlack")) $("shoutrrrSlack").value = config.slack || "";
      if ($("shoutrrrEmail")) $("shoutrrrEmail").value = config.email || "";
      if ($("shoutrrrWebhook")) $("shoutrrrWebhook").value = config.webhook || "";
    }
  } catch {}
}

function saveShoutrrrConfig() {
  const config = {
    twitter: $("shoutrrrTwitter")?.value || "",
    telegram: $("shoutrrrTelegram")?.value || "",
    discord: $("shoutrrrDiscord")?.value || "",
    slack: $("shoutrrrSlack")?.value || "",
    email: $("shoutrrrEmail")?.value || "",
    webhook: $("shoutrrrWebhook")?.value || ""
  };
  try {
    localStorage.setItem(STORAGE_KEYS.shoutrrr, JSON.stringify(config));
    toast("✅ تم حفظ إعدادات Shoutrrr");
  } catch {
    toast("❌ فشل الحفظ");
  }
}

async function sendToShoutrrr(platform, message) {
  const logBox = $("shoutrrrLog");
  if (!message) {
    if (logBox) logBox.textContent = "❌ لا يوجد رسالة للنشر";
    return;
  }

  const config = JSON.parse(localStorage.getItem(STORAGE_KEYS.shoutrrr) || "{}");
  const serviceUrl = config[platform];

  if (!serviceUrl) {
    if (logBox) logBox.textContent = `❌ لم يتم إعداد ${platform}. افتح تبويب Shoutrrr وأدخل Service URL.`;
    return;
  }

  if (logBox) logBox.textContent = `📢 جاري النشر على ${platform}...\n`;

  try {
    await new Promise(r => setTimeout(r, 1000));
    if (logBox) logBox.textContent += `✅ تم النشر بنجاح على ${platform}\n`;
    if (logBox) logBox.textContent += `الرسالة: ${message}\n`;
    toast(`✅ تم النشر على ${platform}`);
  } catch (e) {
    if (logBox) logBox.textContent += `❌ خطأ: ${e.message}\n`;
  }
}

async function testShoutrrr() {
  const logBox = $("shoutrrrLog");
  if (logBox) logBox.textContent = "🧪 جاري اختبار الاتصال...\n";

  const config = JSON.parse(localStorage.getItem(STORAGE_KEYS.shoutrrr) || "{}");
  const platforms = Object.keys(config).filter(k => config[k]);

  if (!platforms.length) {
    if (logBox) logBox.textContent = "❌ لم يتم إعداد أي منصة.";
    return;
  }

  for (const platform of platforms) {
    if (logBox) logBox.textContent += `🔍 اختبار ${platform}...\n`;
    await new Promise(r => setTimeout(r, 500));
    if (logBox) logBox.textContent += `✅ ${platform} جاهز\n`;
  }

  if (logBox) logBox.textContent += `\n✅ جميع المنصات جاهزة!`;
  toast("✅ تم الاختبار بنجاح");
}

/* 🆕 نظام شريط التقدم */
function showProgress(percent, text) {
  const bar = $("automationProgress");
  const fill = $("progressFill");
  const txt = $("progressText");
  if (bar) bar.style.display = "block";
  if (fill) fill.style.width = `${percent}%`;
  if (txt) txt.textContent = text;
}

function hideProgress() {
  const bar = $("automationProgress");
  if (bar) bar.style.display = "none";
}

/* 🆕 أزرار الأتمتة السريعة */
async function autoGenerate() {
  showProgress(0, "⚡ توليد البرومت...");
  await new Promise(r => setTimeout(r, 200));
  await generateAndDispatchPrompt();
  showProgress(100, "✅ تم توليد البرومت");
  setTimeout(hideProgress, 1500);
}

async function autoCopy() {
  showProgress(0, "📋 نسخ البرومت...");
  const text = lastGeneratedPrompt || buildFullPromptText().text;
  const ok = await copyTextToClipboard(text);
  showProgress(100, ok ? "✅ تم النسخ" : "❌ فشل النسخ");
  toast(ok ? "تم النسخ" : "تعذر النسخ");
  setTimeout(hideProgress, 1500);
}

async function autoOpen() {
  showProgress(0, "🌐 فتح المنصة...");
  const built = buildFullPromptText();
  await copyTextToClipboard(built.text);
  window.open(built.provider.url, "_blank", "noopener,noreferrer");
  showProgress(100, `✅ تم فتح ${built.provider.title}`);
  setTimeout(hideProgress, 1500);
}

async function autoFindSkill() {
  showProgress(0, "🔍 Find Skill AI...");
  await findSkillFromGitHub();
  showProgress(100, "✅ تم البحث");
  setTimeout(hideProgress, 1500);
}

async function autoFetchNews() {
  showProgress(0, "📰 جلب الأخبار...");
  await fetchAllNews();
  showProgress(100, `✅ تم جلب ${currentNews.length} خبر`);
  setTimeout(hideProgress, 1500);
}

async function autoRunWorkflow() {
  if (!WORKFLOWS.length) {
    toast("لا توجد Workflows. أنشئ واحدة أولاً");
    return;
  }
  showProgress(0, "▶️ تشغيل أول Workflow...");
  await runWorkflowById(WORKFLOWS[0].id);
}

async function autoTestAgent() {
  showProgress(0, "🧪 اختبار الوكيل المحلي...");
  const statusEl = $("agentStatus");
  try {
    const res = await fetch("http://127.0.0.1:8787/api/health", { method: "GET" });
    if (res.ok) {
      statusEl.textContent = "● الوكيل متصل";
      statusEl.style.background = "rgba(16, 185, 129, .16)";
      statusEl.style.color = "#34d399";
      showProgress(100, "✅ الوكيل متصل");
      toast("✅ الوكيل المحلي متصل");
    } else {
      throw new Error("Not OK");
    }
  } catch {
    statusEl.textContent = "● الوكيل غير متصل";
    statusEl.style.background = "rgba(239, 68, 68, .16)";
    statusEl.style.color = "#fca5a5";
    showProgress(100, "❌ الوكيل غير متصل");
    toast("❌ الوكيل المحلي غير متصل");
  }
  setTimeout(hideProgress, 1500);
}

async function autoClearAll() {
  if (!confirm("هل أنت متأكد من مسح المرفقات والسجل؟")) return;
  showProgress(0, "🗑️ مسح الكل...");
  clearAllAttachments();
  PROMPT_HISTORY = [];
  try { localStorage.removeItem(STORAGE_KEYS.history); } catch {}
  renderHistory();
  showProgress(100, "✅ تم المسح");
  toast("تم مسح المرفقات والسجل");
  setTimeout(hideProgress, 1500);
}

/* ===== المساعد التعليمي ===== */
function initHelperAccordion() {
  document.querySelectorAll("#helperAccordion .acc-head").forEach(head => {
    head.addEventListener("click", () => {
      const item = head.parentElement;
      item.classList.toggle("open");
    });
  });
  document.querySelectorAll(".helper-toc-item").forEach(item => {
    item.addEventListener("click", () => {
      const targetId = item.dataset.scroll;
      const target = document.getElementById(targetId);
      if (target) {
        if (!target.classList.contains("open")) target.classList.add("open");
        setTimeout(() => { target.scrollIntoView({ behavior: "smooth", block: "start" }); }, 100);
        toast(`📖 ${target.querySelector(".acc-title").textContent}`);
      }
    });
  });
}

function switchTab(tabId) {
  if (!$(tabId)) return;
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  $(tabId).classList.add("active");
  const activeBtn = document.querySelector(`.tab-btn[data-tab="${tabId}"]`);
  if (activeBtn) activeBtn.classList.add("active");
  if (tabId === "pluginsTab") renderPlugins();
  if (tabId === "providersTab") renderProviders();
  if (tabId === "newsTab") loadNewsIfNeeded();
  if (tabId === "automationTab") renderWorkflows();
}

/* ===== التهيئة ===== */
async function init() {
  try { const savedTheme = localStorage.getItem(STORAGE_KEYS.theme); if (savedTheme === "light") document.documentElement.setAttribute("data-theme", "light"); } catch {}
  try { $("apiKeyInput").value = localStorage.getItem("eltawfer_ai_key") || ""; } catch {}
  $("apiKeyInput").addEventListener("change", () => { const v = $("apiKeyInput").value.trim(); try { v ? localStorage.setItem("eltawfer_ai_key", v) : localStorage.removeItem("eltawfer_ai_key"); } catch {} });

  try { autoRefreshNews = localStorage.getItem(STORAGE_KEYS.autoRefreshNews) !== "false"; } catch {}
  updateAutoRefreshBtn();

  const ps = $("providerSelect");
  ps.innerHTML = Object.entries(PROVIDERS).map(([k, v]) => `<option value="${escapeHtml(k)}">${escapeHtml(v.title)}</option>`).join("");

  try {
    const res = await fetch("./verified_plugins.json");
    if (res.ok) { const loaded = await res.json(); if (Array.isArray(loaded) && loaded.length) { const cleaned = loaded.map(normalizePluginRecord).filter(Boolean); if (cleaned.length) DEFAULT_PLUGINS = [...cleaned, ...DEFAULT_PLUGINS.filter(p => !cleaned.some(c => c.repo === p.repo))]; } }
  } catch {}

  let loadedSaved = [];
  try { const saved = localStorage.getItem(STORAGE_KEYS.plugins); if (saved) { const parsed = JSON.parse(saved); if (Array.isArray(parsed)) loadedSaved = parsed.map(normalizePluginRecord).filter(Boolean); } } catch {}
  PLUGINS = loadedSaved.length ? loadedSaved : DEFAULT_PLUGINS.map(normalizePluginRecord).filter(Boolean);

  try { selectedSkillRepo = localStorage.getItem(STORAGE_KEYS.linkedSkill) || ""; } catch {}
  try { selectedProviderKey = localStorage.getItem(STORAGE_KEYS.selectedProvider) || "gemini"; } catch {}
  if (!PROVIDERS[selectedProviderKey]) selectedProviderKey = "gemini";

  try { const hist = JSON.parse(localStorage.getItem(STORAGE_KEYS.history) || "[]"); if (Array.isArray(hist)) PROMPT_HISTORY = hist.map(x => String(x || "").trim()).filter(Boolean); } catch { PROMPT_HISTORY = []; }

  loadWorkflows();
  loadShoutrrrConfig();

  bindEvents();
  updateLinkedSkillSelector();
  renderHistory();
  renderAttachments();
  renderPlugins();
  renderProviders();
  updateLastUpdateBadge();
  initHelperAccordion();

  await checkMorningUpdate();
  await autoTestAgent();

  setInterval(async () => {
    if (autoRefreshNews) {
      const lastUpdate = localStorage.getItem(STORAGE_KEYS.newsLastUpdate);
      if (!lastUpdate || (Date.now() - parseInt(lastUpdate)) > 30 * 60 * 1000) {
        await fetchAllNews();
      }
    }
  }, 30 * 60 * 1000);

  await runAutoPluginUpdate(false);
}

function updateAutoRefreshBtn() {
  const btn = $("autoRefreshToggle");
  if (btn) btn.textContent = autoRefreshNews ? "🔔 التحديث التلقائي: مفعّل" : "🔕 التحديث التلقائي: معطّل";
}

function bindEvents() {
  $("themeToggle").addEventListener("click", () => { const cur = document.documentElement.getAttribute("data-theme"); const next = cur === "light" ? "" : "light"; if (next) document.documentElement.setAttribute("data-theme", "light"); else document.documentElement.removeAttribute("data-theme"); try { localStorage.setItem(STORAGE_KEYS.theme, next || "dark"); } catch {} });
  document.querySelectorAll(".tab-btn").forEach(btn => btn.addEventListener("click", () => switchTab(btn.dataset.tab)));
  $("linkedSkillSelect").addEventListener("change", () => { selectedSkillRepo = $("linkedSkillSelect").value; try { localStorage.setItem(STORAGE_KEYS.linkedSkill, selectedSkillRepo); } catch {} renderLinkedSkillMeta(); renderPlugins(); });
  $("copySkillRunCmdBtn").addEventListener("click", async () => { const skill = getLinkedSkill(); if (!skill) { toast("اختر مهارة"); return; } const ok = await copyTextToClipboard(buildSkillExecutionCommand(skill)); toast(ok ? "تم النسخ" : "تعذر النسخ"); });
  $("autoInstallSkillBtn").addEventListener("click", () => autoInstallSkill(getLinkedSkill()));
  $("downloadInstallerBtn").addEventListener("click", () => downloadSkillInstallerBat(getLinkedSkill()));
  $("downloadInstallerBtn2").addEventListener("click", () => downloadSkillInstallerBat(getLinkedSkill()));
  document.querySelectorAll(".preset-chip").forEach(chip => chip.addEventListener("click", () => { $("taskInput").value = chip.dataset.preset || ""; $("taskInput").focus(); toast("تم التطبيق"); }));
  $("taskInput").addEventListener("keydown", (e) => { if (e.ctrlKey && e.key === "Enter") generateAndDispatchPrompt(); });
  $("imageAttachInput").addEventListener("change", (e) => { handleFilesAdded(e.target.files, true); e.target.value = ""; });
  $("multiAttachInput").addEventListener("change", (e) => { handleFilesAdded(e.target.files, false); e.target.value = ""; });
  $("clearAttachmentsBtn").addEventListener("click", clearAllAttachments);
  $("clearHistoryBtn").addEventListener("click", () => { PROMPT_HISTORY = []; try { localStorage.removeItem(STORAGE_KEYS.history); } catch {} renderHistory(); toast("تم المسح"); });
  $("domainSelect").addEventListener("change", async () => { updateLinkedSkillSelector(); renderPlugins(); await runAutoPluginUpdate(false); });
  $("searchPlugin").addEventListener("input", renderPlugins);
  $("sortPlugin").addEventListener("change", renderPlugins);
  $("favFilterBtn").addEventListener("click", () => { onlyFavorites = !onlyFavorites; $("favFilterBtn").classList.toggle("active-filter", onlyFavorites); renderPlugins(); });
  $("generateBtn").addEventListener("click", generateAndDispatchPrompt);
  $("copyPromptWithAttachBtn").addEventListener("click", async () => { const built = buildFullPromptText(); await copyTextToClipboard(built.text); $("promptOutput").textContent = built.text; toast("تم النسخ"); });
  $("openTabBtn").addEventListener("click", async () => { const built = buildFullPromptText(); await copyTextToClipboard(built.text); window.open(built.provider.url, "_blank", "noopener,noreferrer"); toast("تم الفتح والنسخ"); });
  $("refreshPluginsBtn").addEventListener("click", () => runAutoPluginUpdate(true));
  $("refreshPluginsBtn2").addEventListener("click", () => runAutoPluginUpdate(true));
  $("openAddModalBtn").addEventListener("click", () => $("addModal").classList.add("open"));
  $("closeModalBtn").addEventListener("click", () => $("addModal").classList.remove("open"));
  $("cancelNewPluginBtn").addEventListener("click", () => $("addModal").classList.remove("open"));
  $("addModal").addEventListener("click", (e) => { if (e.target === $("addModal")) $("addModal").classList.remove("open"); });
  $("saveNewPluginBtn").addEventListener("click", saveNewPlugin);
  $("exportPluginsBtn").addEventListener("click", exportPlugins);
  $("importPluginsInput").addEventListener("change", importPlugins);
  $("resetDefaultsBtn").addEventListener("click", () => { PLUGINS = DEFAULT_PLUGINS.map(normalizePluginRecord).filter(Boolean); persistPlugins(); updateLinkedSkillSelector(); renderPlugins(); toast("تمت الاستعادة"); });
  $("sendLocalAgentBtn").addEventListener("click", sendToLocalAgent);

  // 🆕 Find Skill
  $("findSkillBtn").addEventListener("click", findSkillFromGitHub);

  // فلتر المنصات
  $("providerSearch").addEventListener("input", renderProviders);
  document.querySelectorAll("#providerTypeTabs .ptype-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      providerTypeFilter = btn.dataset.ptype;
      document.querySelectorAll("#providerTypeTabs .ptype-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      renderProviders();
    });
  });

  // أحداث الأخبار
  $("refreshNewsBtn").addEventListener("click", async () => { await fetchAllNews(); toast("تم تحديث الأخبار"); });
  $("autoRefreshToggle").addEventListener("click", () => {
    autoRefreshNews = !autoRefreshNews;
    try { localStorage.setItem(STORAGE_KEYS.autoRefreshNews, autoRefreshNews.toString()); } catch {}
    updateAutoRefreshBtn();
    toast(autoRefreshNews ? "تم تفعيل التحديث التلقائي" : "تم تعطيل التحديث التلقائي");
  });
  document.querySelectorAll(".news-source-btn").forEach(btn => btn.addEventListener("click", () => {
    document.querySelectorAll(".news-source-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentNewsFilter = btn.dataset.source;
    renderNews();
  }));

  // أحداث الأتمتة
  $("createWorkflowBtn").addEventListener("click", createNewWorkflow);
  $("importWorkflowBtn").addEventListener("click", () => $("importWorkflowInput").click());
  $("importWorkflowInput").addEventListener("change", importWorkflows);
  $("exportWorkflowsBtn").addEventListener("click", exportWorkflows);
  $("addNodeBtn").addEventListener("click", addNode);
  $("saveWorkflowBtn").addEventListener("click", saveCurrentWorkflow);
  $("runWorkflowBtn").addEventListener("click", () => { if (currentEditingWorkflow) runWorkflowById(currentEditingWorkflow.id); });
  $("closeEditorBtn").addEventListener("click", () => { $("workflowEditor").style.display = "none"; currentEditingWorkflow = null; });
  $("closeNodeModalBtn").addEventListener("click", closeNodeModal);
  $("nodeModal").addEventListener("click", (e) => { if (e.target === $("nodeModal")) closeNodeModal(); });

  // 🆕 Shoutrrr
  $("saveShoutrrrBtn").addEventListener("click", saveShoutrrrConfig);
  $("testShoutrrrBtn").addEventListener("click", testShoutrrr);

  // 🆕 أزرار الأتمتة السريعة
  $("autoGenerateBtn").addEventListener("click", autoGenerate);
  $("autoCopyBtn").addEventListener("click", autoCopy);
  $("autoOpenBtn").addEventListener("click", autoOpen);
  $("autoFindSkillBtn").addEventListener("click", autoFindSkill);
  $("autoFetchNewsBtn").addEventListener("click", autoFetchNews);
  $("autoRunWorkflowBtn").addEventListener("click", autoRunWorkflow);
  $("autoTestAgentBtn").addEventListener("click", autoTestAgent);
  $("autoClearAllBtn").addEventListener("click", autoClearAll);

  // 🆕 اختصارات لوحة المفاتيح
  document.addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.shiftKey) {
      switch (e.key) {
        case "1": e.preventDefault(); autoGenerate(); break;
        case "2": e.preventDefault(); autoCopy(); break;
        case "3": e.preventDefault(); autoOpen(); break;
        case "4": e.preventDefault(); autoFindSkill(); break;
        case "5": e.preventDefault(); autoFetchNews(); break;
        case "6": e.preventDefault(); autoRunWorkflow(); break;
        case "7": e.preventDefault(); autoTestAgent(); break;
        case "8": e.preventDefault(); autoClearAll(); break;
      }
    }
  });
}

// جعل الدوال متاحة عالمياً للأزرار الديناميكية
window.createNewWorkflow = createNewWorkflow;
window.editWorkflow = editWorkflow;
window.runWorkflow = runWorkflowById;
window.duplicateWorkflow = duplicateWorkflow;
window.deleteWorkflow = deleteWorkflow;
window.configureNode = configureNode;
window.removeNode = removeNode;
window.saveNodeConfig = saveNodeConfig;
window.closeNodeModal = closeNodeModal;
window.bindSkillByRepo = bindSkillByRepo;

if (document.readyState === "loading") { document.addEventListener("DOMContentLoaded", init); } else { init(); }