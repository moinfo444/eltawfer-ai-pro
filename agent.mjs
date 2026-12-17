import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { chromium, firefox, webkit } from 'playwright';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = Number(process.env.PORT || 8787);
const RUNS_DIR = path.join(__dirname, 'runs');
const PROFILES_DIR = path.join(__dirname, 'profiles');
fs.mkdirSync(RUNS_DIR, { recursive: true });
fs.mkdirSync(PROFILES_DIR, { recursive: true });

const PROVIDERS = {
  chatgpt: { title: 'ChatGPT', url: 'https://chatgpt.com/', type: 'text' },
  claude: { title: 'Claude', url: 'https://claude.ai/new', type: 'text' },
  gemini: { title: 'Gemini', url: 'https://gemini.google.com/app', type: 'text' },
  deepseek: { title: 'DeepSeek', url: 'https://chat.deepseek.com/', type: 'text' },
  copilot: { title: 'Copilot', url: 'https://copilot.microsoft.com/', type: 'text' },
  grok: { title: 'Grok', url: 'https://grok.com/', type: 'text' },
  qwen: { title: 'Qwen', url: 'https://chat.qwen.ai/', type: 'text' },
  kimi: { title: 'Kimi', url: 'https://kimi.com/', type: 'text' },
  perplexity: { title: 'Perplexity', url: 'https://www.perplexity.ai/', type: 'text' },
  poe: { title: 'Poe', url: 'https://poe.com/', type: 'text' },
  huggingchat: { title: 'HuggingChat', url: 'https://huggingface.co/chat/', type: 'text' }
};

const jobs = new Map();
const ALLOWED = /^(https:\/\/moinfo444\.github\.io|http:\/\/(localhost|127\.0\.0\.1)(:\d+)?)$/;

function nowIso(){ return new Date().toISOString(); }
function rid(){ return 'run_' + Date.now() + '_' + Math.random().toString(36).slice(2,8); }
function json(res, status, data){
  const body = JSON.stringify(data, null, 2);
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Methods': 'GET,POST,OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type,Authorization'
  });
  res.end(body);
}
function readBody(req){
  return new Promise((resolve, reject) => {
    let data=''; req.on('data', c => { data += c; if (data.length > 5*1024*1024) { reject(new Error('body too large')); req.destroy(); } });
    req.on('end', () => { try { resolve(data ? JSON.parse(data) : {}); } catch(e){ reject(e); } });
    req.on('error', reject);
  });
}
function exists(p){ try { fs.accessSync(p); return true; } catch { return false; } }
function which(cmd){
  const r = spawnSync(process.platform === 'win32' ? 'where' : 'which', [cmd], { encoding: 'utf8' });
  if (r.status === 0) return (r.stdout||'').split(/\r?\n/).map(s=>s.trim()).filter(Boolean)[0] || null;
  return null;
}
function winCandidates(relPaths){
  const roots = [process.env.LOCALAPPDATA, process.env.PROGRAMFILES, process.env['PROGRAMFILES(X86)']].filter(Boolean);
  const out = [];
  for (const root of roots) for (const rel of relPaths) out.push(path.join(root, rel));
  return out;
}
function detectBrowsers(){
  const defs = [
    { id:'chrome', title:'Google Chrome', engine:'chromium', cmds:['chrome','google-chrome','google-chrome-stable'], paths: winCandidates(['Google/Chrome/Application/chrome.exe']) },
    { id:'edge', title:'Microsoft Edge', engine:'chromium', cmds:['msedge','microsoft-edge'], paths: winCandidates(['Microsoft/Edge/Application/msedge.exe']) },
    { id:'brave', title:'Brave', engine:'chromium', cmds:['brave','brave-browser'], paths: winCandidates(['BraveSoftware/Brave-Browser/Application/brave.exe']) },
    { id:'vivaldi', title:'Vivaldi', engine:'chromium', cmds:['vivaldi'], paths: winCandidates(['Vivaldi/Application/vivaldi.exe']) },
    { id:'opera', title:'Opera', engine:'chromium', cmds:['opera'], paths: winCandidates(['Programs/Opera/opera.exe','Opera/opera.exe']) },
    { id:'firefox', title:'Firefox', engine:'firefox', cmds:['firefox'], paths: winCandidates(['Mozilla Firefox/firefox.exe']) },
    // Ego Lite: best-effort names/paths (user can also pass explicit executablePath)
    { id:'egolite', title:'Ego Lite (best effort)', engine:'chromium', cmds:['ego','egolite','ego-lite'], paths: winCandidates(['Ego Lite/Ego Lite.exe','EgoLite/EgoLite.exe','EGO/Ego Lite.exe']) }
  ];
  const found = [];
  for (const d of defs){
    let executablePath = null;
    for (const p of d.paths){ if (exists(p)) { executablePath = p; break; } }
    if (!executablePath){ for (const c of d.cmds){ const w = which(c); if (w && exists(w)) { executablePath = w; break; } } }
    if (executablePath) found.push({ ...d, available:true, executablePath });
  }
  // Playwright bundled fallback (always possible if installed)
  found.push({ id:'playwright-chromium', title:'Playwright Chromium (bundled)', engine:'chromium', available:true, executablePath:null, bundled:true });
  found.push({ id:'playwright-firefox', title:'Playwright Firefox (bundled)', engine:'firefox', available:true, executablePath:null, bundled:true });
  return found;
}

