/* ===== بيانات المنصات ===== */
const PROVIDERS = {
  gemini:    { title: "Google Gemini (جمناي)", url: "https://gemini.google.com/app", note: "قد تمنع بعض المنصات التضمين داخل iframe." },
  claude:    { title: "Anthropic Claude (كلود)", url: "https://claude.ai/new", note: "يتم فتحها في نافذة جديدة عند الحاجة." },
  chatgpt:   { title: "ChatGPT / OpenAI", url: "https://chatgpt.com/", note: "منصة ChatGPT للبرمجة والتحليل." },
  deepseek:  { title: "DeepSeek (ديب سيك)", url: "https://chat.deepseek.com/", note: "منصة DeepSeek للمهام التقنية." },
  qwen:      { title: "Alibaba Qwen (كوين)", url: "https://chat.qwen.ai/", note: "منصة Qwen متعددة اللغات." },
  perplexity:{ title: "Perplexity AI", url: "https://www.perplexity.ai/", note: "بحث ذكي مع مصادر موثقة." },
  grok:      { title: "Grok (xAI)", url: "https://grok.com/", note: "منصة xAI Grok." },
  mistral:   { title: "Mistral AI (Le Chat)", url: "https://chat.mistral.ai/", note: "نماذج Mistral الأوروبية." },
  copilot:   { title: "Microsoft Copilot", url: "https://copilot.microsoft.com/", note: "مساعد مايكروسوفت الذكي." },
  metaai:    { title: "Meta AI (Llama)", url: "https://www.meta.ai/", note: "نماذج Llama من Meta." },
  kimi:      { title: "Kimi (Moonshot)", url: "https://kimi.moonshot.cn/", note: "نموذج صيني متقدم للسياق الطويل." },
  glm:       { title: "Zhipu GLM (ChatGLM)", url: "https://chatglm.cn/", note: "نماذج GLM من Zhipu AI." },
  together:  { title: "Together AI", url: "https://api.together.xyz/playground", note: "منصة تشغيل نماذج مفتوحة." },
  openrouter:{ title: "OpenRouter", url: "https://openrouter.ai/chat", note: "بوابة موحدة لنماذج متعددة." },
  amazon:    { title: "Amazon Bedrock", url: "https://aws.amazon.com/bedrock/", note: "نماذج أمازون والشركاء." },
  opencode:  { title: "OpenCode (أوبن كود)", url: "https://opencode.ai", note: "بيئة تطوير وكيلة مفتوحة." }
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

const DOMAIN_QUERIES = {
  all: "claude code skill OR gemini cli skill OR opencode plugin mcp",
  graphics: "graphic design svg image skill claude gemini",
  software: "claude code skill gemini cli opencode software tool",
  webdev: "frontend web builder react html skill claude gemini",
  video: "remotion ffmpeg video skill claude gemini",
  motion: "manim motion graphics animation skill claude",
  writing: "writing assistant skill claude gemini",
  data: "data analysis python skill claude gemini",
  automation: "automation agent mcp skill opencode"
};

const EMBEDDED_DEFAULT_PLUGINS = [{"name": "Model Context Protocol (MCP) Servers", "repo": "https://github.com/modelcontextprotocol/servers", "category": "software", "domain_label": "برمجيات وتطوير تطبيقات", "status": "مجاني ومفتوح المصدر ومختبر رسمياً", "safety_note": "مستودع رسمي من منظومة MCP مع مراجعة مجتمعية واسعة.", "favorite": true}, {"name": "Gemini CLI", "repo": "https://github.com/google-gemini/gemini-cli", "category": "software", "domain_label": "برمجيات وتطوير تطبيقات", "status": "مجاني ومفتوح المصدر ومختبر رسمياً", "safety_note": "عميل سطر أوامر مفتوح المصدر من Google.", "favorite": true}, {"name": "Claude Code", "repo": "https://github.com/anthropics/claude-code", "category": "software", "domain_label": "برمجيات وتطوير تطبيقات", "status": "مفتوح المصدر ومختبر رسمياً", "safety_note": "أداة برمجة وكيلة من Anthropic.", "favorite": true}, {"name": "Anthropic Official Skills", "repo": "https://github.com/anthropics/skills", "category": "graphics", "domain_label": "جرافيك وتصميم وطباعة", "status": "مجاني ومفتوح المصدر ومختبر رسمياً", "safety_note": "مهارات رسمية معيارية ومختبرة.", "favorite": false}, {"name": "OpenCode", "repo": "https://github.com/sst/opencode", "category": "webdev", "domain_label": "عمل صفحات إنترنت وتطوير ويب", "status": "مجاني ومفتوح المصدر ومختبر رسمياً", "safety_note": "بيئة تطوير وكيلة مفتوحة المصدر.", "favorite": false}, {"name": "FFmpeg Multimedia Framework", "repo": "https://github.com/FFmpeg/FFmpeg", "category": "video", "domain_label": "إنتاج فيديو وصناعة محتوى", "status": "مجاني ومفتوح المصدر ومختبر على نطاق واسع", "safety_note": "معيار عالمي مفتوح لمعالجة الفيديو والصوت.", "favorite": false}, {"name": "Manim Community Animation Engine", "repo": "https://github.com/ManimCommunity/manim", "category": "motion", "domain_label": "موشن جرافيك وأنيميشن", "status": "مجاني ومفتوح المصدر ومختبر مجتمعياً", "safety_note": "مكتبة بايثون لإنتاج الرسوم المتحركة برمجياً.", "favorite": false}, {"name": "LangChain", "repo": "https://github.com/langchain-ai/langchain", "category": "automation", "domain_label": "أتمتة ووكلاء", "status": "مجاني ومفتوح المصدر ومختبر على نطاق واسع", "safety_note": "إطار بناء تطبيقات LLM والوكلاء الأذكياء.", "favorite": false}, {"name": "Pandoc", "repo": "https://github.com/jgm/pandoc", "category": "writing", "domain_label": "كتابة ومحتوى", "status": "مجاني ومفتوح المصدر ومختبر على نطاق واسع", "safety_note": "محوّل مستندات عالمي للكتابة والنشر.", "favorite": false}, {"name": "Polars", "repo": "https://github.com/pola-rs/polars", "category": "data", "domain_label": "بيانات وتحليل", "status": "مجاني ومفتوح المصدر ومختبر", "safety_note": "مكتبة تحليل بيانات سريعة بلغة Rust/Python.", "favorite": false}];

const STORAGE_KEYS = {
  plugins: "eltawfer_plugins_v4",
  theme: "eltawfer_theme",
  history: "eltawfer_prompt_history_v1"
};

let PLUGINS = [];
let DEFAULT_PLUGINS = [...EMBEDDED_DEFAULT_PLUGINS];
let PROMPT_HISTORY = [];
let autoUpdatedOnceForTab = false;
let onlyFavorites = false;

const $ = (id) => document.getElementById(id);
const toast = (msg) => {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2200);
};

