(function () {
  const i18n = {
    en: {
      nav_featured: 'Featured',
      nav_libraries: 'Libraries',
      badge: 'OPEN SOURCE ORGANIZATION',
      hero_lead: 'Local-first tooling for AI coding agents, cross-platform desktop & browser automation, and modular Node.js / TypeScript applications.',
      cta_harbors: 'Explore Harbors',
      cta_org: 'Browse Organization',
      stack_harbors: 'Workspace',
      stack_tools: 'Automation',
      stack_magnet: 'Runtime',
      sec_featured: 'Featured Projects',
      sec_libraries: 'Libraries',
      status_active: 'ACTIVE',
      status_preview: 'PREVIEW',
      desc_harbors: 'Local-first multi-host, multi-agent workspace and persistent terminal (Claude Code, Codex, Antigravity, ACP) with isolated Git worktrees.',
      desc_agent_tools: 'Seven cross-platform CLI tools and eight Agent Skills for desktop & browser automation across macOS, Windows, and Linux.',
      desc_magnet: 'Host-agnostic plugin runtime for Harbors-compatible Node.js 22+ applications with manifest validation and isolated storage.',
      desc_ui: 'Lightweight Web UI component library with base controls and a node graph editor.',
      desc_structures: 'Zero-dependency TypeScript data structures and scheduling utilities (event, queue, object-recycler, task-scheduler).',
      desc_module: 'Minimal zero-dependency module lifecycle and state management for TypeScript / Node.js.',
      desc_workflow: 'Configurable workspace & task runner for simplifying project setup and build pipelines.',
      footer_credit: 'Maintained by <a href="https://github.com/VisualSJ" target="_blank" rel="noreferrer">Sijie Wang (@VisualSJ)</a>'
    },
    zh: {
      nav_featured: '核心项目',
      nav_libraries: '基础库',
      badge: '开源组织',
      hero_lead: '专注于本地优先的 AI Agent 协作工作台、跨平台桌面与浏览器自动化工具，以及轻量 Node.js / TypeScript 基础设施。',
      cta_harbors: '探索 Harbors',
      cta_org: '浏览 GitHub 组织',
      stack_harbors: '工作台',
      stack_tools: '自动化',
      stack_magnet: '运行时',
      sec_featured: '核心项目',
      sec_libraries: '基础工具与组件库',
      status_active: '活跃维护',
      status_preview: '早期预览',
      desc_harbors: '本地优先的多机、多 Agent 协作与持久终端工作台，支持隔离 Git Worktree、Claude Code、Codex、Antigravity 与 ACP。',
      desc_agent_tools: '7 个跨平台桌面与浏览器自动化 CLI 工具与 8 个 Agent Skills，支持 macOS、Windows、Linux。',
      desc_magnet: '宿主无关的 Node.js 22+ 插件运行时，提供 manifest 校验、生命周期管理与存储隔离。',
      desc_ui: '轻量 Web UI 组件库，包含常用基础控件与节点图编辑器（Node Graph）。',
      desc_structures: '零依赖 TypeScript 常用数据结构与调度小工具（事件、队列、对象池、任务调度等）。',
      desc_module: '零依赖的简易模块生命周期与状态管理库。',
      desc_workflow: '基于配置的工作区与任务调度工具，用于简化工程初始化与构建流程。',
      footer_credit: '由 <a href="https://github.com/VisualSJ" target="_blank" rel="noreferrer">Sijie Wang (@VisualSJ)</a> 维护'
    }
  };

  function applyLang(lang) {
    const dict = i18n[lang] || i18n.en;
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k]) {
        if (k === 'footer_credit') el.innerHTML = dict[k];
        else el.textContent = dict[k];
      }
    });
    try { localStorage.setItem('ih-lang', lang); } catch (e) {}
  }

  applyLang(document.documentElement.getAttribute('data-lang') === 'zh' ? 'zh' : 'en');

  const langBtn = document.getElementById('lang-toggle');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-lang') === 'zh' ? 'en' : 'zh';
      applyLang(next);
    });
  }

  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem('ih-theme', next); } catch (e) {}
    });
  }

  // Subtle interactive node mesh background
  const canvas = document.getElementById('net-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width = 0, height = 0, dpr = 1, nodes = [];
  const pointer = { x: -9999, y: -9999, active: false };

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.min(Math.max(Math.floor((width * height) / 30000), 18), 48);
    if (!nodes.length || Math.abs(nodes.length - count) > 8) {
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.30,
        vy: (Math.random() - 0.5) * 0.30,
        r: 1.5 + Math.random() * 1.4
      }));
    }
  }

  window.addEventListener('resize', resize);
  window.addEventListener('mousemove', (e) => {
    pointer.x = e.clientX;
    pointer.y = e.clientY;
    pointer.active = true;
  });
  window.addEventListener('mouseleave', () => { pointer.active = false; });

  function draw() {
    const isLight = document.documentElement.getAttribute('data-theme') === 'light';
    const grid = isLight ? 'rgba(15, 23, 42, 0.04)' : 'rgba(148, 163, 184, 0.045)';
    const rgb = isLight ? '2, 132, 199' : '56, 189, 248';
    ctx.clearRect(0, 0, width, height);

    ctx.beginPath();
    ctx.strokeStyle = grid;
    ctx.lineWidth = 1;
    for (let x = 0; x <= width; x += 52) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, height); }
    for (let y = 0; y <= height; y += 52) { ctx.moveTo(0, y + 0.5); ctx.lineTo(width, y + 0.5); }
    ctx.stroke();

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      if (!reduced) {
        n.x += n.vx; n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
      }
      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dist = Math.hypot(n.x - m.x, n.y - m.y);
        if (dist < 140) {
          ctx.strokeStyle = `rgba(${rgb}, ${((1 - dist / 140) * 0.16).toFixed(3)})`;
          ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(m.x, m.y); ctx.stroke();
        }
      }
      if (pointer.active) {
        const dist = Math.hypot(n.x - pointer.x, n.y - pointer.y);
        if (dist < 175) {
          ctx.strokeStyle = `rgba(${rgb}, ${((1 - dist / 175) * 0.28).toFixed(3)})`;
          ctx.beginPath(); ctx.moveTo(n.x, n.y); ctx.lineTo(pointer.x, pointer.y); ctx.stroke();
        }
      }
      ctx.fillStyle = `rgba(${rgb}, ${isLight ? 0.42 : 0.48})`;
      ctx.beginPath(); ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2); ctx.fill();
    }

    if (!reduced) requestAnimationFrame(draw);
  }

  resize();
  draw();
})();