function pickBrowser(requested){
  const browsers = detectBrowsers();
  const req = (requested||'auto').toLowerCase();
  if (req !== 'auto') {
    const b = browsers.find(x => x.id.toLowerCase() === req);
    if (b) return b;
  }
  const pref = ['chrome','edge','brave','vivaldi','opera','egolite','playwright-chromium','firefox','playwright-firefox'];
  for (const id of pref){ const b = browsers.find(x=>x.id===id); if (b) return b; }
  return browsers[0];
}

function log(job, message, level='info', step){
  const entry = { ts: nowIso(), level, step: step ?? job.currentStep ?? null, message };
  job.logs.push(entry);
  job.updatedAt = nowIso();
  const line = JSON.stringify(entry);
  fs.appendFileSync(job.logPath, line + '\n', 'utf8');
  console.log('['+job.id+']', message);
}

function setStep(job, i, status, detail){
  const step = job.steps[i];
  if (!step) return;
  step.status = status;
  if (detail) step.detail = detail;
  step.updatedAt = nowIso();
  job.currentStep = i;
  job.updatedAt = nowIso();
  const done = job.steps.filter(s=>s.status==='done').length;
  job.progress = Math.round((done / job.steps.length) * 100);
}

function saveJob(job){
  const file = path.join(RUNS_DIR, job.id + '.json');
  fs.writeFileSync(file, JSON.stringify(job, null, 2), 'utf8');
}

function failJob(job, err, stepIndex){
  const message = err && err.message ? err.message : String(err);
  if (typeof stepIndex === 'number' && job.steps[stepIndex]) setStep(job, stepIndex, 'error', message);
  job.status = 'failed';
  job.error = message;
  job.finishedAt = nowIso();
  job.updatedAt = nowIso();
  log(job, 'FAILED: ' + message, 'error', stepIndex ?? job.currentStep);
  saveJob(job);
}

async function launchBrowser(browserChoice, profileName){
  const profileDir = path.join(PROFILES_DIR, profileName || ('profile-' + browserChoice.id));
  fs.mkdirSync(profileDir, { recursive: true });
  const common = { headless: false, viewport: { width: 1360, height: 900 } };
  if (browserChoice.engine === 'firefox') {
    if (browserChoice.executablePath) {
      const context = await firefox.launchPersistentContext(profileDir, { ...common, executablePath: browserChoice.executablePath });
      return { context, page: context.pages()[0] || await context.newPage(), profileDir };
    }
    const context = await firefox.launchPersistentContext(profileDir, { ...common });
    return { context, page: context.pages()[0] || await context.newPage(), profileDir };
  }
  // chromium
  if (browserChoice.executablePath) {
    const context = await chromium.launchPersistentContext(profileDir, { ...common, executablePath: browserChoice.executablePath });
    return { context, page: context.pages()[0] || await context.newPage(), profileDir };
  }
  const context = await chromium.launchPersistentContext(profileDir, { ...common });
  return { context, page: context.pages()[0] || await context.newPage(), profileDir };
}

