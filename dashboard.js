/* برنامج محمد للبرمجيات — مكتبة التوفير AI Pro
   مساحة العمل الموحدة: المخطِّط (Planner) + مركز المشاريع + النسخ الاحتياطي + إعداد الخادم.
   المخطِّط المحلي يعتمد على قواعد كلمات واضحة؛ لا يُرسل نص المهمة إلى أي جهة إلا إذا فعّلت "تحليل بالخادم" يدوياً. */
(() => {
  'use strict';
  const $ = (id) => document.getElementById(id);
  const KEYS = { projects: 'eltawfer_projects_v1', backend: 'eltawfer_backend_url_v1' };
  const MAX_ITEM_CHARS = 20000, MAX_ITEMS = 200, MAX_PROJECTS = 100;

  /* ---------- أدوات مساعدة ---------- */
  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  }
  const norm = (s) => String(s || '').toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
  function hasWord(text, word) {
    const w = norm(word);
    if (!w) return false;
    if (/^[a-z0-9 .+-]+$/.test(w)) {
      const esc = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp('(^|[^a-z0-9])' + esc + '([^a-z0-9]|$)').test(text);
    }
    return text.includes(w);
  }
  const lsGet = (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : v; } catch (_) { return d; } };
  const lsSet = (k, v) => { try { localStorage.setItem(k, v); return true; } catch (_) { return false; } };
  const uid = (p) => `${p}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
  const say = (m) => (typeof toast === 'function' ? toast(m) : undefined);
  const copy = async (t) => (typeof copyTextToClipboard === 'function' ? copyTextToClipboard(t) : false);

  /* ---------- قواعد تحديد المجال ---------- */
  const RULES = [
    { domain: 'graphics', words: ['تصميم','صمم','صوره','صور','بوستر','شعار','لوجو','اعلان','جرافيك','طباعه','غلاف','فلاير','بروشور','هويه بصريه'] },
    { domain: 'video', words: ['فيديو','مونتاج','سيناريو','ريلز','يوتيوب','مقطع'] },
    { domain: 'video', provider: 'elevenlabs', words: ['تعليق صوتي','دبلجه','موسيقي','اغنيه','تحويل النص الي كلام'] },
    { domain: 'motion', words: ['موشن','انيميشن','تحريك','3d','ثلاثي الابعاد','مجسم'] },
    { domain: 'webdev', words: ['موقع','صفحه ويب','صفحه هبوط','html','css','javascript','متجر الكتروني'] },
    { domain: 'software', words: ['برنامج','تطبيق','كود','برمجه','سكربت','سكريبت','python','api','اختبار برمجي'] },
    { domain: 'data', words: ['بيانات','تحليل','excel','اكسل','احصاء','جدول','تقرير','تقارير','استبيان'] },
    { domain: 'writing', words: ['مقال','محتوي','كتابه','تلخيص','ترجمه','سيره ذاتيه','خطاب','بحث','مراجع','مصادر'] },
    { domain: 'automation', words: ['اتمته','workflow','سير عمل','وكيل','agent','تلقائي','جدوله','تصفح','سحب بيانات','افتح الموقع','استخرج من موقع'] },
    { domain: 'social', words: ['انشر','نشر','تويتر','لينكدان','انستقرام','تيك توك','منشور','حمله اعلانيه'] }
  ];
  const LABELS = () => (typeof REGISTRY !== 'undefined' ? REGISTRY.domainLabels : { all: 'عام' });

  /* ---------- المخطِّط (دالة نقية قابلة للاختبار) ---------- */
  function planTask(taskRaw, serverHint) {
    const task = String(taskRaw || '').trim();
    const text = norm(task);
    const scores = new Map();
    const overrideHits = {}, overrides = {}, plainHits = {};
    for (const rule of RULES) {
      const raw = rule.words.filter(w => hasWord(text, w)).length;
      if (!raw) continue;
      const hits = rule.provider ? raw * 2 : raw; // القواعد المتخصصة (مثل الصوت) أقوى من الكلمات العامة
      scores.set(rule.domain, (scores.get(rule.domain) || 0) + hits);
      if (rule.provider) { overrides[rule.domain] = rule.provider; overrideHits[rule.domain] = (overrideHits[rule.domain] || 0) + hits; }
      else plainHits[rule.domain] = (plainHits[rule.domain] || 0) + hits;
    }
    let ranked = [...scores.entries()].sort((a, b) => b[1] - a[1]);
    let domain = ranked.length ? ranked[0][0] : 'all';
    if (serverHint && LABELS()[serverHint]) domain = serverHint;
    const topScore = scores.get(domain) || 0;
    const confidence = topScore >= 2 ? 'high' : topScore === 1 ? 'medium' : 'low';
    const domains = ranked.map(r => r[0]);
    if (!domains.includes(domain) && domain !== 'all') domains.unshift(domain);

    const reg = typeof REGISTRY !== 'undefined' ? REGISTRY : { skills: [], tools: [], domainProvider: {}, statusLabels: {} };
    const useOverride = overrides[domain] && (overrideHits[domain] || 0) > 0 && !(plainHits[domain] || 0);
    const providerKey = (useOverride ? overrides[domain] : null) || reg.domainProvider[domain] || 'chatgpt';

    const skills = reg.skills.map(s => {
      const kw = s.keywords.filter(k => hasWord(text, k)).length;
      const dm = s.domains.some(d => domains.includes(d)) ? 2 : 0;
      return { skill: s, score: kw + dm, kw };
    }).filter(x => x.score > 0 && (x.kw > 0 || x.skill.domains.includes(domain)))
      .sort((a, b) => b.score - a.score).slice(0, 3).map(x => x.skill);

    const tools = reg.tools.filter(t => {
      if (t.domains.includes('*')) return t.status === 'ready';
      return t.keywords.some(k => hasWord(text, k));
    });

    const steps = [];
    steps.push({ id: 'analyze', title: 'تحليل الطلب', kind: 'done',
      detail: `المجال: ${LABELS()[domain] || 'عام'} — الثقة: ${ { high: 'عالية', medium: 'متوسطة', low: 'منخفضة (مهمة عامة)' }[confidence] }.` });
    steps.push({ id: 'skills', title: 'ترشيح المهارات', kind: 'done',
      detail: skills.length ? skills.map(s => s.name).join('، ') : 'لا مهارة تخصصية مطابقة؛ سيُستخدم برومت عام.' });
    steps.push({ id: 'build', title: 'بناء البرومت بتعليمات المهارات', kind: 'auto' });
    steps.push({ id: 'copy', title: 'نسخ البرومت إلى الحافظة', kind: 'auto' });
    steps.push({ id: 'open', title: 'فتح المنصة المقترحة ولصق البرومت', kind: 'manual', action: 'open' });
    for (const t of tools) {
      if (t.status === 'ready') continue;
      if (t.id === 'ego_browser') steps.push({ id: 'tool_' + t.id, title: 'ربط ego-browser (اختياري)', kind: 'manual', action: 'ego', tool: t,
        detail: 'ينسخ أمر الربط لتلصقه في وكيل لديه صلاحية تشغيل الأوامر؛ لا يُنفَّذ شيء من الصفحة.' });
      else if (t.status === 'needs-backend') steps.push({ id: 'tool_' + t.id, title: `${t.name}`, kind: 'blocked', tool: t,
        detail: 'غير متاح قبل إعداد الخادم الخلفي وتسجيل الدخول.' });
      else steps.push({ id: 'tool_' + t.id, title: `${t.name}`, kind: 'blocked', tool: t,
        detail: 'أداة تُثبَّت وتُشغَّل على جهازك؛ راجع قسم المهارات والأدوات لأمر التثبيت.' });
    }
    steps.push({ id: 'save', title: 'حفظ الخطة والبرومت في مشروع', kind: 'manual', action: 'save' });
    return { task, domain, domains, confidence, providerKey, skills, tools, steps };
  }

  function composePrompt(plan) {
    const provider = (typeof PROVIDERS !== 'undefined' && PROVIDERS[plan.providerKey]) || { title: plan.providerKey };
    const en = typeof convertRequestToEnglish === 'function' ? convertRequestToEnglish(plan.task) : plan.task;
    const lines = [
      `Target Platform: ${provider.title}`,
      `Domain: ${plan.domain}`,
      `Task (English): ${en}`,
      `Source Arabic: ${plan.task}`
    ];
    if (plan.skills.length) {
      lines.push('--- SPECIALIZED INSTRUCTIONS (from selected skills) ---');
      plan.skills.forEach(s => lines.push(`[${s.name}] ${s.instructions}`));
    }
    lines.push('--- WORKING RULES ---',
      'State your assumptions first, then give a short plan, then deliver the result. Do not invent facts or sources; say when you are unsure.',
      'Output Language Rule: ALWAYS respond in clear, natural Arabic.');
    return lines.join('\n');
  }

  function buildEgoBrowserPrompt(providerKey) {
    const p = (typeof PROVIDERS !== 'undefined' && PROVIDERS[providerKey]) || { title: providerKey || 'النموذج' };
    return [
      `المطلوب: ربط المتصفح ego-browser بهذه المحادثة (${p.title}) لتتمكن من تصفح الويب نيابةً عني.`,
      '',
      'قواعد صارمة: لا تُثبّت ولا تنفّذ أي شيء بصمت. اشرح كل أمر قبل تشغيله وانتظر موافقتي على أي تثبيت أو تعديل. لا ترسل بياناتي أو ملفاتي لأي جهة.',
      '',
      'الخطوات:',
      '1) افحص التوفر: شغّل `ego-browser --version` (على ويندوز يمكن استخدام `where ego-browser`، وعلى لينكس/ماك `which ego-browser`).',
      '2) إن كان متوفراً: اقرأ دليل الاستخدام والمهارة بتشغيل `ego-browser skill`، وإن لم يوجد هذا الأمر في إصدارك فجرّب `ego-browser --help` وأخبرني بما ظهر. اعتمد على مخرجات الدليل فقط في أوامر التشغيل.',
      '3) اختبر الاتصال باختبار قراءة فقط: افتح صفحة عامة مثل https://example.com وأعد لي عنوانها. أخبرني بالنتيجة بوضوح: نجح / فشل + السبب.',
      '4) إن لم يكن ego-browser مثبتاً أو لم يكتمل إعداده الأولي: توقف ولا تحاول التثبيت بنفسك. أعطني خطوات التثبيت من وثائق ego(lite) الرسمية، واطلب مني إكمال الإعداد الأولي، ثم سأخبرك لتعيد الفحص.',
      '5) بعد نجاح الاختبار: لخّص الأوامر المتاحة وما ستستطيع فعله، وانتظر مهمتي.',
      '',
      'ملاحظة: هذا الأمر يتطلب أن تعمل كوكيل لديه صلاحية تشغيل الأوامر على جهازي (مثل Claude Code أو Gemini CLI). إن كنت محادثة ويب بلا هذه الصلاحية فأخبرني بذلك ولا تتظاهر بالتنفيذ.'
    ].join('\n');
  }

  /* ---------- الخادم الخلفي (اختياري) ---------- */
  function normalizeBackendUrl(raw) {
    try {
      const u = new URL(String(raw || '').trim());
      const local = u.hostname === 'localhost' || u.hostname === '127.0.0.1';
      if (u.protocol !== 'https:' && !(local && u.protocol === 'http:')) return '';
      return u.origin;
    } catch (_) { return ''; }
  }
  const backendUrl = () => normalizeBackendUrl(lsGet(KEYS.backend, ''));
  let backendOk = false;

  async function backendFetch(path, opts = {}) {
    const base = backendUrl();
    if (!base) throw new Error('عنوان الخادم غير مضبوط');
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 8000);
    try {
      const headers = { 'Content-Type': 'application/json' };
      if (window.ELTAWFER_AUTH_TOKEN) headers.Authorization = `Bearer ${window.ELTAWFER_AUTH_TOKEN}`;
      const res = await fetch(base + path, { ...opts, headers, signal: ctl.signal });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.json();
    } finally { clearTimeout(t); }
  }

  function setBackendStatus(text, state) {
    const s = $('backendStatus');
    if (s) { s.textContent = text; s.className = 'settings-state ' + (state === 'ok' ? '' : 'warning-state'); }
    const d = $('dashBackendState'); if (d) d.textContent = state === 'ok' ? 'متصل' : (text.startsWith('جاري') ? 'جاري الفحص' : (text === 'غير مضبوط' ? 'غير مضبوط' : 'غير متصل'));
    const cb = $('useServerPlan');
    if (cb) { cb.disabled = state !== 'ok'; if (state !== 'ok') cb.checked = false; }
  }

  async function checkBackend() {
    if (!backendUrl()) { backendOk = false; setBackendStatus('غير مضبوط', 'warn'); return; }
    setBackendStatus('جاري الفحص...', 'warn');
    try {
      const r = await backendFetch('/api/health');
      backendOk = r && r.ok === true;
      setBackendStatus(backendOk ? `متصل — ${r.service || 'worker'}` : 'استجابة غير متوقعة', backendOk ? 'ok' : 'warn');
    } catch (e) { backendOk = false; setBackendStatus('تعذر الاتصال: ' + e.message, 'warn'); }
  }

  /* ---------- عرض الخطة ---------- */
  let currentPlan = null, currentPrompt = '', stepState = {}, serverNotes = null;

  const STATE_LABEL = { done: 'تم', pending: 'بانتظار', manual: 'يدوي', blocked: 'غير متاح', error: 'خطأ' };

  function stepStatus(step) {
    if (stepState[step.id]) return stepState[step.id];
    return step.kind === 'auto' ? 'pending' : step.kind;
  }

  function projectOptionsInto(select) {
    select.replaceChildren();
    const n = el('option', '', '＋ مشروع جديد'); n.value = '__new'; select.append(n);
    loadProjects().filter(p => p.status !== 'done').forEach(p => { const o = el('option', '', p.name); o.value = p.id; select.append(o); });
  }

  function renderPlan() {
    const root = $('plannerOutput');
    if (!root) return;
    root.replaceChildren();
    if (!currentPlan) { root.append(el('span', 'muted-sm', 'ستظهر هنا خطة العمل بعد تحليل المهمة.')); return; }
    const plan = currentPlan, reg = REGISTRY;

    const summary = el('div', 'plan-summary');
    summary.append(el('strong', '', `المجال: ${LABELS()[plan.domain] || 'عام'}`),
      el('span', 'plan-chip', `المنصة المقترحة: ${(PROVIDERS[plan.providerKey] || {}).title || plan.providerKey}`));
    root.append(summary);
    if (plan.confidence === 'low') root.append(el('p', 'muted-sm', 'لم أجد كلمات مفتاحية واضحة، لذلك اخترت مساراً عاماً. أضف تفاصيل أكثر لنتيجة أدق.'));
    if (serverNotes) {
      const box = el('div', 'plan-server');
      box.append(el('strong', '', 'تحليل الخادم'));
      if (serverNotes.summary) box.append(el('p', 'muted-sm', serverNotes.summary));
      if (serverNotes.steps.length) { const ul = el('ul'); serverNotes.steps.forEach(s => ul.append(el('li', '', s))); box.append(ul); }
      root.append(box);
    }

    const cols = el('div', 'plan-cols');
    const skillsBox = el('div', 'plan-box'); skillsBox.append(el('h4', '', 'المهارات (تعليمات تخصصية)'));
    if (plan.skills.length) plan.skills.forEach(s => skillsBox.append(el('div', 'plan-line', '⬡ ' + s.name)));
    else skillsBox.append(el('div', 'muted-sm', 'لا شيء مطابق'));
    const toolsBox = el('div', 'plan-box'); toolsBox.append(el('h4', '', 'الأدوات (قدرات تنفيذ بصلاحيات)'));
    if (plan.tools.length) plan.tools.forEach(t => {
      const row = el('div', 'plan-line'); row.append(el('span', '', t.name));
      row.append(el('span', 'tool-status ' + t.status, reg.statusLabels[t.status] || t.status));
      if (t.permissions.length) row.title = 'الصلاحيات: ' + t.permissions.join(' ، ');
      toolsBox.append(row);
    });
    cols.append(skillsBox, toolsBox); root.append(cols);

    const list = el('ol', 'plan-steps');
    plan.steps.forEach(step => {
      const st = stepStatus(step);
      const li = el('li', 'plan-step ' + st);
      const head = el('div', 'plan-step-head');
      head.append(el('b', '', step.title), el('span', 'step-state ' + st, STATE_LABEL[st] || st));
      li.append(head);
      const detail = (stepState[step.id + ':detail']) || step.detail;
      if (detail) li.append(el('p', 'muted-sm', detail));
      if (step.action === 'open') { const b = el('button', 'secondary mini-action-btn', '🌐 فتح المنصة'); b.type = 'button'; b.addEventListener('click', openProvider); li.append(b); }
      if (step.action === 'ego') { const b = el('button', 'secondary mini-action-btn', '🔗 نسخ أمر الربط'); b.type = 'button'; b.addEventListener('click', async () => { const ok = await copy(buildEgoBrowserPrompt(plan.providerKey)); say(ok ? 'تم نسخ أمر الربط — لم يُنفَّذ شيء' : 'تعذر النسخ'); }); li.append(b); }
      if (step.action === 'save') {
        const row = el('div', 'plan-save-row');
        const sel = el('select'); sel.id = 'planProjectSelect'; projectOptionsInto(sel);
        const b = el('button', 'success mini-action-btn', '💾 حفظ'); b.type = 'button'; b.addEventListener('click', saveToProject);
        row.append(sel, b); li.append(row);
      }
      list.append(li);
    });
    root.append(list);

    const actions = el('div', 'router-actions');
    const run = el('button', 'primary-action', '▶ نفّذ الخطوات التلقائية'); run.type = 'button'; run.addEventListener('click', runAutoSteps);
    const useChat = el('button', 'quiet-action', 'فتح في مولد الأوامر'); useChat.type = 'button'; useChat.addEventListener('click', sendToGenerator);
    actions.append(run, useChat); root.append(actions);

    if (currentPrompt) { const pre = el('div', 'output-box readonly-box', currentPrompt); pre.id = 'planPromptOut'; root.append(pre); }
  }

  async function runAutoSteps() {
    if (!currentPlan) return;
    currentPrompt = composePrompt(currentPlan);
    stepState.build = 'done'; stepState['build:detail'] = `تم بناء برومت من ${currentPrompt.split('\n').length} سطراً.`;
    const ok = await copy(currentPrompt);
    stepState.copy = ok ? 'done' : 'error'; stepState['copy:detail'] = ok ? 'تم النسخ — الصقه في المنصة بـ Ctrl+V.' : 'تعذر النسخ تلقائياً؛ انسخ النص يدوياً من المربع أدناه.';
    renderPlan();
    say(ok ? 'تم بناء البرومت ونسخه' : 'تم بناء البرومت');
  }

  function openProvider() {
    if (!currentPlan) return;
    const p = PROVIDERS[currentPlan.providerKey];
    if (p) { window.open(p.url, '_blank', 'noopener,noreferrer'); stepState.open = 'done'; stepState['open:detail'] = 'فُتحت المنصة. لم يُرسل شيء تلقائياً — الصق البرومت بنفسك.'; renderPlan(); }
  }

  function sendToGenerator() {
    if (!currentPlan) return;
    if ($('taskInput')) $('taskInput').value = currentPlan.task;
    if ($('domainSelect') && [...$('domainSelect').options].some(o => o.value === currentPlan.domain)) $('domainSelect').value = currentPlan.domain;
    if ($('providerSelect') && PROVIDERS[currentPlan.providerKey]) {
      $('providerSelect').value = currentPlan.providerKey;
      selectedProviderKey = currentPlan.providerKey;
      lsSet(STORAGE_KEYS.selectedProvider, selectedProviderKey);
    }
    if (typeof switchTab === 'function') switchTab('chatTab');
  }

  async function analyze() {
    const task = ($('workspaceTaskInput')?.value || '').trim();
    if (!task) { say('اكتب وصف المهمة أولاً'); $('workspaceTaskInput')?.focus(); return; }
    let hint = null; serverNotes = null;
    if ($('useServerPlan')?.checked && backendOk) {
      try {
        const r = await backendFetch('/api/plan', { method: 'POST', body: JSON.stringify({ task, locale: 'ar' }) });
        if (r && typeof r === 'object') {
          if (LABELS()[r.domain]) hint = r.domain;
          serverNotes = { summary: typeof r.summary === 'string' ? r.summary.slice(0, 600) : '',
            steps: Array.isArray(r.steps) ? r.steps.filter(s => typeof s === 'string').slice(0, 8).map(s => s.slice(0, 240)) : [] };
        }
      } catch (e) { say('تعذر تحليل الخادم؛ استُخدم التحليل المحلي'); }
    }
    currentPlan = planTask(task, hint); currentPrompt = ''; stepState = {};
    renderPlan();
    $('plannerOutput')?.scrollIntoView?.({ behavior: 'smooth', block: 'nearest' });
  }

  /* ---------- المشاريع ---------- */
  function loadProjects() {
    try {
      const arr = JSON.parse(lsGet(KEYS.projects, '[]'));
      if (!Array.isArray(arr)) return [];
      return arr.filter(p => p && typeof p.id === 'string' && typeof p.name === 'string').map(p => ({
        id: p.id, name: p.name.slice(0, 80), domain: LABELS()[p.domain] ? p.domain : 'all',
        status: ['active', 'paused', 'done'].includes(p.status) ? p.status : 'active',
        createdAt: +p.createdAt || Date.now(), updatedAt: +p.updatedAt || Date.now(),
        items: Array.isArray(p.items) ? p.items.filter(i => i && typeof i.text === 'string').slice(0, MAX_ITEMS).map(i => ({
          id: String(i.id || uid('it')), type: ['prompt', 'note', 'plan'].includes(i.type) ? i.type : 'note',
          title: String(i.title || '').slice(0, 120), text: i.text.slice(0, MAX_ITEM_CHARS), ts: +i.ts || Date.now() })) : []
      })).slice(0, MAX_PROJECTS);
    } catch (_) { return []; }
  }
  function saveProjects(list) {
    const ok = lsSet(KEYS.projects, JSON.stringify(list));
    if (!ok) say('تعذر الحفظ: مساحة التخزين ممتلئة. صدّر نسخة احتياطية واحذف مشاريع قديمة.');
    refreshCounts();
    return ok;
  }
  let openProjectId = null;
  const STATUS_AR = { active: 'نشط', paused: 'متوقف', done: 'مكتمل' };

  function createProject(name, domain) {
    const list = loadProjects();
    if (list.length >= MAX_PROJECTS) { say('بلغت الحد الأقصى للمشاريع'); return null; }
    const p = { id: uid('pr'), name: name.trim().slice(0, 80), domain: LABELS()[domain] ? domain : 'all', status: 'active', createdAt: Date.now(), updatedAt: Date.now(), items: [] };
    list.unshift(p); saveProjects(list); return p;
  }

  function saveToProject() {
    if (!currentPlan) return;
    if (!currentPrompt) currentPrompt = composePrompt(currentPlan);
    const sel = $('planProjectSelect');
    let list = loadProjects(), proj;
    if (!sel || sel.value === '__new') {
      proj = createProject(currentPlan.task.slice(0, 60), currentPlan.domain);
      if (!proj) return;
      list = loadProjects();
    } else proj = list.find(p => p.id === sel.value);
    if (!proj) { say('المشروع غير موجود'); return; }
    const target = list.find(p => p.id === proj.id);
    const planText = [`المهمة: ${currentPlan.task}`, `المجال: ${LABELS()[currentPlan.domain]}`,
      `المهارات: ${currentPlan.skills.map(s => s.name).join('، ') || '—'}`,
      `الأدوات: ${currentPlan.tools.map(t => t.name).join('، ') || '—'}`].join('\n');
    target.items.unshift({ id: uid('it'), type: 'plan', title: 'خطة', text: planText, ts: Date.now() },
      { id: uid('it'), type: 'prompt', title: 'برومت', text: currentPrompt, ts: Date.now() });
    target.items = target.items.slice(0, MAX_ITEMS); target.updatedAt = Date.now();
    if (saveProjects(list)) { stepState.save = 'done'; stepState['save:detail'] = `حُفظت في: ${target.name}`; renderPlan(); renderProjects(); say('تم الحفظ في المشروع'); }
  }

  function renderProjects() {
    const listBox = $('projectsList'), detail = $('projectDetail');
    if (!listBox || !detail) return;
    const filter = $('projectStatusFilter')?.value || 'all';
    const projects = loadProjects().filter(p => filter === 'all' || p.status === filter);
    listBox.replaceChildren();
    if (!projects.length) listBox.append(el('div', 'empty-state', 'لا توجد مشاريع بعد. أنشئ مشروعاً أو احفظ خطة من مساحة العمل.'));
    projects.forEach(p => {
      const card = el('button', 'project-card' + (p.id === openProjectId ? ' selected' : ''));
      card.type = 'button';
      card.append(el('strong', '', p.name), el('small', '', `${LABELS()[p.domain]} • ${p.items.length} عنصر`), el('span', 'step-state ' + (p.status === 'done' ? 'done' : p.status === 'paused' ? 'blocked' : 'manual'), STATUS_AR[p.status]));
      card.addEventListener('click', () => { openProjectId = p.id; renderProjects(); });
      listBox.append(card);
    });
    detail.replaceChildren();
    const proj = loadProjects().find(p => p.id === openProjectId);
    if (!proj) { detail.append(el('p', 'muted-sm', 'اختر مشروعاً لعرض محتوياته واستكمال العمل.')); return; }

    const head = el('div', 'section-heading'); head.append(el('h3', '', proj.name));
    const st = el('select'); Object.entries(STATUS_AR).forEach(([k, v]) => { const o = el('option', '', v); o.value = k; if (k === proj.status) o.selected = true; st.append(o); });
    st.addEventListener('change', () => { const l = loadProjects(); const t = l.find(p => p.id === proj.id); t.status = st.value; t.updatedAt = Date.now(); saveProjects(l); renderProjects(); });
    const del = el('button', 'danger mini-action-btn', 'حذف'); del.type = 'button';
    del.addEventListener('click', () => { if (!confirm('حذف المشروع وكل محتوياته؟')) return; saveProjects(loadProjects().filter(p => p.id !== proj.id)); openProjectId = null; renderProjects(); });
    const tools = el('div', 'router-actions'); tools.append(st, del); head.append(tools); detail.append(head);

    const noteRow = el('div', 'plan-save-row');
    const note = el('textarea', 'small-textarea'); note.placeholder = 'أضف ملاحظة أو نتيجة أو رابطاً...'; note.rows = 2;
    const add = el('button', 'success mini-action-btn', '＋ إضافة'); add.type = 'button';
    add.addEventListener('click', () => {
      const t = note.value.trim(); if (!t) return;
      const l = loadProjects(); const target = l.find(p => p.id === proj.id);
      target.items.unshift({ id: uid('it'), type: 'note', title: 'ملاحظة', text: t.slice(0, MAX_ITEM_CHARS), ts: Date.now() });
      target.items = target.items.slice(0, MAX_ITEMS); target.updatedAt = Date.now(); saveProjects(l); renderProjects();
    });
    noteRow.append(note, add); detail.append(noteRow);

    proj.items.forEach(it => {
      const box = el('div', 'project-item');
      const h = el('div', 'plan-step-head'); h.append(el('b', '', `${{ prompt: '📝', plan: '🧭', note: '🗒️' }[it.type]} ${it.title}`), el('small', 'muted-sm', new Date(it.ts).toLocaleString('ar')));
      const body = el('pre', 'project-text', it.text);
      const row = el('div', 'router-actions');
      const c = el('button', 'secondary mini-action-btn', '📋 نسخ'); c.type = 'button'; c.addEventListener('click', async () => say((await copy(it.text)) ? 'تم النسخ' : 'تعذر النسخ'));
      const d = el('button', 'danger mini-action-btn', '✕'); d.type = 'button';
      d.addEventListener('click', () => { const l = loadProjects(); const t = l.find(p => p.id === proj.id); t.items = t.items.filter(x => x.id !== it.id); saveProjects(l); renderProjects(); });
      row.append(c, d); box.append(h, body, row); detail.append(box);
    });
  }

  function download(name, text) {
    const url = URL.createObjectURL(new Blob([text], { type: 'application/json;charset=utf-8' }));
    const a = document.createElement('a'); a.href = url; a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  function readJsonFile(file, cb) {
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { say('الملف أكبر من 5MB'); return; }
    const r = new FileReader();
    r.onload = () => { try { cb(JSON.parse(String(r.result))); } catch (_) { say('ملف JSON غير صالح'); } };
    r.readAsText(file);
  }

  /* ---------- نسخة احتياطية شاملة ---------- */
  function backupKeys() {
    const vals = typeof STORAGE_KEYS !== 'undefined' ? Object.values(STORAGE_KEYS) : [];
    return vals.filter(k => k !== STORAGE_KEYS.shoutrrr).concat([KEYS.projects, KEYS.backend]);
  }
  function exportAll() {
    const data = {};
    backupKeys().forEach(k => { const v = lsGet(k, null); if (v !== null) data[k] = v; });
    download(`eltawfer-backup-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify({ app: 'eltawfer-ai-pro', version: 3, exportedAt: new Date().toISOString(), data }, null, 2));
    say('تم تصدير النسخة الاحتياطية (لا تحتوي أي مفاتيح API)');
  }
  function importAll(obj) {
    if (!obj || obj.app !== 'eltawfer-ai-pro' || typeof obj.data !== 'object' || !obj.data) { say('الملف ليس نسخة احتياطية من هذا التطبيق'); return; }
    const allowed = new Set(backupKeys());
    const entries = Object.entries(obj.data).filter(([k, v]) => allowed.has(k) && typeof v === 'string' && v.length < 4 * 1024 * 1024);
    if (!entries.length) { say('لا توجد بيانات صالحة للاستيراد'); return; }
    if (!confirm(`سيتم استبدال ${entries.length} مجموعة بيانات محلية بمحتوى الملف. هل تريد المتابعة؟`)) return;
    entries.forEach(([k, v]) => lsSet(k, v));
    say('تم الاستيراد — سيُعاد تحميل الصفحة'); setTimeout(() => location.reload(), 900);
  }

  /* ---------- العدادات ---------- */
  function refreshCounts() {
    const n = (v) => (Array.isArray(v) ? v.length : 0);
    const set = (id, v) => { if ($(id)) $(id).textContent = v; };
    set('dashProvidersCount', typeof PROVIDERS !== 'undefined' ? Object.keys(PROVIDERS).length : 0);
    set('dashSkillsCount', (typeof REGISTRY !== 'undefined' ? REGISTRY.skills.length : 0) + (typeof PLUGINS !== 'undefined' ? n(PLUGINS) : 0));
    set('dashWorkflowsCount', typeof WORKFLOWS !== 'undefined' ? n(WORKFLOWS) : 0);
    set('dashProjectsCount', loadProjects().length);
    set('dashHistoryCount', typeof PROMPT_HISTORY !== 'undefined' ? n(PROMPT_HISTORY) : 0);
  }

  /* ---------- التهيئة ---------- */
  function init() {
    refreshCounts();
    $('planBtn')?.addEventListener('click', analyze);
    $('workspaceTaskInput')?.addEventListener('keydown', (e) => { if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) analyze(); });
    $('clearPlanBtn')?.addEventListener('click', () => { currentPlan = null; currentPrompt = ''; stepState = {}; serverNotes = null; if ($('workspaceTaskInput')) $('workspaceTaskInput').value = ''; renderPlan(); });
    renderPlan();

    $('settingsThemeBtn')?.addEventListener('click', () => $('themeToggle')?.click());
    $('providerSelect')?.addEventListener('change', (e) => {
      if (typeof PROVIDERS !== 'undefined' && PROVIDERS[e.target.value]) { selectedProviderKey = e.target.value; lsSet(STORAGE_KEYS.selectedProvider, selectedProviderKey); }
    });
    const grid = $('providerGrid');
    const mark = () => grid?.querySelectorAll('.provider-card').forEach(card => {
      if (!card.querySelector('.provider-availability')) card.append(el('span', 'provider-availability', 'رابط خارجي — غير متصل عبر API'));
    });
    if (grid && typeof MutationObserver !== 'undefined') { new MutationObserver(mark).observe(grid, { childList: true }); mark(); }

    document.querySelectorAll('[data-go-tab]').forEach(b => b.addEventListener('click', () => typeof switchTab === 'function' && switchTab(b.dataset.goTab)));
    document.querySelectorAll('.tab-btn').forEach(b => b.addEventListener('click', () => setTimeout(() => { refreshCounts(); if (b.dataset.tab === 'projectsTab') renderProjects(); }, 0)));
    ['saveNewPluginBtn','resetDefaultsBtn','exportWorkflowsBtn','saveWorkflowBtn','clearHistoryBtn','generateBtn'].forEach(id => $(id)?.addEventListener('click', () => setTimeout(refreshCounts, 120)));

    // المشاريع
    const dsel = $('projectDomainSelect');
    if (dsel) Object.entries(LABELS()).forEach(([k, v]) => { const o = el('option', '', v); o.value = k; dsel.append(o); });
    $('createProjectBtn')?.addEventListener('click', () => {
      const name = ($('projectNameInput')?.value || '').trim();
      if (!name) { say('اكتب اسم المشروع'); return; }
      const p = createProject(name, dsel?.value || 'all');
      if (p) { openProjectId = p.id; $('projectNameInput').value = ''; renderProjects(); }
    });
    $('projectStatusFilter')?.addEventListener('change', renderProjects);
    $('exportProjectsBtn')?.addEventListener('click', () => download('eltawfer-projects.json', JSON.stringify({ app: 'eltawfer-ai-pro', kind: 'projects', projects: loadProjects() }, null, 2)));
    $('importProjectsBtn')?.addEventListener('click', () => $('importProjectsInput')?.click());
    $('importProjectsInput')?.addEventListener('change', (e) => {
      readJsonFile(e.target.files[0], (obj) => {
        const incoming = Array.isArray(obj) ? obj : obj && obj.projects;
        if (!Array.isArray(incoming)) { say('بنية الملف غير صحيحة'); return; }
        const cur = loadProjects(); const ids = new Set(cur.map(p => p.id));
        const fresh = incoming.filter(p => p && typeof p.id === 'string' && typeof p.name === 'string' && !ids.has(p.id));
        lsSet(KEYS.projects, JSON.stringify([...fresh, ...cur].slice(0, MAX_PROJECTS)));
        const all = loadProjects(); refreshCounts(); renderProjects(); say(`تم استيراد ${Math.max(0, all.length - cur.length)} مشروع`);
      }); e.target.value = '';
    });

    // الإعدادات
    $('exportAllBtn')?.addEventListener('click', exportAll);
    $('importAllBtn')?.addEventListener('click', () => $('importAllInput')?.click());
    $('importAllInput')?.addEventListener('change', (e) => { readJsonFile(e.target.files[0], importAll); e.target.value = ''; });
    if ($('backendUrlInput')) $('backendUrlInput').value = lsGet(KEYS.backend, '');
    $('saveBackendBtn')?.addEventListener('click', () => {
      const raw = ($('backendUrlInput')?.value || '').trim();
      if (!raw) { try { localStorage.removeItem(KEYS.backend); } catch (_) {} backendOk = false; setBackendStatus('غير مضبوط', 'warn'); say('تم مسح عنوان الخادم'); return; }
      const u = normalizeBackendUrl(raw);
      if (!u) { say('العنوان يجب أن يبدأ بـ https:// (أو http://localhost للتجربة)'); return; }
      lsSet(KEYS.backend, u); $('backendUrlInput').value = u; checkBackend();
    });
    $('checkBackendBtn')?.addEventListener('click', checkBackend);
    if (backendUrl()) checkBackend(); else setBackendStatus('غير مضبوط', 'warn');
  }

  window.ElTawferWorkspace = { norm, planTask, composePrompt, buildEgoBrowserPrompt, normalizeBackendUrl, refreshCounts };
  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
    else init();
  }
})();
