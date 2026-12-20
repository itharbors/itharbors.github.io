(function () {
  'use strict';

  var I18N = {
    zh: {
      page_title: 'Harbors — 在多台电脑和手机上，并行跑原厂 Coding Agent',
      lang_btn: 'EN',
      btn_copy: '复制',
      copied_msg: '已复制到剪贴板',

      nav_preview: '预览',
      nav_features: '核心卖点',
      nav_start: '快速开始',
      nav_cta: '本地部署',

      hero_badge: '开源 · 本地优先 · 零提示词注入',
      hero_h1_main: '在多台电脑和手机上，并行跑原厂 Coding Agent',
      hero_h1_sub: '合盖不断连。',
      hero_lead: '把 Claude Code、Codex、Antigravity 和持久终端收进一个工作台——跨机切换、自动编排，出门也能用手机接力。',
      hero_cta_primary: '一分钟本地部署',
      hero_cta_secondary: 'GitHub 源码',

      tab_chat: '项目对话',
      tab_term: '持久终端',
      tab_bot: 'Bot 与委派',
      tab_tasks: '任务中心',
      vp_desktop: '桌面端',
      vp_mobile: '手机端',

      wb_search: '搜索工作台',
      wb_tasks: '任务中心',
      wb_bot_name: '研发 RD',
      wb_bot_sub: '8 会话 · 5 Worker',
      wb_projects: '项目',
      wb_proj_sub: 'main · mac',
      wb_hosts_online: '2 台在线',
      wb_side_btn: '/btw',

      side_title: '旁路问答 (/btw)',
      side_lock: '只读',
      side_answer: '写入终端前先校验前台进程组 ID，避免你正在编辑 vim 或看日志时被误打入命令。不影响主对话上下文。',
      side_quote: '❝ 引用回主对话',
      side_foot: '独立只读，随时关闭',

      cmdk_title: '搜索项目、Bot、会话与终端…',
      cmdk_1: '检查连接时效性',
      cmdk_2: '持久终端 (存活 18h)',
      cmdk_3: '研发 RD · 跨机测试回归',
      cmdk_4: '任务中心 · 今天',

      phone_chat: '对话',
      phone_term: '终端',
      m_s1: '检查连接时效性',
      m_s2: '>_ zsh · 持久终端',
      m_title: '离开工位，手机也能完整干活',
      m_desc: '不只是看通知。手机浏览器里照样切换权限、批准工具、敲终端、管项目。',
      m_b1: '点左上角 <strong>☰ harbors</strong> 一次呼出全部项目与会话',
      m_b2: '终端自带 <strong>Esc / Tab / Ctrl+C / 方向键</strong> 辅助键条',
      m_b3: '6 位验证码配对，无需安装根证书',

      feat_title: '为什么用 Harbors',
      feat_sub: '别再人肉连 SSH、挨个切工具、当 Agent 之间的复制粘贴搬运工。',

      th_scene: '核心能力',
      th_before: '多原生 Agent 客户端',
      th_after: '用 Harbors',
      c1_dim: '多电脑统一',
      c1_before: '家里的 Mac、公司的 Linux、云主机各管各的；切机器先连 SSH、找目录。',
      c1_after: '一个入口管所有机器。所有项目和会话汇聚同一侧栏，点哪台切哪台；远端离线安静标灰点，不弹窗刷屏。',
      c2_dim: '多 Agent 切换',
      c2_before: 'Claude Code、Codex、Antigravity 各一套窗口和习惯，换个模型像换了个工作台。',
      c2_after: '同一工作台自由切引擎。原厂 CLI 直通、零提示词注入，权限模式和 / @ $ 命令保持官方手感。',
      c3_dim: '跨机 / 多 Agent 编排',
      c3_before: '你得当搬运工——等 A 写完代码，再自己切到另一台机器贴给 B 跑测试。',
      c3_after: '一句话自动派活。本机自动拉起隔离 Worktree 的 Worker，跨机可 1 跳委派给远端 Bot；结果自动回传，严禁嵌套失控与自批权限。',
      c4_dim: '离开工位不中断',
      c4_before: '一离开电脑就看不到哪台机器卡住了，手机连 SSH 根本没法管。',
      c4_after: '关页不断，手机照管。桌面与手机浏览器 100% 业务对等，出门也能批权限、切机器、敲终端。',

      bot_note: '需要长期记忆时，还能给每个常驻 Bot 维护透明的 Markdown 规则，不用每次新开对话重复交代。',

      arch_note: '想了解架构分层、通信协议与安全边界？',
      arch_link: '查看技术文档 ↗',

      qs_title: '一分钟本地部署',
      qs_desc: '无需云账号或外部数据库，所有代码与会话留在你自己的机器上。',
      qs_t1: '安装与启动',
      qs_t2: '命令行调用',
      qs_req: '环境要求',
      qs_py: '推荐（原生 PTY）',

      f_docs: '文档',
      footer_copy: 'Apache-2.0 License'
    },

    en: {
      page_title: 'Harbors — Run Native Coding Agents Across Every Machine',
      lang_btn: '中文',
      btn_copy: 'Copy',
      copied_msg: 'Copied to clipboard',

      nav_preview: 'Preview',
      nav_features: 'Why Harbors',
      nav_start: 'Quick Start',
      nav_cta: 'Get Started',

      hero_badge: 'Open Source · Local-First · Zero Prompt Injection',
      hero_h1_main: 'Run native coding agents across every machine',
      hero_h1_sub: 'Close your lid. Keep going.',
      hero_lead: 'Bring Claude Code, Codex, Antigravity, and persistent terminals into one workbench—switch across machines, orchestrate agents, and stay in control from your phone.',
      hero_cta_primary: 'Deploy in 60s',
      hero_cta_secondary: 'GitHub',

      tab_chat: 'Project Chat',
      tab_term: 'Persistent PTY',
      tab_bot: 'Bot & Delegation',
      tab_tasks: 'Task Center',
      vp_desktop: 'Desktop',
      vp_mobile: 'Mobile',

      wb_search: 'Search',
      wb_tasks: 'Tasks',
      wb_bot_name: 'Eng RD',
      wb_bot_sub: '8 chats · 5 Workers',
      wb_projects: 'PROJECTS',
      wb_proj_sub: 'main · mac',
      wb_hosts_online: '2 online',
      wb_side_btn: '/btw',

      side_title: 'Side Q&A (/btw)',
      side_lock: 'Read-only',
      side_answer: 'Verifies the active foreground process group before writing to the PTY so commands never corrupt open vim or less buffers. Main context stays clean.',
      side_quote: '❝ Quote to main chat',
      side_foot: 'Isolated read-only panel',

      cmdk_title: 'Search projects, Bots, chats & terminals…',
      cmdk_1: 'Check connection expiry',
      cmdk_2: 'Persistent PTY (up 18h)',
      cmdk_3: 'Eng RD · Cross-host regression',
      cmdk_4: 'Tasks · Today',

      phone_chat: 'Chat',
      phone_term: 'Terminal',
      m_s1: 'Check connection expiry',
      m_s2: '>_ zsh · Persistent PTY',
      m_title: 'Full workbench right on your phone',
      m_desc: 'Not just read-only alerts. Switch modes, approve tool calls, type in persistent terminals, and manage repos on the go.',
      m_b1: 'Tap <strong>☰ harbors</strong> to jump between every project and chat',
      m_b2: 'Built-in <strong>Esc / Tab / Ctrl+C / Arrows</strong> helper bar',
      m_b3: '6-digit pairing code — no root certificates needed',

      feat_title: 'Why Harbors',
      feat_sub: 'Stop SSH-hopping, juggling separate CLI windows, and copy-pasting between agents by hand.',

      th_scene: 'Core capability',
      th_before: 'Standalone agent CLIs',
      th_after: 'With Harbors',
      c1_dim: 'Unified multi-host',
      c1_before: 'Your Mac, Linux box, and cloud VM each live separately; switching means SSH and hunting down paths.',
      c1_after: 'One entry for every machine. Projects and chats share one sidebar; offline hosts show a quiet grey dot with zero alert spam.',
      c2_dim: 'Multi-agent switching',
      c2_before: 'Claude Code, Codex, and Antigravity each mean different windows and habits—switching models breaks flow.',
      c2_after: 'Switch engines inside the same workbench. Official CLIs pass straight through with zero prompt injection and native / @ $ commands.',
      c3_dim: 'Cross-host orchestration',
      c3_before: 'You act as the courier—wait for Agent A, then paste its output to Agent B on another machine to test.',
      c3_after: 'Delegate in one sentence. Local work spins up isolated worktree Workers; remote work dispatches 1-hop to peer Bots with results returned automatically and self-approval blocked.',
      c4_dim: 'Away from your desk',
      c4_before: 'Step away and you lose sight of stalled machines; SSH on a phone screen is barely usable.',
      c4_after: 'Close your lid, keep full control. Desktop and phone share 100% parity—approve calls, switch hosts, and drive terminals on the go.',

      bot_note: 'When you want persistent context, give each Bot plain Markdown rules so you never repeat instructions across new chats.',

      arch_note: 'Want architecture diagrams, wire protocol specs, and security boundaries?',
      arch_link: 'Read the docs ↗',

      qs_title: 'Deploy locally in 60 seconds',
      qs_desc: 'No cloud account or external database. Every repo and session stays on your hardware.',
      qs_t1: 'Install & Start',
      qs_t2: 'CLI Usage',
      qs_req: 'Requirements',
      qs_py: 'Recommended (POSIX PTY)',

      f_docs: 'Docs',
      footer_copy: 'Apache-2.0 License'
    }
  };

  var HTML_KEYS = { m_b1: true, m_b2: true, footer_copy: true };
  var MODES = ['Plan', 'Accept Edits', 'Auto', 'Turbo'];
  var DESKTOP_DESIGN_W = 1060;
  var MOBILE_AUTO_BP = 900;
  var userPickedViewport = false;

  var state = {
    lang: document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'zh',
    theme: document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark',
    scenario: 'bot',
    viewport: window.innerWidth < MOBILE_AUTO_BP ? 'mobile' : 'desktop',
    focusMode: false,
    sideOpen: false,
    quotedToMain: false,
    toolApproved: false,
    modeIdx: 2, // 'Auto' (matches live screenshot)
    botFoldOpen: false,
    termHistory: [],
    taskDone: { t1: false, t2: false, t3: true },
    phoneView: 'chat',
    phoneLastKey: 'pnpm check:arch',
    activeQs: 'launch'
  };

  /* Toast & Clipboard */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 1900);
  }

  function copyText(text) {
    var dict = I18N[state.lang] || I18N.zh;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(dict.copied_msg);
      }).catch(function () {
        fallbackCopy(text, dict.copied_msg);
      });
    } else {
      fallbackCopy(text, dict.copied_msg);
    }
  }

  function fallbackCopy(text, msg) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); showToast(msg); } catch (e) {}
    document.body.removeChild(ta);
  }

  /* Pill composer helper matching live Harbors */
  function composerHtml(placeholder) {
    var mode = MODES[state.modeIdx];
    var modeCls = 'hb-mode-chip' + (mode === 'Turbo' ? ' turbo' : '');
    var quoteHtml = state.quotedToMain
      ? '<div class="hb-quote-strip"><span>❝ ' + (state.lang === 'zh' ? '引用：fenced-write.ts 前台进程组校验' : 'Quote: fenced-write.ts pgid check') + '</span><button id="wb-clear-quote" type="button" style="border:0;background:transparent;color:inherit;cursor:pointer;">✕</button></div>'
      : '';
    return (
      '<div class="hb-composer-wrap">' +
        quoteHtml +
        '<div class="hb-pill-composer">' +
          '<button class="hb-attach-btn" type="button" aria-label="Attach">' +
            '<svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M10.8 4.4L5.6 9.6a1.7 1.7 0 0 0 2.4 2.4l5.6-5.6a3.1 3.1 0 0 0-4.4-4.4L3.6 7.6a4.5 4.5 0 0 0 6.4 6.4l3.6-3.6"></path></svg>' +
          '</button>' +
          '<span class="hb-composer-placeholder">' + placeholder + '</span>' +
          '<button id="wb-mode-cycle" class="' + modeCls + '" type="button" title="Click to switch mode">' + mode + '</button>' +
          '<button id="wb-send-demo" class="hb-send-circle" type="button" aria-label="Send">↑</button>' +
        '</div>' +
      '</div>'
    );
  }

  /* Render Desktop 3-Column Workbench */
  var desktopViewportEl = document.getElementById('wb-desktop-viewport');
  var desktopStageEl = document.getElementById('wb-desktop-stage');
  var mobileStageEl = document.getElementById('wb-mobile-stage');

  function syncDesktopScale() {
    if (!desktopViewportEl || !desktopStageEl) return;
    if (state.viewport !== 'desktop') {
      desktopViewportEl.classList.remove('is-scaled');
      desktopViewportEl.style.height = '';
      return;
    }
    var availW = desktopViewportEl.clientWidth;
    if (availW > 0 && availW < DESKTOP_DESIGN_W) {
      var scale = availW / DESKTOP_DESIGN_W;
      desktopStageEl.style.width = DESKTOP_DESIGN_W + 'px';
      desktopStageEl.style.transform = 'scale(' + scale + ')';
      desktopViewportEl.classList.add('is-scaled');
      desktopViewportEl.style.height = Math.ceil(desktopStageEl.offsetHeight * scale) + 'px';
    } else {
      desktopViewportEl.classList.remove('is-scaled');
      desktopViewportEl.style.height = '';
      desktopStageEl.style.width = '';
      desktopStageEl.style.transform = '';
    }
  }

  function renderDesktop() {
    var zh = state.lang === 'zh';
    var col2Head = document.getElementById('wb-col2-heading');
    var col2List = document.getElementById('wb-col2-list');
    var mainTitle = document.getElementById('wb-main-title');
    var mainScope = document.getElementById('wb-main-scope');
    var pane = document.getElementById('wb-primary-pane');
    var sideBtn = document.getElementById('wb-side-toggle');
    var canvasWrap = document.getElementById('wb-canvas-wrap');

    document.querySelectorAll('.scenario-tab').forEach(function (btn) {
      var active = btn.getAttribute('data-scenario') === state.scenario;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    // Highlight Col 1 active item
    document.querySelectorAll('.hb-scope-card, .hb-nav-row').forEach(function (el) {
      el.classList.remove('active');
    });
    if (state.scenario === 'bot') {
      var botCard = document.querySelector('.hb-scope-card[data-goto-scenario="bot"]');
      if (botCard) botCard.classList.add('active');
    } else if (state.scenario === 'tasks') {
      var taskNav = document.querySelector('.hb-nav-row[data-goto-scenario="tasks"]');
      if (taskNav) taskNav.classList.add('active');
    } else {
      var projCard = document.querySelector('.hb-scope-card[data-goto-scenario="chat"]');
      if (projCard) projCard.classList.add('active');
    }

    var showSide = state.scenario === 'chat' && state.sideOpen;
    canvasWrap.classList.toggle('side-open', showSide);
    sideBtn.hidden = state.scenario !== 'chat';
    sideBtn.classList.toggle('active', showSide);
    pane.style.padding = '';

    if (state.scenario === 'chat') {
      col2Head.textContent = 'harbors';
      mainTitle.textContent = zh ? '检查连接时效性' : 'Check connection expiry';
      mainScope.textContent = 'harbors';

      col2List.innerHTML = [
        '<div class="hb-group-head"><span>' + (zh ? '会话' : 'Sessions') + '</span><span class="hb-sec-num">4</span></div>',
        '<button class="hb-sess-card active" type="button" data-sub-go="chat">',
        '  <span class="hb-sess-title">' + (zh ? '检查连接时效性' : 'Check connection expiry') + '</span>',
        '  <span class="hb-sess-time">' + (zh ? '3分钟前' : '3m') + '</span>',
        '</button>',
        '<div class="hb-sub-row">↳ ' + (zh ? '已完成 1 个委派' : '1 completed delegation') + '</div>',
        '<button class="hb-sess-card" type="button" data-sub-go="chat">',
        '  <span class="hb-sess-title">' + (zh ? '整理远端连接状态' : 'Refine remote status') + '</span>',
        '  <span class="hb-sess-time">' + (zh ? '34分钟前' : '34m') + '</span>',
        '</button>',
        '<button class="hb-sess-card" type="button" data-sub-go="terminal">',
        '  <span class="s-dot ok"></span>',
        '  <span class="hb-sess-title mono">&gt;_ zsh</span>',
        '  <span class="hb-sess-time">18h</span>',
        '</button>',
        '<div class="hb-section-fold"><span>▸ ' + (zh ? '更早' : 'Earlier') + '</span><span class="hb-sec-num">2</span></div>',
        '<div class="hb-section-fold"><span>▸ ' + (zh ? '已归档' : 'Archived') + '</span><span class="hb-sec-num">6</span></div>'
      ].join('');

      var approval = state.toolApproved
        ? '<div class="hb-approval-bar approved"><span>✓ ' + (zh ? '已执行：pnpm check:arch — 0 violations (0.8s)' : 'Ran: pnpm check:arch — 0 violations (0.8s)') + '</span></div>'
        : '<div class="hb-approval-bar"><span>⚡ <span class="mono">Bash · pnpm check:arch</span></span><button id="wb-approve-btn" class="hb-approve-btn" type="button">' + (zh ? '允许执行' : 'Allow') + '</button></div>';

      pane.innerHTML = [
        '<div class="hb-stream">',
        '  <div class="hb-user-bubble">' + (zh ? '检查连接过期提示，并确认终端写入防误触是否生效。' : 'Check invite expiry UX and verify the terminal write guard.') + '</div>',
        '  <div class="hb-agent-block">',
        '    <h4>' + (zh ? '一、已完成修改' : '1. Summary of changes') + '</h4>',
        '    <ul>',
        '      <li>' + (zh
                ? '在 <code class="hb-file-chip">nodes.ts</code> 与 <code class="hb-file-chip">LanManager.tsx</code> 补齐过期倒计时与一键重新生成。'
                : 'Added expiry countdown and one-click regenerate in <code class="hb-file-chip">nodes.ts</code> and <code class="hb-file-chip">LanManager.tsx</code>.') + '</li>',
        '      <li>' + (zh
                ? '在 <code class="hb-file-chip">fenced-write.ts</code> 增加前台进程组校验，编辑 vim 时自动拦截后台注入。'
                : 'Added foreground process-group check in <code class="hb-file-chip">fenced-write.ts</code> to protect active vim sessions.') + '</li>',
        '    </ul>',
        '    <div class="hb-code-card">',
        '      <div class="hb-code-head"><span>pty/internal/fenced-write.ts</span><span style="color:#7ee787">+2 -1</span></div>',
        '      <div class="hb-diff-line del">- ptyMaster.write(chunk);</div>',
        '      <div class="hb-diff-line add">+ if (expectedPgid &amp;&amp; probePgid(fd) !== expectedPgid) return { fenced: true };</div>',
        '      <div class="hb-diff-line add">+ ptyMaster.write(chunk);</div>',
        '    </div>',
        approval,
        '  </div>',
        '</div>',
        composerHtml(zh ? '向 Agent 提问…' : 'Ask Agent…')
      ].join('');

      var ab = document.getElementById('wb-approve-btn');
      if (ab) ab.addEventListener('click', function () { state.toolApproved = true; renderDesktop(); });

    } else if (state.scenario === 'terminal') {
      col2Head.textContent = 'harbors';
      mainTitle.textContent = 'zsh';
      mainScope.textContent = zh ? '持久终端 · 存活 18h' : 'Persistent PTY · up 18h';
      pane.style.padding = '0';

      col2List.innerHTML = [
        '<div class="hb-group-head"><span>' + (zh ? '终端' : 'Terminals') + '</span><span class="hb-sec-num">1</span></div>',
        '<button class="hb-sess-card active" type="button">',
        '  <span class="s-dot ok"></span>',
        '  <span class="hb-sess-title mono">&gt;_ zsh · pnpm test</span>',
        '  <span class="hb-sess-time">live</span>',
        '</button>',
        '<div class="hb-group-head" style="margin-top:8px;"><span>' + (zh ? '会话' : 'Sessions') + '</span></div>',
        '<button class="hb-sess-card" type="button" data-sub-go="chat">',
        '  <span class="hb-sess-title">' + (zh ? '检查连接时效性' : 'Check connection expiry') + '</span>',
        '  <span class="hb-sess-time">' + (zh ? '3分钟前' : '3m') + '</span>',
        '</button>'
      ].join('');

      var extra = state.termHistory.map(function (e) {
        return '<div><span class="term-ok">➜</span> <span class="term-cyan">harbors</span> $ ' + e.cmd + '</div><div class="term-muted">' + e.out + '</div>';
      }).join('');

      pane.innerHTML = [
        '<div class="wb-term-view">',
        '  <div>',
        '    <div class="term-muted"># ' + (zh ? '关网页、合盖、重启服务，这个终端依然活着' : 'Survives reloads, lid closes, and daemon restarts') + '</div>',
        '    <div><span class="term-ok">➜</span> <span class="term-cyan">harbors</span> $ harbor ws create feat/pty-guard</div>',
        '    <div class="term-muted">✓ Created isolated worktree at ~/.harbor/worktrees/feat-pty-guard</div>',
        '    <div><span class="term-ok">➜</span> <span class="term-cyan">harbors</span> $ pnpm check</div>',
        '    <div class="term-muted">✓ build · ✓ check:arch · ✓ vitest (all green)</div>',
        extra,
        '  </div>',
        '  <div class="term-bar">',
        '    <span class="term-muted" style="font-size:11px;">' + (zh ? '点一下试跑：' : 'Try:') + '</span>',
        '    <button class="term-btn" type="button" data-tcmd="status">harbor daemon status</button>',
        '    <button class="term-btn" type="button" data-tcmd="ws">harbor ws list</button>',
        '  </div>',
        '</div>'
      ].join('');

      pane.querySelectorAll('.term-btn').forEach(function (b) {
        b.addEventListener('click', function () {
          var k = b.getAttribute('data-tcmd');
          var map = {
            status: { cmd: 'harbor daemon status', out: 'running (uptime 6d 14h) · 3 chats · 1 active PTY' },
            ws: { cmd: 'harbor ws list', out: '1. harbors (main · mac)   2. feat/pty-guard (worktree · clean)' }
          };
          state.termHistory = state.termHistory.slice(-2).concat([map[k]]);
          renderDesktop();
        });
      });

    } else if (state.scenario === 'bot') {
      col2Head.textContent = zh ? '研发 RD' : 'Eng RD';
      mainTitle.textContent = zh ? '跨机测试回归' : 'Cross-host regression';
      mainScope.textContent = zh ? '研发 RD' : 'Eng RD';

      var folded = state.botFoldOpen
        ? '<div class="hb-sub-row">✓ ' + (zh ? '核对帧头协议' : 'Verified frame header') + '</div>'
        : '';

      col2List.innerHTML = [
        '<div class="hb-group-head"><span>' + (zh ? '会话' : 'Sessions') + '</span><span class="hb-sec-num">6</span></div>',
        '<button class="hb-sess-card active" type="button">',
        '  <span class="hb-sess-title">' + (zh ? '跨机测试回归' : 'Cross-host regression') + '</span>',
        '  <span class="hb-sess-time">' + (zh ? '14分钟前' : '14m') + '</span>',
        '</button>',
        '<button id="wb-fold-btn" class="hb-sub-row" type="button">' + (state.botFoldOpen ? '▾ ' : '↳ ') + (zh ? '已完成 1 个委派' : '1 completed delegation') + '</button>',
        folded,
        '<button class="hb-sess-card" type="button">',
        '  <span class="hb-sess-title">' + (zh ? '前端布局整理' : 'Frontend layout pass') + '</span>',
        '  <span class="hb-sess-time">' + (zh ? '44分钟前' : '44m') + '</span>',
        '</button>',
        '<div class="hb-section-fold"><span>▸ ' + (zh ? '更早' : 'Earlier') + '</span><span class="hb-sec-num">2</span></div>'
      ].join('');

      pane.innerHTML = [
        '<div class="hb-stream">',
        '  <div class="hb-user-bubble">' + (zh ? '按我们的规范更新接口字段，并让 linux 机器跑一次测试。' : 'Update the API fields per our rules and run tests on the Linux box.') + '</div>',
        '  <div class="hb-agent-block">',
        '    <h4>' + (zh ? '已自动派发' : 'Dispatched') + '</h4>',
        '    <ul>',
        '      <li>' + (zh ? '本机隔离分支：<code class="hb-file-chip">feat/api-v2</code> — 正在运行' : 'Local worktree: <code class="hb-file-chip">feat/api-v2</code> — running') + '</li>',
        '      <li>' + (zh ? '远端主机 <code class="hb-file-chip">linux-dev</code> — 全部测试通过' : 'Remote host <code class="hb-file-chip">linux-dev</code> — all tests passed') + '</li>',
        '    </ul>',
        '  </div>',
        '</div>',
        composerHtml(zh ? '继续交代跨项目任务…' : 'Assign another task…')
      ].join('');

      var fb = document.getElementById('wb-fold-btn');
      if (fb) fb.addEventListener('click', function () { state.botFoldOpen = !state.botFoldOpen; renderDesktop(); });

    } else if (state.scenario === 'tasks') {
      col2Head.textContent = zh ? '任务中心' : 'Tasks';
      mainTitle.textContent = zh ? '今天' : 'Today';
      mainScope.textContent = zh ? '可选扩展' : 'Optional';

      col2List.innerHTML = [
        '<button class="hb-sess-item" type="button"><span>' + (zh ? '收件箱' : 'Inbox') + '</span><span class="hb-item-count">2</span></button>',
        '<button class="hb-sess-item active" type="button"><span>' + (zh ? '今天' : 'Today') + '</span><span class="hb-item-count">2</span></button>',
        '<button class="hb-sess-item" type="button"><span>' + (zh ? '进行中' : 'In Progress') + '</span><span class="hb-item-count">1</span></button>',
        '<button class="hb-sess-item" type="button"><span>' + (zh ? '已完成' : 'Logbook') + '</span></button>'
      ].join('');

      function row(id, title, pill, hot) {
        var done = !!state.taskDone[id];
        return '<div class="hb-task-row' + (done ? ' done' : '') + '" data-tid="' + id + '">' +
          '<span class="hb-check">' + (done ? '✓' : '') + '</span>' +
          '<span class="hb-task-title">' + title + '</span>' +
          (pill ? '<span class="hb-task-pill' + (hot ? ' hot' : '') + '">' + pill + '</span>' : '') +
        '</div>';
      }

      pane.innerHTML = [
        '<div class="hb-stream">',
        '  <div class="hb-task-list">',
        row('t1', zh ? '核对连接过期提示与测试' : 'Verify invite expiry UX & tests', zh ? '● 待授权' : '● Approval', true),
        row('t2', zh ? '整理官网文案与交互预览' : 'Tighten landing page copy & preview', zh ? '今天' : 'Today', false),
        row('t3', zh ? '验证手机端终端辅助键条' : 'Verify mobile terminal helper keys', zh ? '已完成' : 'Done', false),
        '  </div>',
        '</div>',
        composerHtml(zh ? '按 N 快速新建任务（不需要可一行命令关掉）…' : 'Press N to add a task (optional plugin)…')
      ].join('');

      pane.querySelectorAll('.hb-task-row').forEach(function (r) {
        r.addEventListener('click', function () {
          var id = r.getAttribute('data-tid');
          state.taskDone[id] = !state.taskDone[id];
          renderDesktop();
        });
      });
    }

    // Common composer & sub-nav bindings
    var mc = document.getElementById('wb-mode-cycle');
    if (mc) mc.addEventListener('click', function () {
      state.modeIdx = (state.modeIdx + 1) % MODES.length;
      renderDesktop();
    });
    var sd = document.getElementById('wb-send-demo');
    if (sd) sd.addEventListener('click', function () {
      showToast(zh ? '当前为交互演示 · 本地运行 pnpm start 即可真实对话' : 'Interactive demo — run pnpm start locally to chat for real');
    });
    var cq = document.getElementById('wb-clear-quote');
    if (cq) cq.addEventListener('click', function () {
      state.quotedToMain = false;
      renderDesktop();
    });

    col2List.querySelectorAll('[data-sub-go]').forEach(function (el) {
      el.addEventListener('click', function () {
        state.scenario = el.getAttribute('data-sub-go');
        renderDesktop();
      });
    });

    syncDesktopScale();
  }

  /* Render Mobile View */
  function renderMobile() {
    var zh = state.lang === 'zh';
    var area = document.getElementById('phone-content-area');
    if (!area) return;

    document.querySelectorAll('.phone-view-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-phone-view') === state.phoneView);
    });

    if (state.phoneView === 'chat') {
      area.innerHTML = [
        '<div style="padding:14px;display:flex;flex-direction:column;gap:10px;font-size:12.5px;">',
        '  <div class="hb-user-bubble" style="max-width:88%;font-size:12px;">' + (zh ? '在手机上帮我跑一下测试。' : 'Run the test suite from my phone.') + '</div>',
        '  <div class="hb-agent-block" style="font-size:12px;">',
        '    <div>' + (zh ? '全部测试通过，工作树干净。底栏可随时切换权限模式。' : 'All tests passed. Worktree is clean. Switch modes below anytime.') + '</div>',
        '  </div>',
        '</div>',
        '<div style="padding:10px;border-top:1px solid var(--border-subtle);background:var(--bg-rail);">',
        '  <div class="hb-pill-composer" style="height:38px;">',
        '    <span class="hb-composer-placeholder" style="padding-left:8px;font-size:12px;">' + (zh ? '向 Agent 提问…' : 'Ask Agent…') + '</span>',
        '    <span class="hb-mode-chip" style="font-size:11px;">' + MODES[state.modeIdx] + '</span>',
        '    <span class="hb-send-circle" style="width:26px;height:26px;font-size:12px;">↑</span>',
        '  </div>',
        '</div>'
      ].join('');
    } else {
      area.innerHTML = [
        '<div style="flex:1;background:#18181a;color:#dfe4ed;padding:14px;font-family:var(--font-mono);font-size:11.5px;line-height:1.7;">',
        '  <div style="color:#858796;"># persistent PTY</div>',
        '  <div><span style="color:#34d399;">➜</span> harbors $ harbor daemon status</div>',
        '  <div style="color:#9898a3;">running · 2 hosts online</div>',
        '  <div><span style="color:#34d399;">➜</span> harbors $ <span style="color:#89c2ff;">' + state.phoneLastKey + '</span></div>',
        '</div>',
        '<div class="phone-keybar">' +
          ['Esc', 'Tab', '^C', '↑', '↓', '←', '→'].map(function (k) {
            return '<button class="phone-key" type="button" data-pk="' + k + '">' + k + '</button>';
          }).join('') +
        '</div>'
      ].join('');

      area.querySelectorAll('.phone-key').forEach(function (k) {
        k.addEventListener('click', function () {
          var key = k.getAttribute('data-pk');
          var map = { Esc: 'vim: normal mode', Tab: 'pnpm check:arch', '^C': '^C', '↑': 'harbor ws list', '↓': 'harbor session list', '←': 'pnpm test', '→': 'harbor daemon restart' };
          state.phoneLastKey = map[key] || key;
          renderMobile();
        });
      });
    }
  }

  /* Quick Start */
  var QS_SNIPPETS = {
    launch: 'git clone https://github.com/itharbors/harbors.git\ncd harbors\npnpm install && pnpm build\npnpm start   # http://127.0.0.1:4310',
    cli: 'harbor ws create feat/auth --repo ~/app\nharbor session start --project feat/auth --kind codex --prompt "Run tests" --wait\nharbor daemon status'
  };

  function renderQs() {
    var el = document.getElementById('qs-code-block');
    if (el) el.textContent = QS_SNIPPETS[state.activeQs] || QS_SNIPPETS.launch;
    document.querySelectorAll('.qs-tab-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-qs') === state.activeQs);
    });
  }

  /* Language & Theme */
  function applyLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'zh';
    var dict = I18N[state.lang];
    document.documentElement.setAttribute('data-lang', state.lang);
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.title = dict.page_title;
    var lb = document.getElementById('lang-toggle');
    if (lb) lb.textContent = dict.lang_btn;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (dict[k] !== undefined) {
        if (HTML_KEYS[k]) el.innerHTML = dict[k];
        else el.textContent = dict[k];
      }
    });

    try { localStorage.setItem('harbors-site-lang', state.lang); } catch (e) {}
    renderDesktop();
    renderMobile();
  }

  function applyTheme(theme) {
    state.theme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    var meta = document.getElementById('meta-theme-color');
    if (meta) meta.setAttribute('content', state.theme === 'light' ? '#eceef2' : '#19191c');
    try { localStorage.setItem('harbors-site-theme', state.theme); } catch (e) {}
  }

  /* Viewport switcher */
  function setViewport(vp) {
    state.viewport = vp === 'mobile' ? 'mobile' : 'desktop';
    document.querySelectorAll('.vp-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-vp') === state.viewport);
    });
    if (desktopViewportEl) desktopViewportEl.hidden = state.viewport !== 'desktop';
    if (desktopStageEl) desktopStageEl.hidden = state.viewport !== 'desktop';
    if (mobileStageEl) mobileStageEl.hidden = state.viewport !== 'mobile';
    syncDesktopScale();
    if (state.viewport === 'desktop' && typeof requestAnimationFrame === 'function') {
      requestAnimationFrame(syncDesktopScale);
    }
  }

  /* Bindings */
  document.getElementById('lang-toggle').addEventListener('click', function () {
    applyLanguage(state.lang === 'zh' ? 'en' : 'zh');
  });
  document.getElementById('theme-toggle').addEventListener('click', function () {
    applyTheme(state.theme === 'light' ? 'dark' : 'light');
  });
  document.getElementById('hero-copy-btn').addEventListener('click', function () {
    copyText('git clone https://github.com/itharbors/harbors.git && cd harbors && pnpm install && pnpm build && pnpm start');
  });

  document.querySelectorAll('.scenario-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      state.scenario = tab.getAttribute('data-scenario');
      if (state.viewport !== 'desktop') {
        userPickedViewport = true;
        setViewport('desktop');
      }
      renderDesktop();
    });
  });

  document.querySelectorAll('[data-goto-scenario]').forEach(function (row) {
    row.addEventListener('click', function () {
      state.scenario = row.getAttribute('data-goto-scenario');
      renderDesktop();
    });
  });

  document.getElementById('wb-col2-plus').addEventListener('click', function () {
    state.scenario = 'chat';
    state.toolApproved = false;
    renderDesktop();
  });

  function toggleFocus() {
    state.focusMode = !state.focusMode;
    document.getElementById('wb-shell').classList.toggle('focus-mode', state.focusMode);
    syncDesktopScale();
  }
  document.getElementById('wb-focus-toggle').addEventListener('click', toggleFocus);
  document.getElementById('wb-collapse-rail').addEventListener('click', toggleFocus);

  document.getElementById('wb-side-toggle').addEventListener('click', function () {
    state.sideOpen = !state.sideOpen;
    renderDesktop();
  });
  document.getElementById('wb-quote-to-main').addEventListener('click', function () {
    state.quotedToMain = true;
    state.sideOpen = false;
    renderDesktop();
  });

  var cmdk = document.getElementById('wb-cmdk-overlay');
  document.getElementById('wb-open-cmdk').addEventListener('click', function () { cmdk.hidden = false; });
  document.getElementById('wb-close-cmdk').addEventListener('click', function () { cmdk.hidden = true; });
  cmdk.addEventListener('click', function (e) { if (e.target === cmdk) cmdk.hidden = true; });
  document.querySelectorAll('[data-cmdk-go]').forEach(function (item) {
    item.addEventListener('click', function () {
      state.scenario = item.getAttribute('data-cmdk-go');
      cmdk.hidden = true;
      renderDesktop();
    });
  });

  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k' && state.viewport === 'desktop') {
      e.preventDefault();
      cmdk.hidden = !cmdk.hidden;
    } else if (e.key === 'Escape') {
      if (!cmdk.hidden) cmdk.hidden = true;
      else if (state.sideOpen) { state.sideOpen = false; renderDesktop(); }
    }
  });

  document.querySelectorAll('.vp-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      userPickedViewport = true;
      setViewport(btn.getAttribute('data-vp'));
    });
  });

  window.addEventListener('resize', function () {
    if (!userPickedViewport) {
      var pref = window.innerWidth < MOBILE_AUTO_BP ? 'mobile' : 'desktop';
      if (pref !== state.viewport) { setViewport(pref); return; }
    }
    syncDesktopScale();
  });

  if (typeof ResizeObserver === 'function' && desktopViewportEl && desktopStageEl) {
    var scaleRaf = 0;
    var ro = new ResizeObserver(function () {
      if (state.viewport !== 'desktop') return;
      if (scaleRaf) cancelAnimationFrame(scaleRaf);
      scaleRaf = requestAnimationFrame(function () {
        scaleRaf = 0;
        syncDesktopScale();
      });
    });
    ro.observe(desktopViewportEl);
    ro.observe(desktopStageEl);
  }

  var drawer = document.getElementById('phone-dual-drawer');
  document.getElementById('phone-drawer-toggle').addEventListener('click', function () { drawer.hidden = !drawer.hidden; });
  document.getElementById('phone-drawer-close').addEventListener('click', function () { drawer.hidden = true; });
  drawer.addEventListener('click', function (e) { if (e.target === drawer) drawer.hidden = true; });
  document.querySelectorAll('.phone-view-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      state.phoneView = b.getAttribute('data-phone-view');
      drawer.hidden = true;
      renderMobile();
    });
  });

  document.querySelectorAll('.qs-tab-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      state.activeQs = b.getAttribute('data-qs');
      renderQs();
    });
  });
  document.getElementById('qs-copy-btn').addEventListener('click', function () {
    copyText(QS_SNIPPETS[state.activeQs] || QS_SNIPPETS.launch);
  });

  /* Boot */
  setViewport(window.innerWidth < MOBILE_AUTO_BP ? 'mobile' : 'desktop');
  applyLanguage(state.lang);
  renderQs();
})();