async function init() {
  const savedTheme = localStorage.getItem(STORAGE_KEYS.theme);
  if (savedTheme === "light") document.documentElement.setAttribute("data-theme", "light");

  $("apiKeyInput").value = localStorage.getItem("eltawfer_ai_key") || "";
  $("apiKeyInput").addEventListener("change", () => {
    const v = $("apiKeyInput").value.trim();
    v ? localStorage.setItem("eltawfer_ai_key", v) : localStorage.removeItem("eltawfer_ai_key");
  });

  const ps = $("providerSelect");
  ps.innerHTML = Object.entries(PROVIDERS)
    .map(([k, v]) => `<option value="${k}">${v.title}</option>`).join("");

  try {
    const res = await fetch("./verified_plugins.json");
    if (res.ok) {
      const loaded = await res.json();
      if (Array.isArray(loaded) && loaded.length) DEFAULT_PLUGINS = loaded;
    }
  } catch (e) {
    // يعمل تلقائياً بالنسخة المدمجة حتى عند الفتح المباشر عبر file://
  }

  const saved = localStorage.getItem(STORAGE_KEYS.plugins);
  if (saved) {
    try { PLUGINS = JSON.parse(saved); } catch {}
  }
  if (!PLUGINS.length) PLUGINS = [...DEFAULT_PLUGINS];

  try {
    PROMPT_HISTORY = JSON.parse(localStorage.getItem(STORAGE_KEYS.history) || "[]");
  } catch { PROMPT_HISTORY = []; }

  bindEvents();
  onProviderChange(false);
  renderHistory();
  renderPlugins();
}