async function dismissCommonPopups(page){
  const candidates = [
    'button:has-text("Accept")','button:has-text("I agree")','button:has-text("Agree")',
    'button:has-text("Got it")','button:has-text("OK")',
    'button:has-text("موافق")','button:has-text("أوافق")','button:has-text("حسناً")'
  ];
  for (const sel of candidates){
    try { const loc = page.locator(sel).first(); if (await loc.isVisible({ timeout: 500 })) await loc.click({ timeout: 1000 }); } catch {}
  }
}

async function findPromptInput(page){
  const selectors = [
    'textarea',
    'div[contenteditable="true"]',
    '[role="textbox"]',
    'textarea[placeholder*="Message"]',
    'textarea[placeholder*="Ask"]',
    'textarea[placeholder*="اكتب"]',
    'div[contenteditable="true"][data-placeholder]'
  ];
  for (const sel of selectors){
    const loc = page.locator(sel);
    const count = await loc.count().catch(()=>0);
    for (let i=0;i<Math.min(count,6);i++){
      const item = loc.nth(i);
      try {
        if (await item.isVisible({ timeout: 500 })) return { locator: item, selector: sel };
      } catch {}
    }
  }
  return null;
}

async function fillPrompt(page, prompt){
  const found = await findPromptInput(page);
  if (!found) return { ok:false, reason:'لم يتم العثور على مربع إدخال الرسالة. قد تحتاج لتسجيل الدخول أو فتح المحادثة يدوياً.' };
  const { locator } = found;
  await locator.click({ timeout: 5000 });
  // try fill
  try {
    await locator.fill(prompt);
  } catch {
    await page.keyboard.press('Control+A').catch(()=>{});
    await page.keyboard.type(prompt, { delay: 10 });
  }
  return { ok:true };
}

async function clickSend(page){
  const selectors = [
    'button[type="submit"]',
    'button:has-text("Send")',
    'button:has-text("إرسال")',
    'button[aria-label*="Send"]',
    'button[aria-label*="إرسال"]',
    '[data-testid*="send"]'
  ];
  for (const sel of selectors){
    try {
      const loc = page.locator(sel).first();
      if (await loc.isVisible({ timeout: 800 })) { await loc.click({ timeout: 2000 }); return { ok:true, selector: sel }; }
    } catch {}
  }
  // fallback: Enter
  try { await page.keyboard.press('Enter'); return { ok:true, selector:'Enter' }; } catch {}
  return { ok:false, reason:'لم يتم العثور على زر الإرسال.' };
}

async function extractResponseText(page){
  // Best-effort generic extraction. Provider-specific selectors can be added later.
  const candidates = [
    '[data-message-author-role="assistant"]',
    '[data-testid*="assistant"]',
    '.markdown',
    '.prose',
    '[class*="assistant"]',
    'article'
  ];
  for (const sel of candidates){
    try {
      const loc = page.locator(sel);
      const count = await loc.count();
      if (count > 0) {
        const texts = [];
        for (let i = Math.max(0, count - 3); i < count; i++) {
          const t = (await loc.nth(i).innerText().catch(()=>''))?.trim();
          if (t && t.length > 20) texts.push(t);
        }
        if (texts.length) {
          // return the longest (usually the latest full response)
          texts.sort((a,b)=>b.length-a.length);
          return texts[0].slice(0, 20000);
        }
      }
    } catch {}
  }
  return ''; // لا نعيد نص الصفحة كاملة على أنه رد
}

async function waitForStableResponse(page, timeoutMs, logFn){
  const start = Date.now();
  let last = '';
  let stableTicks = 0;
  while (Date.now() - start < timeoutMs) {
    const text = await extractResponseText(page);
    const norm = (text || '').trim();
    if (norm && norm === last) stableTicks++; else { stableTicks = 0; last = norm; }
    if (norm && stableTicks >= 3) return { ok:true, text: norm, waitedMs: Date.now()-start };
    if ((Date.now()-start) % 5000 < 1100) logFn('...بانتظار اكتمال الرد ('+Math.round((Date.now()-start)/1000)+'s)');
    await page.waitForTimeout(1200);
  }
  const text = (await extractResponseText(page)).trim();
  return { ok: !!text, text, timedOut: !text ? true : false, waitedMs: Date.now()-start };
}

