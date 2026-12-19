(function () {
  const i18n = {
    en: {
      nav_libs: 'Libraries',
      nav_start: 'Quick Start',
      hero_title: 'Tools for local-first AI agents.',
      hero_sub: 'A multi-agent workbench with persistent terminals, cross-platform computer automation CLIs, and a modular Node.js plugin runtime.',
      cta_start: 'Get Started',
      cta_github: 'View Harbors on GitHub',
      harbors_desc: 'Local-first multi-host, multi-agent workbench and persistent terminal. Zero prompt injection in project sessions, isolated Git worktrees, and full mobile parity over mutual TLS 1.3.',
      wb_workspaces: 'WORKSPACES',
      wb_user: 'Inspect build scripts and run architecture checks in this worktree.',
      wb_reply: 'Zero-injection native session active. Running pnpm check:arch against the 7-layer DAG and keeping PTY attached across reloads.',
      p1_t: 'Native Agent Experience',
      p1_d: 'Zero hidden prompt injection. Native approval cards and mode switching for Claude Code, Codex, Antigravity, and ACP.',
      p2_t: 'Persistent Daemon & PTY',
      p2_d: 'Headless background daemon with node:sqlite and @xterm/headless keeps sessions alive across reloads.',
      p3_t: 'Multi-Host & Mobile Parity',
      p3_d: 'Pair developer machines over mutual TLS 1.3 and control terminals from your phone with full feature parity.',
      p4_t: 'Decoupled Plugins',
      p4_d: 'Built-in personal Kanban extension is completely optional — assign Bots on dependency completion or turn it off.',
      at_desc: 'Seven independent CLI tools and eight Agent Skills for desktop & browser automation across macOS, Windows, and Linux. Every step returns structured JSON.',
      t_chrome: 'Browse pages, fill forms & extract Markdown',
      t_desktop: 'Find windows, native controls & clipboard',
      t_cu: 'Screenshots, OCR, mouse & keyboard control',
      t_term: 'Interactive programs & terminal sessions',
      t_doc: 'Read PDF / Office, create Word & Excel',
      t_media: 'Screen record, keyframes & audio processing',
      t_notify: 'Desktop alerts & team notifications',
      t_router: '+ 8th Skill: desktop-agent-router helps agents pick DOM, native control, or OCR automatically.',
      status_preview: 'PREVIEW',
      magnet_desc: 'Host-agnostic plugin runtime for Harbors-compatible Node.js 22.13+ ESM applications. Validates plugin manifests, loads entry points, manages lifecycle transitions, and isolates plugin-owned storage.',
      m_manifest: 'Validated runtime contract',
      m_life: 'Managed load / transition / dispose',
      m_store: 'Plugin-isolated storage scope',
      sec_libs: 'Libraries',
      d_ui: 'Lightweight Web UI component library with base controls and a node graph editor.',
      d_structures: 'Zero-dependency TypeScript data structures and scheduling utilities.',
      d_module: 'Minimal zero-dependency module lifecycle and state management for TypeScript / Node.js.',
      d_workflow: 'Configurable workspace & task runner for simplifying setup and build pipelines.',
      sec_qs: 'Install in under a minute',
      footer: 'Maintained by <a href="https://github.com/VisualSJ" target="_blank" rel="noreferrer">Sijie Wang (@VisualSJ)</a>'
    },
    zh: {
      nav_libs: '基础库',
      nav_start: '快速开始',
      hero_title: '为本地优先 AI Agent 打造的研发工具。',
      hero_sub: '包含多 Agent 协作与持久终端工作台、跨平台自动化 CLI 工具集，以及宿主无关的 Node.js 插件运行时。',
      cta_start: '快速开始',
      cta_github: '在 GitHub 查看 Harbors',
      harbors_desc: '本地优先的多机、多 Agent 协作与持久终端工作台。项目会话零提示词注入，内置隔离 Git Worktree，并基于 mTLS 1.3 提供完整移动端控制体验。',
      wb_workspaces: '工作区',
      wb_user: '检查当前 worktree 的构建脚本并运行架构依赖校验。',
      wb_reply: '零注入原生会话已连接。正在对 7 层 DAG 执行 pnpm check:arch，刷新页面终端保持在线。',
      p1_t: '原生 Agent 体验',
      p1_d: '零隐藏提示词注入，原生审批卡片与权限模式切换（Claude Code / Codex / Antigravity / ACP）。',
      p2_t: '持久守护进程与 PTY',
      p2_d: '基于 node:sqlite 与 @xterm/headless 的无头后台服务，页面刷新或重启后会话不中断。',
      p3_t: '多机互联与移动端一致',
      p3_d: '通过双向 TLS 1.3 配对多台开发机，手机浏览器具备与桌面端一致的完整终端与会话能力。',
      p4_t: '可插拔扩展',
      p4_d: '内置个人看板完全解耦，可按依赖自动唤起 Bot，也可一键停用插件。',
      at_desc: '7 个独立跨平台 CLI 工具 + 8 个 Agent Skills，覆盖 macOS、Windows、Linux 桌面与浏览器自动化，每步返回结构化 JSON。',
      t_chrome: '浏览网页、填表并提取 Markdown',
      t_desktop: '查找窗口、操作原生控件与剪贴板',
      t_cu: '截图、OCR 与键鼠控制',
      t_term: '交互式程序与终端会话管理',
      t_doc: '读取 PDF / Office，生成 Word 与 Excel',
      t_media: '录屏、提取关键帧与音频处理',
      t_notify: '桌面提醒与团队通知',
      t_router: '+ 第 8 个 Skill：desktop-agent-router 自动帮助 Agent 在 DOM、原生控件与 OCR 间路由。',
      status_preview: '早期预览',
      magnet_desc: '面向 Harbors 兼容应用的宿主无关 Node.js 22.13+ ESM 插件运行时，提供 manifest 校验、入口加载、生命周期管理与存储隔离。',
      m_manifest: '受校验的运行时契约',
      m_life: '加载 / 状态流转 / 销毁托管',
      m_store: '插件级独立存储隔离',
      sec_libs: '基础工具与组件库',
      d_ui: '轻量 Web UI 组件库，包含常用基础控件与节点图编辑器（Node Graph）。',
      d_structures: '零依赖 TypeScript 常用数据结构与调度小工具。',
      d_module: '零依赖的简易模块生命周期与状态管理库。',
      d_workflow: '基于配置的工作区与任务调度工具，简化初始化与构建流程。',
      sec_qs: '一分钟快速上手',
      footer: '由 <a href="https://github.com/VisualSJ" target="_blank" rel="noreferrer">Sijie Wang (@VisualSJ)</a> 维护'
    }
  };

  function applyLang(lang) {
    const dict = i18n[lang] || i18n.en;
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) {
        if (k === 'footer') el.innerHTML = dict[k];
        else el.textContent = dict[k];
      }
    });
    try { localStorage.setItem('ih-lang', lang); } catch (e) {}
  }

  applyLang(document.documentElement.getAttribute('data-lang') === 'zh' ? 'zh' : 'en');
  document.getElementById('lang-toggle').addEventListener('click', () => {
    applyLang(document.documentElement.getAttribute('data-lang') === 'zh' ? 'en' : 'zh');
  });

  document.getElementById('theme-toggle').addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('ih-theme', next); } catch (e) {}
  });

  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toastEl.hidden = true; }, 1900);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast('Copied to clipboard')).catch(() => showToast('Copy failed'));
    }
  }

  const heroCopy = document.getElementById('hero-copy');
  if (heroCopy) heroCopy.addEventListener('click', () => copyText(heroCopy.dataset.copy));

  // Interactive permission mode pills inside Harbors showcase frame
  const modeReadout = document.getElementById('wb-mode');
  document.querySelectorAll('.mode-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.mode-pill').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      if (modeReadout) modeReadout.textContent = btn.dataset.mode;
    });
  });

  // Tabbed quick-start commands (verified from real READMEs)
  const snippets = {
    harbors: `git clone https://github.com/itharbors/harbors.git\ncd harbors\npnpm install && pnpm build\npnpm start   # http://127.0.0.1:4310`,
    'at-unix': `curl -fsSL https://raw.githubusercontent.com/itharbors/agent-tools/main/install.sh | bash\nchrome-ctl help`,
    'at-win': `irm https://raw.githubusercontent.com/itharbors/agent-tools/main/install.ps1 | iex\nchrome-ctl help`,
    magnet: `git clone https://github.com/itharbors/magnet.git\ncd magnet\nnpm ci && npm run build`
  };

  let activeQs = 'harbors';
  const qsCode = document.getElementById('qs-code');
  document.querySelectorAll('.qs-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.qs-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      activeQs = tab.dataset.qs;
      if (qsCode) qsCode.textContent = snippets[activeQs];
    });
  });

  document.getElementById('qs-copy').addEventListener('click', () => copyText(snippets[activeQs]));
})();