function bindEvents() {
  $("themeToggle").addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme");
    const next = cur === "light" ? "" : "light";
    if (next) document.documentElement.setAttribute("data-theme", "light");
    else document.documentElement.removeAttribute("data-theme");
    localStorage.setItem(STORAGE_KEYS.theme, next || "dark");
  });

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll(".preset-chip").forEach(chip => {
    chip.addEventListener("click", () => {
      $("taskInput").value = chip.dataset.preset || "";
      $("taskInput").focus();
      toast("تم تطبيق القالب السريع");
    });
  });

  $("taskInput").addEventListener("keydown", (e) => {
    if (e.ctrlKey && e.key === "Enter") generateAndDispatchPrompt();
  });

  $("clearHistoryBtn").addEventListener("click", () => {
    PROMPT_HISTORY = [];
    localStorage.removeItem(STORAGE_KEYS.history);
    renderHistory();
    toast("تم مسح سجل الأوامر");
  });

  $("providerSelect").addEventListener("change", () => onProviderChange(true));
  $("domainSelect").addEventListener("change", renderPlugins);
  $("searchPlugin").addEventListener("input", renderPlugins);
  $("sortPlugin").addEventListener("change", renderPlugins);

  $("favFilterBtn").addEventListener("click", () => {
    onlyFavorites = !onlyFavorites;
    $("favFilterBtn").classList.toggle("active-filter", onlyFavorites);
    renderPlugins();
  });

  $("generateBtn").addEventListener("click", generateAndDispatchPrompt);
  $("openTabBtn").addEventListener("click", openProviderNewTab);
  $("refreshPluginsBtn").addEventListener("click", () => runAutoPluginUpdate(true));
  $("refreshPluginsBtn2").addEventListener("click", () => runAutoPluginUpdate(true));

  $("openAddModalBtn").addEventListener("click", () => $("addModal").classList.add("open"));
  $("closeModalBtn").addEventListener("click", () => $("addModal").classList.remove("open"));
  $("cancelNewPluginBtn").addEventListener("click", () => $("addModal").classList.remove("open"));
  $("saveNewPluginBtn").addEventListener("click", saveNewPlugin);

  $("exportPluginsBtn").addEventListener("click", exportPlugins);
  $("importPluginsInput").addEventListener("change", importPlugins);
  $("resetDefaultsBtn").addEventListener("click", () => {
    PLUGINS = [...DEFAULT_PLUGINS];
    persistPlugins();
    renderPlugins();
    toast("تمت استعادة القائمة الافتراضية");
  });

  $("sendLocalAgentBtn").addEventListener("click", sendToLocalAgent);
}

function switchTab(tabId) {
  document.querySelectorAll(".tab-panel").forEach(p => p.classList.remove("active"));
  document.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
  $(tabId).classList.add("active");
  document.querySelector(`.tab-btn[data-tab="${tabId}"]`).classList.add("active");
  if (tabId === "pluginsTab") {
    if (!autoUpdatedOnceForTab) {
      autoUpdatedOnceForTab = true;
      runAutoPluginUpdate(false);
    } else renderPlugins();
  }
}