async function runJob(job){
  job.status = 'running'; job.startedAt = nowIso(); job.updatedAt = nowIso(); saveJob(job);
  log(job, 'بدء تشغيل المهمة');
  const providerKey = (job.request.provider || 'chatgpt').toLowerCase();
  const provider = PROVIDERS[providerKey] || { title: providerKey, url: job.request.url || 'https://chatgpt.com/', type:'text' };
  const browserChoice = pickBrowser(job.request.browser || 'auto');
  job.browser = { id: browserChoice.id, title: browserChoice.title, executablePath: browserChoice.executablePath || null, engine: browserChoice.engine };
  log(job, 'المتصفح المختار: ' + browserChoice.title + (browserChoice.executablePath ? ' ('+browserChoice.executablePath+')' : ' (bundled)'));

  let context, page;
  try {
    setStep(job, 0, 'running', 'فتح المتصفح'); saveJob(job);
    const launched = await launchBrowser(browserChoice, String(job.request.profile || providerKey).replace(/[^\w-]/g, '_'));
    context = launched.context; page = launched.page;
    setStep(job, 0, 'done', 'تم فتح المتصفح'); saveJob(job);

    setStep(job, 1, 'running', 'فتح المنصة'); saveJob(job);
    await page.goto(job.request.url || provider.url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await page.waitForTimeout(1500);
    await dismissCommonPopups(page);
    setStep(job, 1, 'done', provider.url); saveJob(job);

    setStep(job, 2, 'running', 'إدخال البرومبت'); saveJob(job);
    const prompt = job.request.prompt || '';
    if (!prompt) throw new Error('البرومبت فارغ');
    const fill = await fillPrompt(page, prompt);
    if (!fill.ok) {
      // keep browser open for manual login
      job.requiresManualAction = true;
      job.manualAction = fill.reason;
      setStep(job, 2, 'waiting_manual', fill.reason); saveJob(job);
      log(job, 'تدخل يدوي مطلوب: ' + fill.reason, 'warn');
      // wait up to 5 minutes for user to login/open chat, then retry once
      await page.waitForTimeout(5000);
      let retried = false;
      for (let i=0;i<60;i++) { // 60*5s = 5min
        const again = await findPromptInput(page);
        if (again) { retried = true; break; }
        await page.waitForTimeout(5000);
      }
      if (!retried) throw new Error(fill.reason + ' (انتهت مهلة الانتظار للتدخل اليدوي)');
      await fillPrompt(page, prompt);
      job.requiresManualAction = false; job.manualAction = null;
      setStep(job, 2, 'done', 'تم إدخال البرومبت بعد تدخل يدوي/تحميل الصفحة'); saveJob(job);
    } else {
      setStep(job, 2, 'done', 'تم إدخال البرومبت'); saveJob(job);
    }

    setStep(job, 3, 'running', 'إرسال البرومبت'); saveJob(job);
    const sent = await clickSend(page);
    if (!sent.ok) throw new Error(sent.reason || 'تعذر الإرسال');
    setStep(job, 3, 'done', 'تم الإرسال ('+sent.selector+')'); saveJob(job);

    setStep(job, 4, 'running', 'انتظار الرد'); saveJob(job);
    const timeoutMs = Number(job.request.timeoutMs || 180000);
    const result = await waitForStableResponse(page, timeoutMs, (m)=>log(job,m,'info',4));
    job.resultText = result.text || '';
    setStep(job, 4, result.text ? 'done' : 'error', result.text ? 'تم استقبال الرد' : 'لم يتم التقاط رد'); saveJob(job);

    setStep(job, 5, 'running', 'حفظ النتيجة'); saveJob(job);
    const outFile = path.join(RUNS_DIR, job.id + '-result.txt');
    fs.writeFileSync(outFile, job.resultText || '', 'utf8');
    job.resultFile = outFile;
    job.status = result.text ? 'completed' : 'completed_with_warning';
    job.finishedAt = nowIso();
    job.progress = 100;
    setStep(job, 5, 'done', outFile); saveJob(job);
    log(job, 'اكتملت المهمة. تم حفظ النتيجة: ' + outFile);
    saveJob(job);
  } catch (e) {
    failJob(job, e, job.currentStep ?? 0);
  } finally {
    // Keep browser open if manual mode requested; otherwise close after short delay
    try {
      const keepOpen = !!job.request.keepBrowserOpen;
      if (!keepOpen && context) {
        await context.close();
        log(job, 'تم إغلاق المتصفح');
      } else if (context) {
        log(job, 'تم ترك المتصفح مفتوحاً (keepBrowserOpen=true)');
      }
    } catch (e) {
      log(job, 'تعذر إغلاق المتصفح: ' + (e && e.message ? e.message : e), 'warn');
    }
    saveJob(job);
  }
}

function createJob(request){
  const id = rid();
  const job = {
    id,
    status: 'queued',
    createdAt: nowIso(),
    updatedAt: nowIso(),
    request,
    progress: 0,
    currentStep: 0,
    steps: [
      { key:'open_browser', label:'فتح المتصفح', status:'pending' },
      { key:'open_provider', label:'فتح منصة الذكاء', status:'pending' },
      { key:'fill_prompt', label:'إدخال البرومبت', status:'pending' },
      { key:'send_prompt', label:'إرسال البرومبت', status:'pending' },
      { key:'wait_response', label:'انتظار وقراءة الرد', status:'pending' },
      { key:'save_result', label:'حفظ النتيجة', status:'pending' }
    ],
    logs: [],
    logPath: path.join(RUNS_DIR, id + '.log'),
    resultText: '',
    resultFile: null,
    error: null
  };
  jobs.set(id, job);
  saveJob(job);
  // async run
  runJob(job).catch(e => failJob(job, e, job.currentStep ?? 0));
  return job;
}

function getJob(id){
  if (jobs.has(id)) return jobs.get(id);
  const file = path.join(RUNS_DIR, id + '.json');
  if (exists(file)) {
    try { const j = JSON.parse(fs.readFileSync(file,'utf8')); jobs.set(id,j); return j; } catch { return null; }
  }
  return null;
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, 'http://127.0.0.1:'+PORT);
    const origin = req.headers.origin;
    if (origin) {
      if (!ALLOWED.test(origin)) return json(res, 403, { ok:false, error:'origin not allowed' });
      res.setHeader('Access-Control-Allow-Origin', origin);
      res.setHeader('Access-Control-Allow-Private-Network', 'true');
    }
    if (req.method === 'OPTIONS') return json(res, 200, { ok:true });

    if (req.method === 'GET' && url.pathname === '/api/health') {
      return json(res, 200, { ok:true, service:'eltawfer-local-agent', version:'0.1.0', port:PORT, time: nowIso() });
    }
    if (req.method === 'GET' && url.pathname === '/api/browsers') {
      return json(res, 200, { ok:true, browsers: detectBrowsers() });
    }
    if (req.method === 'GET' && url.pathname === '/api/providers') {
      return json(res, 200, { ok:true, providers: PROVIDERS });
    }
    if (req.method === 'POST' && url.pathname === '/api/run') {
      const body = await readBody(req);
      const job = createJob(body || {});
      return json(res, 200, { ok:true, jobId: job.id, job });
    }
    if (req.method === 'GET' && url.pathname.startsWith('/api/job/')) {
      const id = url.pathname.split('/').pop();
      const job = getJob(id);
      if (!job) return json(res, 404, { ok:false, error:'job not found' });
      return json(res, 200, { ok:true, job });
    }
    if (req.method === 'GET' && url.pathname.startsWith('/api/result/')) {
      const id = url.pathname.split('/').pop();
      const job = getJob(id);
      if (!job) return json(res, 404, { ok:false, error:'job not found' });
      return json(res, 200, { ok:true, jobId:id, status:job.status, resultText: job.resultText || '', resultFile: job.resultFile || null });
    }

    if (req.method === 'GET' && url.pathname === '/') {
      res.writeHead(200, {'Content-Type':'text/plain; charset=utf-8'});
      return res.end('Eltawfer Local Agent is running. Use /api/health');
    }

    return json(res, 404, { ok:false, error:'not found' });
  } catch (e) {
    return json(res, 500, { ok:false, error: e && e.message ? e.message : String(e) });
  }
});

server.listen(PORT, '127.0.0.1', () => {
  console.log('Eltawfer Local Agent listening on http://127.0.0.1:' + PORT);
  console.log('Open /api/health for status, /api/browsers for detected browsers.');
});
