# Eltawfer Local Agent (v0.1 - Windows)

This is a local execution agent for **مكتبة التوفير AI Pro**.
It runs on your Windows PC and controls a real browser (Chrome/Edge/Brave/Opera/Firefox or bundled Playwright browser) to:
1. open an AI platform,
2. paste the prompt,
3. send it,
4. wait for the response,
5. extract and save the result.

> Important: This is an execution-assist agent. It does **not** bypass login/CAPTCHA/2FA. If login is required, sign in manually in the opened browser profile; the agent can continue.

## Install
1. Install **Node.js LTS** (https://nodejs.org/).
2. Extract this folder.
3. Double-click `RUN_AGENT.bat`.
   - First run will install npm dependencies.
4. (Optional) Run `INSTALL_PLAYWRIGHT_BROWSERS.bat` to install bundled Chromium/Firefox fallback.

## Use
- Keep the agent window open.
- Open AI Pro (the web app) and use automation. The app calls: `http://127.0.0.1:8787`.

## API (local)
- `GET /api/health` — status
- `GET /api/browsers` — detected browsers
- `GET /api/providers` — known providers
- `POST /api/run` — start a job
  body example:
  {
    "provider": "qwen",
    "url": "https://chat.qwen.ai/",
    "prompt": "...",
    "browser": "auto",
    "timeoutMs": 180000,
    "keepBrowserOpen": false,
    "profile": "qwen"
  }
- `GET /api/job/:id` — job status/logs
- `GET /api/result/:id` — extracted result

## Notes / limits (v0.1)
- Browser automation is best-effort (selectors differ per platform). Qwen/ChatGPT/Claude/Gemini/DeepSeek generic selectors included.
- For full "agent mode" on a specific platform, we can add per-provider adapters.
- Results are saved in `runs/`.
- Profiles (sessions/cookies) are stored in `profiles/` to avoid logging in every time.

## Security
- Agent listens only on `127.0.0.1`.
- No cloud upload by this agent.