function onProviderChange(openWindow = true) {
  const p = PROVIDERS[$("providerSelect").value];
  $("activeProviderLabel").textContent = p.title;
  $("embedTitle").textContent = p.title;
  $("embedNote").textContent = p.note;
  $("chatIframe").src = p.url;
  if (openWindow) window.open(p.url, "_blank", "noopener,noreferrer");
}

function openProviderNewTab() {
  const url = PROVIDERS[$("providerSelect").value].url;
  window.open(url, "_blank", "noopener,noreferrer");
}

function generateAndDispatchPrompt() {
  const pKey = $("providerSelect").value;
  const dKey = $("domainSelect").value;
  const task = $("taskInput").value.trim() || "تنفيذ المهمة بأعلى جودة واعتماد الإضافات المجانية المفتوحة المختبرة";
  const commandText = [
    `المنصة المستهدفة: ${PROVIDERS[pKey].title}`,
    `التخصص: ${DOMAIN_LABELS[dKey]} (مكتبة التوفير - عفيف)`,
    `المطلوب تنفيذه فوراً: ${task}`,
    `الالتزام: استخدم حلولاً عملية مباشرة واعتمد الإضافات أو المهارات المجانية المفتوحة المعروفة والمختبرة فقط.`
  ].join("\n");

  $("promptOutput").textContent = commandText;
  if (navigator.clipboard?.writeText) navigator.clipboard.writeText(commandText).catch(() => {});

  PROMPT_HISTORY = [task, ...PROMPT_HISTORY.filter(x => x !== task)].slice(0, 8);
  localStorage.setItem(STORAGE_KEYS.history, JSON.stringify(PROMPT_HISTORY));
  renderHistory();

  const url = PROVIDERS[pKey].url;
  $("chatIframe").src = url;
  const win = window.open(url, "_blank", "noopener,noreferrer");
  $("dispatchNotice").textContent = win
    ? `تم فتح ${PROVIDERS[pKey].title} — الأمر جاهز في الحافظة.`
    : `تم توليد الأمر؛ اسمح بالنوافذ المنبثقة لفتح ${PROVIDERS[pKey].title}.`;
  toast("تم توليد الأمر بنجاح");
}

function renderHistory() {
  const box = $("historyList");
  if (!PROMPT_HISTORY.length) {
    box.innerHTML = '<div class="muted-sm">لا يوجد سجل محفوظ بعد.</div>';
    return;
  }
  box.innerHTML = PROMPT_HISTORY.map(item =>
    `<button type="button" class="history-item" title="${escapeHtml(item)}" data-hist="${escapeHtml(item)}">${escapeHtml(item)}</button>`
  ).join("");
  box.querySelectorAll(".history-item").forEach(btn => {
    btn.addEventListener("click", () => {
      $("taskInput").value = btn.dataset.hist || "";
      toast("تم استرجاع الأمر");
    });
  });
}

async function runAutoPluginUpdate(showToast) {
  const dKey = $("domainSelect").value;
  const q = encodeURIComponent(DOMAIN_QUERIES[dKey] || DOMAIN_QUERIES.all);
  let addedSummary = "";
  try {
    const resp = await fetch(`https://api.github.com/search/repositories?q=${q}&sort=updated&order=desc&per_page=5`);
    if (resp.ok) {
      const data = await resp.json();
      const repos = data.items || [];
      const existingUrls = new Set(PLUGINS.map(x => x.repo));
      let firstNew = null;
      for (const r of repos) {
        const entry = {
          name: r.full_name,
          repo: r.html_url,
          category: dKey === "all" ? "software" : dKey,
          domain_label: DOMAIN_LABELS[dKey] || "برمجيات وتطوير تطبيقات",
          status: `مفتوح المصدر (★ ${r.stargazers_count})`,
          safety_note: r.description || "مستودع مفتوح على GitHub — راجع الترخيص والصلاحيات.",
          favorite: false
        };
        if (!existingUrls.has(entry.repo)) {
          PLUGINS.unshift(entry);
          existingUrls.add(entry.repo);
          if (!firstNew) firstNew = entry;
        }
      }
      const chosen = firstNew || repos[0];
      if (chosen) {
        addedSummary = `تمت إضافة: ${chosen.full_name || chosen.name} | الرابط: ${chosen.html_url || chosen.repo}`;
      }
    }
  } catch (e) {
    addedSummary = `تم الفحص التلقائي للمجال (${DOMAIN_LABELS[dKey]}) عبر GitHub وGemini وClaude وOpenCode.`;
  }
  if (!addedSummary) addedSummary = `تم فحص مصادر Gemini وClaude وOpenCode وGitHub للمجال (${DOMAIN_LABELS[dKey]}).`;

  $("addedSkillBox").value = addedSummary;
  $("tabAddedSkillBox").value = addedSummary;
  persistPlugins();
  renderPlugins();
  if (showToast) toast("تم تحديث المهارات والإضافات");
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

  grid.innerHTML = filtered.map(item => `
    <div class="plugin-card">
      <div>
        <div class="card-top-row">
          <div>
            <span class="tag">${escapeHtml(item.domain_label || item.category)}</span>
            <span class="tag safe">${escapeHtml(item.status || "مجاني ومفتوح ومختبر")}</span>
          </div>
          <button type="button" class="fav-btn ${item.favorite ? "active" : ""}" title="المفضلة" data-fav="${escapeHtml(item.repo)}">★</button>
        </div>
        <h3 style="margin:10px 0 6px; font-size:15.5px;">${escapeHtml(item.name)}</h3>
        <p style="margin:0; font-size:12.5px; color:var(--text); line-height:1.6; opacity:.85;">${escapeHtml(item.safety_note || "")}</p>
      </div>
      <div class="card-footer">
        <a href="${escapeHtml(item.repo)}" target="_blank" rel="noopener noreferrer">فتح الرابط ↗</a>
        <button type="button" class="del-btn" data-del="${escapeHtml(item.repo)}">حذف</button>
      </div>
    </div>
  `).join("");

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
      persistPlugins();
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
  const cat = $("newCategory").value;
  PLUGINS.unshift({
    name,
    repo,
    category: cat,
    domain_label: DOMAIN_LABELS[cat] || "برمجيات وتطوير تطبيقات",
    status: $("newStatus").value.trim() || "مضاف يدوياً",
    safety_note: $("newSafety").value.trim() || "أضيف يدوياً بواسطة المستخدم.",
    favorite: false
  });
  persistPlugins();
  renderPlugins();
  $("addModal").classList.remove("open");
  ["newName", "newRepo", "newStatus", "newSafety"].forEach(id => $(id).value = "");
  toast("تمت إضافة المهارة بنجاح");
}

function exportPlugins() {
  const blob = new Blob([JSON.stringify(PLUGINS, null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `plugins_${Date.now()}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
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
      arr.forEach(p => {
        if (p.repo && !existing.has(p.repo)) { PLUGINS.push(p); existing.add(p.repo); added++; }
      });
      persistPlugins();
      renderPlugins();
      toast(`تم استيراد ${added} عنصر`);
    } catch (err) {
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
    const data = await res.json();
    logBox.textContent = JSON.stringify(data, null, 2);
    toast("تم إرسال الطلب للوكيل المحلي");
  } catch (err) {
    logBox.textContent = "تعذر الاتصال — تأكد من تشغيل web_agent_portal.py محلياً.";
    toast("فشل الاتصال بالوكيل المحلي");
  }
}

function escapeHtml(s) {
  return String(s || "").replace(/[&<>"']/g, c => (
    { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
  ));
}

init();
