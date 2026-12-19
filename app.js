(function () {
  'use strict';

  /* ==========================================================================
     1. Bilingual Copy Dictionary (zh-CN & English)
     ========================================================================== */
  var I18N = {
    zh: {
      page_title: 'Harbors — 本地优先的多机、多 Agent 协作与持久终端工作台',
      lang_btn: 'EN',
      btn_copy: '复制',
      copied_msg: '已复制到剪贴板',

      nav_workbench: '交互预览',
      nav_workflow: '极简上手',
      nav_capabilities: '核心能力',
      nav_comparison: '方案对比',
      nav_ecosystem: '生态矩阵',
      nav_cta: '30 秒部署',

      hero_badge_1: '本地优先 · 零提示词污染',
      hero_badge_2: '多机与手机 100% 业务对等',
      hero_h1_main: '掌控每一台开发机上的 Coding Agent',
      hero_h1_sub: '安静、持久、如原厂般纯粹。',
      hero_lead: '告别散乱的十几个终端窗口与臃肿的包装器。在同一套沉稳的三栏工作台中，直接运行原厂 Claude Code、Codex、Antigravity 与无头持久终端——关掉页面不断连，拿起手机也能全功能接力。',
      hero_cta_primary: '立即免费部署',
      hero_cta_secondary: '浏览 GitHub 源码',
      compat_label: '原生直通引擎',

      tab_chat: '原生项目对话',
      tab_term: '持久无头终端',
      tab_bot: '常驻 Bot 与自动委派',
      tab_tasks: '可插拔任务中心',
      vp_desktop: '桌面三栏工作台',
      vp_mobile: '手机端 100% 同构',

      wb_daemon_status: 'harbor daemon · node:sqlite · @xterm/headless',
      wb_search_placeholder: '搜索工作台…',
      wb_nav_tasks: '任务中心',
      wb_bot_arch: '架构搭档',
      wb_bot_rel: '发布巡检',
      wb_sec_projects: '项目',
      wb_hosts_online: '● 2 台主机在线',
      wb_side_btn: '旁路问答 /btw',

      side_title: '旁路只读问答 (/btw)',
      side_plan_lock: 'Plan 只读',
      side_answer: '该围栏在服务端写入 PTY 前校验当前前台进程组 ID，确保自动化指令绝不会在用户打开 vim 或 less 时误注入屏幕。主对话无需中断。',
      side_quote_back: '❝ 引用结论回主对话',
      side_footer: '100% 实色不透明对照 · 零主对话上下文污染',

      cmdk_title: '🔍 搜索主机、项目、Bot、历史会话与已折叠委派…',
      cmdk_item_1: '校验 7 层架构门禁与 PTY 围栏',
      cmdk_item_2: '持久无头终端 (zsh · 存活 18h)',
      cmdk_item_3: '跨仓协议对齐与 Worker 派发',
      cmdk_item_4: '任务中心 · 今天 (关联 2 个活跃会话)',

      phone_tab_chat: '原生对话',
      phone_tab_term: '持久终端',
      m_sess_1: '校验 7 层架构门禁',
      m_sess_2: '>_ zsh · 无头终端',
      m_sess_fold: '▸ 更早 (4 条 24h 自动收拢)',
      m_eyebrow: '100% DESKTOP-TO-MOBILE PARITY',
      m_title: '离开工位，手机不是“只读显示器”，而是完整主力台。',
      m_desc: '大多数研发工具的移动端只能看通知。Harbors 从第一天就按桌面与手机 100% 业务同构设计——在路上同样可以新建 Worktree、编辑 Bot 长期记忆、当场切换 Turbo 权限或接管终端按键。',
      mp1_t: '「左 54px 窄轨 + 右二级列表」双列实色抽屉',
      mp1_d: '点左上角 [☰ harbors] 一次呼出全部范围与会话列表，1 次点击跨项目、Bot 与任务中心切换，告别层层返回。',
      mp2_t: '防滚屏误触保护 + 终端快捷辅助按键条',
      mp2_d: '打开终端默认放心上下滑动看日志；点击「接管输入」即刻浮出 Esc、Tab、Ctrl+C 与方向键，在手机上从容操控交互式命令行。',
      mp3_t: '#pair 零知识配对 + 6 位验证码，免装任何根证书',
      mp3_d: '局域网与异地 5G 共用同一套端到端加密（E2EE）连接机制，核对两端 6 位数字即可绑定，支持毫秒级吊销授权。',

      m1_title: '项目会话提示词注入',
      m1_desc: '100% 尊重代码仓 CLAUDE.md / AGENTS.md 与原厂 CLI 行为，绝不暗中拼接系统提示词。',
      m2_title: '对话与终端无损秒切',
      m2_desc: '服务端持有 @xterm/headless 屏幕快照与 SQLite 事件流，无需左右分屏挤占视野。',
      m3_title: '桌面与手机业务对等',
      m3_desc: '切模型、批原生工具权限、改 Bot 记忆、敲持久终端，已授权手机端零能力阉割。',
      m4_title: '单向 DAG 工程门禁',
      m4_desc: 'tsc -b 与 dependency-cruiser 静态强制隔离，任务看板可一键无痕停用。',

      wf_eyebrow: 'SIMPLE BY SUBTRACTION',
      wf_title: '简单到零学习成本：你只管开「对话」或「终端」。',
      wf_desc: '我们砍掉了多标签栏、半吊子内置 Diff 面板、手工启动 Worker 表单和繁琐的主机筛选条。列表自己会归拢，进程自己会休眠唤醒，30 秒即可进入专注研发心流。',
      s1_title: '添加目录或隔离 Git Worktree',
      s1_desc: '直接接入任意本地代码仓，或一行命令切出独立分支的 Git Worktree。多个 Agent 并行改代码互不踩踏，内置四重防误删安全围栏保护主工作树。',
      s2_title: '免弹窗开聊，原厂手感原汁原味',
      s2_desc: '点「+」直达全宽纯净画布，首条消息懒启动，也可一键接续本机已有 CLI 历史。底栏随时切换五档原厂权限（Shift+Tab），完整支持 / 技能、$ 指令与 @ 文件补全。',
      s3_title: '合盖不断连，列表自动替你打扫',
      s3_desc: '无头守护进程在后台稳固托管所有对话与 PTY。已完结的 Worker 自动折叠为一行摘要，静置满 24 小时的空闲会话自动沉入「更早」，彻底告别手动归档。',

      cap_eyebrow: 'CORE CAPABILITIES',
      cap_title: '为重度 Agent 协作打磨的六大核心底座。',
      cap_desc: '每一项功能都源自真实多机、多仓、多 Agent 并行研发的高频痛点——克制、可靠，绝不喧宾夺主。',
      c1_kicker: 'NATIVE-FIRST RUNTIME',
      c1_title: '原厂 Agent 100% 直通与热插拔自定义适配器',
      c1_desc: '原生适配 Claude Code、Codex、Antigravity 与通用 ACP 协议，并支持文件夹包形式的自定义 Agent Adapter 热发现与双向版本门禁校验。无论是桌面、手机还是跨机端，在任何会话底栏均可当场自由切换原厂五档权限模式与推理强度，幽灵续写建议按 Tab 一键转入草稿。',
      c2_kicker: 'SELECTION QUOTE & /BTW',
      c2_title: '划词精准引用与 /btw 实色旁路问答',
      c2_desc: '划选任意正文或代码块点击「❝ 引用」自动保留语言围栏叠加入框；或输入 /btw 秒开 100% 实色不透明的只读旁路面板——主对话运行中也能随时追问细节，结论一键引用回主线，需要改代码时一键升格为独立会话。',
      c3_kicker: 'HEADLESS DAEMON & FENCED PTY',
      c3_title: '类 tmux 无头守护进程与进程组围栏终端',
      c3_desc: '内置 node:sqlite WAL 持久化与 @xterm/headless 服务端终端仿真。独创基于前台进程组（fg_pgid）的围栏写入保护，彻底杜绝自动化命令误打进正在打开的 vim 或 less；浏览器刷新或守护进程热重启均零丢帧恢复。',
      c4_kicker: 'PERSISTENT BOTS & 1-HOP ORCHESTRATION',
      c4_title: '透明 Markdown 长期记忆与跨机 1 跳 Bot 编排',
      c4_desc: '告别每次开新会话重复粘贴个人偏好。常驻 Bot 维护完全透明、可随时审阅自优化的 SOUL.md 与 MEMORY.md 文件；在对话中自然交代跨仓或跨机任务，Bot 自动在同机派发隔离项目 Worker，或向远端主机目标 Bot 发起严格限 1 跳的异步委派，持久化 Outbox 确保结果可靠回传。',
      c5_kicker: 'MULTI-HOST MESH & QUOTA VISIBILITY',
      c5_title: '多机 E2EE 统一侧栏、多 Hub 自动择优与订阅余量透视',
      c5_desc: '将台式机、随身笔记本与 Linux 开发机经应用层端到端加密（E2EE）汇聚进同一混合目录（局域网千兆优先、出门自动切公网盲转 Hub，⌘K 秒级穿透检索）。远端主机合盖离线仅以安静灰点标示，绝不弹全局警告条；左下角内置轻量弹层，随时按主机查看各 Agent 订阅配额余量。',
      c6_kicker: 'DECOUPLED ROAMING TASK EXTENSION',
      c6_title: '完全解耦的对等漫游任务中心与循环双护栏',
      c6_desc: '按 N 键 1 秒原地新建待办，支持跨主机将多条会话作为“活书签”单向绑定并按冷热聚合状态（仅待授权/异常高亮），或按依赖自动唤醒指定 Bot 开纯净对话。多主力机支持 SQLite HLC 离线读写与一键断连无痕回滚；日历循环任务内置“前序未完绝不叠卡烧 Token”双护栏——不喜欢任务系统？一行命令彻底停用，核心层零残留。',
      c6_pill_1: '● 待授权 · 2 个关联会话',

      cmp_eyebrow: 'WHY HARBORS',
      cmp_title: '既有本地终端的纯粹掌控力，又有现代商业产品的从容体验。',
      cmp_desc: '对比传统终端复用器、重型 Electron 桌面套壳工具与云端沙箱 IDE，Harbors 在原厂保真度、跨机协同与极简交互之间找到了黄金平衡点。',
      th_dim: '核心维度',
      th_tmux: 'tmux / 传统多终端 TUI',
      th_wrapper: '重型桌面 Agent 套壳器',
      th_harbors: 'Harbors 本地优先工作台',
      r1_dim: '原厂 Agent 保真度',
      r1_tmux: '纯字符流，缺少结构化工具折叠、划词引用与可视化审批卡',
      r1_wrap: '常注入私有提示词或锁定包装工作流，滞后于原厂 CLI 新特性',
      r1_harb: '项目会话 0% 提示词注入；原厂五档权限、/ · $ · @ 补全与内联审批直通',
      r2_dim: '多机与移动端体验',
      r2_tmux: 'SSH 断线易失联，手机小屏敲快捷键与滚屏极度痛苦',
      r2_wrap: '绑定单台桌面操作系统（如仅限 macOS），移动端无法操作或仅只读',
      r2_harb: '多机统一侧栏 + 离线安静降噪；已授权手机浏览器 100% 全功能对等与辅助键条',
      r3_dim: '界面心智与资源开销',
      r3_tmux: '多 Pane 挤压变形，历史会话与退出的终端需手工逐一清理',
      r3_wrap: 'Electron 多实例内存占用高，强绑复杂 Diff 分屏与强制任务流',
      r3_harb: '轻量 Node.js 22 无头守护进程；专注单视图秒切，完结委派与 24h 闲置自动折叠',
      r4_dim: '长期记忆与安全边界',
      r4_tmux: '无跨仓角色记忆，自动化脚本无前台进程组防误写保护',
      r4_wrap: '记忆黑盒存储难以审计，子 Agent 权限边界容易套娃失控',
      r4_harb: '透明 Markdown 记忆；严禁后台 Agent 子进程自批权限、改配置或超 1 跳套娃转包',

      arch_eyebrow: 'ARCHITECTURAL RIGOR',
      arch_title: '7 层单向 DAG 物理隔离与安全红线',
      arch_desc: '每次提交均经 TypeScript Project References 与 dependency-cruiser 静态门禁校验（0 循环依赖、0 跨层穿透）。所有受管后台 Agent 子进程在服务端协议层被严格拦截：绝不允许调用接口自批或代批工具权限（agent.approve），绝不允许篡改宿主设置或销毁无关工作区。',
      dag_l0: '零依赖协议契约与 Zod 校验',
      dag_l1a: 'VT 快照、流控与 pgid 围栏',
      dag_l1b: 'Claude / Codex / AGY / ACP',
      dag_l2: 'SQLite、Worktree、Bot 与会话',
      dag_l3: '鉴权、多机互联与 RPC 网关',
      dag_l4: 'Unix Socket CLI 与三栏工作台',

      qs_eyebrow: 'QUICK START',
      qs_title: '一分钟本地部署，所有代码与数据留在你自己的机器上。',
      qs_desc: '基于 Node.js 22 原生内置 node:sqlite 构建，无需配置外部数据库或云账号，克隆即跑。',
      qs_tab_1: '1. 安装与启动',
      qs_tab_2: '2. CLI 自动化调度',
      qs_tab_3: '3. 守护进程与插件',
      qs_tab_4: '4. 安装 agent-tools',
      qs_req_title: '运行环境要求',
      qs_req_py: '推荐（零编译分配原生 PTY）',
      qs_tip: '提示：执行 <code class="mono">pnpm --filter @harbor/cli link --global</code> 后，即可在任意目录直接使用 <code class="mono">harbor start</code>。',

      eco_eyebrow: 'ITHARBORS ECOSYSTEM',
      eco_title: '围绕本地优先 Agent 打造的开源技术矩阵。',
      eco_desc: '除旗舰工作台 Harbors 外，itharbors 还提供跨平台桌面/浏览器自动化工具集与模块化运行时底座，全部遵循宽松开源协议。',
      eco_at_desc: '7 个独立跨平台命令行工具 + 8 个开箱即用的 Agent Skills，赋予 Coding Agent 操作真实浏览器、原生桌面窗口、OCR 键鼠、Office 文档与录屏通知的能力，每一步均输出干净的结构化 JSON。',
      at_1: '网页浏览、填表与 Markdown 提取',
      at_2: '原生窗口、无障碍控件与剪贴板',
      at_3: '屏幕截图、本地 OCR 与键鼠操控',
      at_4: 'PDF/Office 读写、录屏抽帧与通知',
      eco_mag_desc: '面向 Harbors 生态兼容应用的宿主无关插件运行时。内置严格的插件 Manifest 契约校验、受控生命周期状态机（加载 / 激活 / 销毁）以及插件级独立存储空间隔离。',
      mag_1: '运行时版本与类型边界强校验',
      mag_2: '确定性加载、热切换与安全卸载',
      mag_3: '插件私有持久化作用域隔离',
      lib_ui: '轻量级 Web UI 基础控件库与高性能节点图编辑器（Node Graph）。',
      lib_struct: '零依赖 TypeScript 基础数据结构、事件总线、对象池与任务调度器。',
      lib_mod: '零依赖的极简 TypeScript / Node.js 模块生命周期与状态管理底座。',
      lib_wf: '声明式多包工作区与构建流水线编排工具。',

      footer_desc: '本地优先的多机、多 Agent 协作与持久终端工作台。尊重原厂 CLI 体验，守护本地代码主权。',
      f_col_prod: '产品导航',
      f_qs: '快速部署',
      f_col_eco: '开源仓库',
      f_col_docs: '文档与资源',
      f_kb: '架构与设计知识库',
      footer_copy: 'Apache-2.0 &amp; MIT Open Source · 由 <a href="https://github.com/VisualSJ" target="_blank" rel="noreferrer">Sijie Wang (@VisualSJ)</a> 构建与维护'
    },

    en: {
      page_title: 'Harbors — Local-First Multi-Host, Multi-Agent Workbench & Persistent Terminal',
      lang_btn: '中文',
      btn_copy: 'Copy',
      copied_msg: 'Copied to clipboard',

      nav_workbench: 'Workbench',
      nav_workflow: 'How It Works',
      nav_capabilities: 'Capabilities',
      nav_comparison: 'Why Harbors',
      nav_ecosystem: 'Ecosystem',
      nav_cta: 'Get Started',

      hero_badge_1: 'Local-First · Zero Prompt Injection',
      hero_badge_2: '100% Desktop & Mobile Parity',
      hero_h1_main: 'Every machine. Every coding agent.',
      hero_h1_sub: 'One calm, persistent workbench.',
      hero_lead: 'Stop juggling scattered terminal tabs and heavy wrapper IDEs. Run native Claude Code, Codex, Antigravity, and persistent headless PTYs across isolated Git worktrees and paired machines — with zero prompt injection and full control from your phone.',
      hero_cta_primary: 'Deploy Locally in 60s',
      hero_cta_secondary: 'View on GitHub',
      compat_label: 'Native Engines',

      tab_chat: 'Native Project Chat',
      tab_term: 'Persistent Headless PTY',
      tab_bot: 'Persistent Bot & Workers',
      tab_tasks: 'Optional Task Center',
      vp_desktop: 'Desktop 3-Column',
      vp_mobile: 'Mobile 100% Parity',

      wb_daemon_status: 'harbor daemon · node:sqlite · @xterm/headless',
      wb_search_placeholder: 'Search workbench…',
      wb_nav_tasks: 'Task Center',
      wb_bot_arch: 'Arch Partner',
      wb_bot_rel: 'Release Bot',
      wb_sec_projects: 'PROJECTS',
      wb_hosts_online: '● 2 Hosts Online',
      wb_side_btn: 'Side Q&A /btw',

      side_title: 'Side Read-Only Q&A (/btw)',
      side_plan_lock: 'Plan Read-Only',
      side_answer: 'The write fence verifies the live foreground process group ID before writing bytes to the PTY, preventing automated commands from corrupting open vim or less sessions.',
      side_quote_back: '❝ Quote Back to Main Chat',
      side_footer: '100% Solid Opaque Surface · Zero Context Pollution',

      cmdk_title: '🔍 Search hosts, projects, Bots, sessions & folded delegations…',
      cmdk_item_1: 'Verify 7-layer DAG gate & PTY write fence',
      cmdk_item_2: 'Persistent headless terminal (zsh · up 18h)',
      cmdk_item_3: 'Cross-repo contract sync & Worker dispatch',
      cmdk_item_4: 'Task Center · Today (2 linked active sessions)',

      phone_tab_chat: 'Native Chat',
      phone_tab_term: 'Persistent PTY',
      m_sess_1: 'Verify 7-layer DAG gate',
      m_sess_2: '>_ zsh · Headless PTY',
      m_sess_fold: '▸ Earlier (4 auto-settled after 24h)',
      m_eyebrow: '100% DESKTOP-TO-MOBILE PARITY',
      m_title: 'Step away from your desk without losing a single capability.',
      m_desc: 'Most developer tools treat mobile as a read-only notification feed. Harbors gives authorized phone browsers 100% parity — create worktrees, edit Bot memory, switch to Turbo mode, or drive interactive terminals on the go.',
      mp1_t: '54px Narrow Rail + Context List Dual-Column Solid Drawer',
      mp1_d: 'Tap [☰ harbors] once to see every scope and session list side-by-side. Switch across Projects, Bots, and Tasks in a single tap.',
      mp2_t: 'Anti-Mis-Scroll Guard + Terminal Helper Keybar',
      mp2_d: 'Scroll build logs safely by default; tap "Take Control" to summon Esc, Tab, Ctrl+C, and arrow keys right above your mobile keyboard.',
      mp3_t: '#pair Zero-Knowledge Link + 6-Digit SAS — Zero Root Certificates',
      mp3_d: 'Unified end-to-end encrypted (E2EE) access across LAN Wi-Fi and 5G remote Hubs. Verify a 6-digit code once and revoke access instantaneously anytime.',

      m1_title: 'Prompt Injection in Projects',
      m1_desc: '100% faithful to your repo CLAUDE.md / AGENTS.md and official CLI behavior — zero hidden wrapper prompts.',
      m2_title: 'Chat ↔ Terminal Instant Switch',
      m2_desc: 'Server-side @xterm/headless snapshots and SQLite streams enable lossless 0ms switching without cramped split panes.',
      m3_title: 'Desktop-to-Mobile Feature Parity',
      m3_desc: 'Switch models, approve native tool calls, edit Bot memory, and type in persistent PTYs from your phone.',
      m4_title: 'Unidirectional DAG Gate',
      m4_desc: 'Enforced by tsc -b and dependency-cruiser; the Task Center extension can be disabled cleanly with zero trace.',

      wf_eyebrow: 'SIMPLE BY SUBTRACTION',
      wf_title: 'Zero learning curve: you only ever open a Chat or a Terminal.',
      wf_desc: 'We removed tab-bar clutter, half-baked diff panes, manual Worker forms, and cramped host filter strips. Lists declutter themselves and idle processes hibernate transparently.',
      s1_title: 'Add Any Repo or Isolated Worktree',
      s1_desc: 'Attach an existing folder or spin up an isolated Git worktree in one command. Run multiple agents in parallel without file collisions, backed by 4-layer deletion guardrails.',
      s2_title: 'Chat Immediately — Zero Setup Modals',
      s2_desc: 'Click "+" to enter a clean full-width canvas or resume an existing local CLI session. Cycle native permission modes (Shift+Tab) and use /, $, and @ completions naturally.',
      s3_title: 'Close Your Laptop. Lists Clean Themselves.',
      s3_desc: 'The headless background daemon keeps every session and PTY alive. Completed Workers fold into a single summary line, and 24h idle chats settle into "Earlier" automatically.',

      cap_eyebrow: 'CORE CAPABILITIES',
      cap_title: 'Six foundational pillars engineered for daily multi-agent work.',
      cap_desc: 'Every capability solves a concrete bottleneck in multi-repo, multi-machine engineering — calm, deterministic, and stays out of your way.',
      c1_kicker: 'NATIVE-FIRST RUNTIME',
      c1_title: '100% Native Agent Pass-Through & Hot-Plug Adapters',
      c1_desc: 'First-class adapters for Claude Code, Codex, Antigravity, and ACP, plus folder-package custom Agent Adapters with bidirectional version gates. Switch all 5 native permission tiers and reasoning effort on the spot from any device.',
      c2_kicker: 'SELECTION QUOTE & /BTW',
      c2_title: 'Code-Preserving Selection Quote & /btw Solid Side Q&A',
      c2_desc: 'Highlight any text or code block to quote with language fences intact, or type /btw to open a 100% solid opaque read-only side panel mid-run without polluting main chat context — then quote conclusions straight back.',
      c3_kicker: 'HEADLESS DAEMON & FENCED PTY',
      c3_title: 'tmux-Class Headless Daemon & pgid-Fenced Terminals',
      c3_desc: 'Powered by node:sqlite WAL and @xterm/headless VT snapshots. Foreground process-group (fg_pgid) write fencing prevents automated bytes from landing inside an open vim or less buffer.',
      c4_kicker: 'PERSISTENT BOTS & 1-HOP ORCHESTRATION',
      c4_title: 'Transparent Markdown Memory & 1-Hop Bot Delegation',
      c4_desc: 'Persistent Bots maintain plain SOUL.md and MEMORY.md files you own and audit. Bots automatically dispatch isolated same-host Project Workers or 1-hop cross-host Bot delegations via a durable Outbox.',
      c5_kicker: 'MULTI-HOST MESH & QUOTA VISIBILITY',
      c5_title: 'Multi-Host E2EE Catalog, Multi-Hub Failover & Quota Popover',
      c5_desc: 'Unify your desktop, travel laptop, and Linux dev box over end-to-end encryption (LAN-first speed with automatic blind-relay Hub failover; ⌘K searches all hosts). Offline machines show a quiet grey dot — never a noisy global banner.',
      c6_kicker: 'DECOUPLED ROAMING TASK EXTENSION',
      c6_title: 'Decoupled Roaming Task Center & Calendar Guardrails',
      c6_desc: 'Press N for 1-second inline task creation, bind cross-host sessions as live bookmarks with hot/cold status pills, sync peer-to-peer via SQLite HLC with 1-click merge rollback, or disable the plugin completely.',
      c6_pill_1: '● Approval · 2 Linked Sessions',

      cmp_eyebrow: 'WHY HARBORS',
      cmp_title: 'Raw local terminal authority meets calm commercial product craft.',
      cmp_desc: 'Compared against raw terminal multiplexers and heavy Electron desktop wrappers, Harbors delivers native CLI fidelity, multi-host reach, and effortless visual clarity.',
      th_dim: 'Dimension',
      th_tmux: 'tmux / Raw Terminal TUIs',
      th_wrapper: 'Heavy Desktop Agent Wrappers',
      th_harbors: 'Harbors Local-First Workbench',
      r1_dim: 'Native CLI Fidelity',
      r1_tmux: 'Raw ANSI text; no collapsible tool diffs, selection quotes, or inline approval cards',
      r1_wrap: 'Often injects hidden wrapper prompts or rigid review flows that lag official CLIs',
      r1_harb: '0% prompt injection in project chats; native 5 permission modes, / · $ · @ & inline approvals',
      r2_dim: 'Multi-Host & Mobile',
      r2_tmux: 'Fragile SSH panes; painful keystrokes and scrolling on mobile screens',
      r2_wrap: 'Locked to a single desktop OS; mobile is non-existent or read-only notifications',
      r2_harb: 'Unified multi-host sidebar + quiet offline state; 100% mobile parity with PTY helper keys',
      r3_dim: 'Cognitive & RAM Load',
      r3_tmux: 'Cramped split panes; finished threads and dead shells require manual cleanup',
      r3_wrap: 'High Electron memory footprint coupled with mandatory diff panes and workflows',
      r3_harb: 'Lightweight Node.js 22 headless daemon; 0ms single-view focus + automatic 24h decluttering',
      r4_dim: 'Memory & Guardrails',
      r4_tmux: 'No cross-repo persona memory; scripts lack foreground pgid write fencing',
      r4_wrap: 'Opaque memory storage; nested sub-agents can escalate permissions unpredictably',
      r4_harb: 'Plain Markdown SOUL/MEMORY; strict server block on agent self-approval & >1-hop recursion',

      arch_eyebrow: 'ARCHITECTURAL RIGOR',
      arch_title: '7-Layer Unidirectional DAG & Hard Subprocess Security Boundaries',
      arch_desc: 'Every build enforces zero circular dependencies and strict layer isolation via tsc -b and dependency-cruiser. Managed background agent subprocesses are blocked at the RPC layer from self-approving tool permissions (agent.approve) or mutating host settings.',
      dag_l0: 'Zero-dep schemas & wire codecs',
      dag_l1a: 'Headless VT & fg_pgid fencing',
      dag_l1b: 'Claude / Codex / AGY / ACP',
      dag_l2: 'SQLite, Worktree, Bot & Session',
      dag_l3: 'Auth, E2EE Hub & RPC daemon',
      dag_l4: 'Unix Socket CLI & Web Workbench',

      qs_eyebrow: 'QUICK START',
      qs_title: 'Up and running locally in under a minute. Your code never leaves your machines.',
      qs_desc: 'Built on Node.js 22 native node:sqlite — zero external databases, zero cloud accounts required.',
      qs_tab_1: '1. Install & Launch',
      qs_tab_2: '2. CLI Automation',
      qs_tab_3: '3. Daemon & Plugins',
      qs_tab_4: '4. Companion agent-tools',
      qs_req_title: 'Prerequisites',
      qs_req_py: 'Recommended (zero-build POSIX PTY)',
      qs_tip: 'Tip: Run <code class="mono">pnpm --filter @harbor/cli link --global</code> to launch <code class="mono">harbor start</code> from anywhere.',

      eco_eyebrow: 'ITHARBORS ECOSYSTEM',
      eco_title: 'An open-source engineering suite for local-first AI agents.',
      eco_desc: 'Alongside Harbors, itharbors maintains cross-platform computer automation CLIs and modular TypeScript runtime foundations under permissive licenses.',
      eco_at_desc: 'Seven standalone cross-platform CLIs and eight Agent Skills giving coding agents structured JSON control over browsers, native desktop windows, OCR, Office documents, and media across macOS, Windows, and Linux.',
      at_1: 'Browse, fill forms & extract Markdown',
      at_2: 'Native windows, UI controls & clipboard',
      at_3: 'Screenshots, local OCR & mouse/keyboard',
      at_4: 'PDF/Office I/O, screen recording & alerts',
      eco_mag_desc: 'Host-agnostic plugin runtime for Harbors-compatible Node.js 22.13+ ESM applications — featuring validated manifests, deterministic lifecycle transitions, and isolated plugin storage.',
      mag_1: 'Validated runtime & version contracts',
      mag_2: 'Managed load / activate / dispose',
      mag_3: 'Plugin-scoped isolated persistence',
      lib_ui: 'Lightweight Web UI primitives and an interactive node graph editor.',
      lib_struct: 'Zero-dependency TypeScript data structures, event bus, and task schedulers.',
      lib_mod: 'Minimal zero-dependency module lifecycle and state management.',
      lib_wf: 'Declarative multi-package workspace and build pipeline runner.',

      footer_desc: 'Local-first multi-host, multi-agent workbench and persistent terminal. Native CLI fidelity with complete local code sovereignty.',
      f_col_prod: 'Product',
      f_qs: 'Quick Start',
      f_col_eco: 'Repositories',
      f_col_docs: 'Documentation',
      f_kb: 'Architecture & Design Docs',
      footer_copy: 'Apache-2.0 &amp; MIT Open Source · Built and maintained by <a href="https://github.com/VisualSJ" target="_blank" rel="noreferrer">Sijie Wang (@VisualSJ)</a>'
    }
  };

  /* ==========================================================================
     2. Interactive Workbench State
     ========================================================================== */
  var state = {
    lang: document.documentElement.getAttribute('data-lang') === 'en' ? 'en' : 'zh',
    theme: document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark',
    scenario: 'chat',       // 'chat' | 'terminal' | 'bot' | 'tasks'
    viewport: 'desktop',    // 'desktop' | 'mobile'
    focusMode: false,
    sideOpen: false,
    quotedToMain: false,
    toolApproved: false,
    permMode: 'Accept Edits',
    botFoldOpen: false,
    termHistory: [],
    taskDone: { t1: false, t2: false, t3: true },
    phoneView: 'chat',      // 'chat' | 'term'
    phonePtyControl: true,
    phoneLastKey: 'pnpm check:arch',
    activeQs: 'launch'
  };

  var HTML_KEYS = { qs_tip: true, footer_copy: true };

  /* ==========================================================================
     3. Toast & Clipboard Utility
     ========================================================================== */
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 2000);
  }

  function copyToClipboard(text) {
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
    try {
      document.execCommand('copy');
      showToast(msg);
    } catch (e) {}
    document.body.removeChild(ta);
  }

  /* ==========================================================================
     4. Render Interactive Desktop Workbench (Col 2 + Col 3)
     ========================================================================== */
  function renderDesktopWorkbench() {
    var zh = state.lang === 'zh';
    var urlEl = document.getElementById('wb-chrome-url');
    var col2Head = document.getElementById('wb-col2-heading');
    var col2List = document.getElementById('wb-col2-list');
    var mainTitle = document.getElementById('wb-main-title');
    var mainBadge = document.getElementById('wb-main-badge');
    var primaryPane = document.getElementById('wb-primary-pane');
    var sideBtn = document.getElementById('wb-side-toggle');
    var canvasWrap = document.getElementById('wb-canvas-wrap');

    // Sync scenario tabs & Col 1 active highlight
    document.querySelectorAll('.scenario-tab').forEach(function (btn) {
      var active = btn.getAttribute('data-scenario') === state.scenario;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    document.querySelectorAll('.wb-scope-row').forEach(function (row, idx) {
      row.classList.remove('active');
      if (state.scenario === 'tasks' && idx === 0) row.classList.add('active');
      if (state.scenario === 'bot' && idx === 1) row.classList.add('active');
      if (state.scenario === 'chat' && idx === 3) row.classList.add('active');
      if (state.scenario === 'terminal' && idx === 4) row.classList.add('active');
    });

    // Side Q&A panel only shown on chat scenario when toggled
    var showSide = state.scenario === 'chat' && state.sideOpen;
    canvasWrap.classList.toggle('side-open', showSide);
    document.getElementById('wb-shell').classList.toggle('side-active', showSide);
    sideBtn.hidden = state.scenario !== 'chat';
    sideBtn.classList.toggle('active', showSide);

    if (state.scenario === 'chat') {
      urlEl.textContent = 'http://127.0.0.1:4310/#project/harbors/sess_arch_01';
      col2Head.textContent = 'harbors';
      mainTitle.textContent = zh ? '校验 7 层架构门禁与 PTY 围栏' : 'Verify 7-layer DAG gate & PTY write fence';
      mainBadge.textContent = 'main';
      mainBadge.hidden = false;

      col2List.innerHTML = [
        '<div class="wb-group-label">' + (zh ? (state.toolApproved ? '会话' : '待处理 · 1') : (state.toolApproved ? 'SESSIONS' : 'PENDING · 1')) + '</div>',
        '<button class="wb-list-item active" type="button" data-sub-go="chat">',
        '  <span class="s-dot ' + (state.toolApproved ? 'ok' : 'warn') + '"></span>',
        '  <span>' + (zh ? '校验 7 层架构门禁' : 'Verify 7-layer DAG gate') + '</span>',
        '</button>',
        '<button class="wb-list-item" type="button" data-sub-go="chat-2">',
        '  <span class="s-dot muted"></span>',
        '  <span>' + (zh ? '补充自定义 Adapter 测试' : 'Add custom Adapter tests') + '</span>',
        '</button>',
        '<div class="wb-group-label">' + (zh ? '终端' : 'TERMINALS') + '</div>',
        '<button class="wb-list-item" type="button" data-sub-go="terminal">',
        '  <span class="s-dot ok"></span>',
        '  <span class="mono">&gt;_ zsh · pnpm test</span>',
        '  <span class="wb-item-meta">18h</span>',
        '</button>',
        '<div class="wb-group-label">' + (zh ? '收纳' : 'AUTO-SETTLED') + '</div>',
        '<div class="wb-fold-row">' + (zh ? '▸ 已完成委派 (3)' : '▸ Completed Delegations (3)') + '</div>',
        '<div class="wb-fold-row">' + (zh ? '▸ 更早 (4 · 满 24h 自动收拢)' : '▸ Earlier (4 · 24h auto-settled)') + '</div>'
      ].join('');

      var approvalHtml = state.toolApproved
        ? '<div class="wb-approval-card approved">' +
            '<div class="wb-approval-info">' +
              '<span class="wb-approval-title">' + (zh ? '✓ 已由人工批准执行 · 零提示词注入原厂会话' : '✓ Approved by human · Zero-injection native session') + '</span>' +
              '<span class="wb-approval-cmd">$ pnpm check:arch  →  7 packages validated, 0 violations (0.84s)</span>' +
            '</div>' +
          '</div>'
        : '<div class="wb-approval-card">' +
            '<div class="wb-approval-info">' +
              '<span class="wb-approval-title">' + (zh ? '⚡ 原生工具权限确认（后台子进程严禁自批）' : '⚡ Native Tool Permission Request (Human-only)') + '</span>' +
              '<span class="wb-approval-cmd">Bash · pnpm check:arch</span>' +
            '</div>' +
            '<div class="wb-approve-actions">' +
              '<button id="wb-approve-btn" class="wb-btn-allow" type="button">' + (zh ? '允许执行' : 'Allow') + '</button>' +
            '</div>' +
          '</div>';

      var quotePillHtml = state.quotedToMain
        ? '<div class="wb-quote-pill-bar">' +
            '<span>❝ ' + (zh ? '引用自 /btw 旁路问答：fg_pgid 写入前强校验前台进程组' : 'Quoted from /btw: fg_pgid verified before PTY write') + '</span>' +
            '<button id="wb-clear-quote" type="button" style="border:0;background:transparent;color:inherit;cursor:pointer;">✕</button>' +
          '</div>'
        : '';

      var modes = ['Plan', 'Request Review', 'Accept Edits', 'Auto', 'Turbo'];
      var modeButtons = modes.map(function (m) {
        var cls = 'wb-mode-btn' + (state.permMode === m ? ' active' : '');
        return '<button class="' + cls + '" type="button" data-mode="' + m + '">' + m + '</button>';
      }).join('');

      primaryPane.innerHTML = [
        '<div class="wb-chat-stream">',
        '  <div class="wb-user-msg">',
        '    <div class="wb-inline-quote">&gt; contracts/ → pty/ → core/ → server/</div>',
        '    <div>' + (zh ? '给 PTY 补上 fg_pgid 围栏写入校验，并跑一遍 7 层架构依赖门禁。' : 'Add fg_pgid write fencing to PTY and verify the 7-layer architecture gate.') + '</div>',
        '  </div>',
        '  <div class="wb-agent-msg">',
        '    <div class="wb-agent-header">',
        '      <span>Claude Code</span>',
        '      <span class="wb-engine-tag">claude-sonnet-4-6 · 0% prompt injection</span>',
        '      <button id="wb-inline-btw" class="wb-side-pill" type="button" style="margin-left:auto;height:22px;font-size:11px;">' + (zh ? '划词旁路问 /btw' : 'Try /btw Side Q&A') + '</button>',
        '    </div>',
        '    <div class="wb-tool-patch">',
        '      <div class="wb-patch-head"><span>Edit · pty/internal/fenced-write.ts</span><span style="color:var(--ok-fg)">+4 -1</span></div>',
        '      <div class="wb-diff-line wb-diff-del">- ptyMaster.write(chunk);</div>',
        '      <div class="wb-diff-line wb-diff-add">+ if (expectedPgid &amp;&amp; probeForegroundPgid(fd) !== expectedPgid) return { fenced: true };</div>',
        '      <div class="wb-diff-line wb-diff-add">+ ptyMaster.write(chunk);</div>',
        '    </div>',
        approvalHtml,
        '  </div>',
        '</div>',
        '<div class="wb-composer-box">',
        quotePillHtml,
        '  <div class="wb-composer-input">',
        '    <span>' + (zh ? '输入消息，支持 / 技能、@ 文件补全与 Tab 幽灵续写…' : 'Message agent — supports / skills, @ files, and Tab ghost text…') + '</span>',
        '    <span class="mono" style="font-size:11px;color:var(--text-faint)">Shift+Tab</span>',
        '  </div>',
        '  <div class="wb-composer-controls">',
        '    <div class="wb-mode-group">' + modeButtons + '</div>',
        '    <span class="wb-send-pill">⏎ ' + (zh ? '发送' : 'Send') + '</span>',
        '  </div>',
        '</div>'
      ].join('');

      var approveBtn = document.getElementById('wb-approve-btn');
      if (approveBtn) {
        approveBtn.addEventListener('click', function () {
          state.toolApproved = true;
          renderDesktopWorkbench();
        });
      }
      var inlineBtw = document.getElementById('wb-inline-btw');
      if (inlineBtw) {
        inlineBtw.addEventListener('click', function () {
          state.sideOpen = !state.sideOpen;
          renderDesktopWorkbench();
        });
      }
      var clearQuote = document.getElementById('wb-clear-quote');
      if (clearQuote) {
        clearQuote.addEventListener('click', function () {
          state.quotedToMain = false;
          renderDesktopWorkbench();
        });
      }
      primaryPane.querySelectorAll('.wb-mode-btn').forEach(function (b) {
        b.addEventListener('click', function () {
          state.permMode = b.getAttribute('data-mode');
          renderDesktopWorkbench();
        });
      });

    } else if (state.scenario === 'terminal') {
      urlEl.textContent = 'http://127.0.0.1:4310/#project/feat-fenced-pty/term_01';
      col2Head.textContent = 'feat/fenced-pty';
      mainTitle.textContent = 'zsh — @xterm/headless PTY';
      mainBadge.textContent = 'fg_pgid: 48210';
      mainBadge.hidden = false;

      col2List.innerHTML = [
        '<div class="wb-group-label">' + (zh ? '会话' : 'SESSIONS') + '</div>',
        '<button class="wb-list-item" type="button" data-sub-go="chat">',
        '  <span class="s-dot ok"></span>',
        '  <span>' + (zh ? '切回 Agent 原生对话 (0ms)' : 'Switch to Native Chat (0ms)') + '</span>',
        '</button>',
        '<div class="wb-group-label">' + (zh ? '持久终端 · 存活' : 'PERSISTENT TERMINALS') + '</div>',
        '<button class="wb-list-item active" type="button">',
        '  <span class="s-dot ok"></span>',
        '  <span class="mono">&gt;_ zsh · pnpm check</span>',
        '  <span class="wb-item-meta">live</span>',
        '</button>',
        '<div class="wb-fold-row">' + (zh ? '▸ 更早 (2 · 已退出只读终端自动收拢)' : '▸ Earlier (2 · exited read-only PTYs)') + '</div>'
      ].join('');

      var extraLines = state.termHistory.map(function (entry) {
        return '<div><span class="term-line-ok">➜</span> <span class="term-line-cyan">feat/fenced-pty</span> $ ' + entry.cmd + '</div>' +
               '<div class="term-line-muted">' + entry.out + '</div>';
      }).join('');

      primaryPane.style.padding = '0';
      primaryPane.innerHTML = [
        '<div class="wb-terminal-canvas">',
        '  <div>',
        '    <div class="term-line-muted"># ' + (zh ? '服务端 @xterm/headless 实时屏幕快照 · 刷新网页或合盖重连零丢帧' : 'Server-side @xterm/headless live VT snapshot · survives browser reloads') + '</div>',
        '    <div><span class="term-line-ok">➜</span> <span class="term-line-cyan">harbors</span> $ harbor ws create feat/fenced-pty --base main</div>',
        '    <div class="term-line-muted">✓ Created isolated Git worktree at ~/.harbor/worktrees/feat-fenced-pty (4-layer delete guard active)</div>',
        '    <div><span class="term-line-ok">➜</span> <span class="term-line-cyan">feat/fenced-pty</span> $ pnpm check</div>',
        '    <div class="term-line-muted">✓ tsc -b (7 packages) · ✓ depcruise 7-layer DAG (0 violations) · ✓ vitest (all green in 14.2s)</div>',
        extraLines,
        '  </div>',
        '  <div class="term-quick-bar">',
        '    <span style="font-size:11px;color:#8e96a6;">' + (zh ? '点击试跑命令：' : 'Run live demo command:') + '</span>',
        '    <button class="term-run-btn" type="button" data-tcmd="status">harbor daemon status</button>',
        '    <button class="term-run-btn" type="button" data-tcmd="ws">harbor ws list</button>',
        '    <button class="term-run-btn" type="button" data-tcmd="arch">pnpm check:arch</button>',
        '  </div>',
        '</div>'
      ].join('');

      primaryPane.querySelectorAll('.term-run-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var key = btn.getAttribute('data-tcmd');
          var map = {
            status: { cmd: 'harbor daemon status', out: 'daemon: running (pid 4108, uptime 6d 14h) · sqlite: WAL ok · sessions: 4 persistent · pty: 2 attached' },
            ws: { cmd: 'harbor ws list', out: '1. harbors (main · mac-studio)   2. feat/fenced-pty (worktree · clean)   3. api-gateway (main · linux-dev)' },
            arch: { cmd: 'pnpm check:arch', out: '✓ contracts → pty / agent-adapters → core → server → cli / frontend (0 violations)' }
          };
          state.termHistory = state.termHistory.slice(-2).concat([map[key]]);
          renderDesktopWorkbench();
        });
      });
      return;

    } else if (state.scenario === 'bot') {
      primaryPane.style.padding = '';
      urlEl.textContent = 'http://127.0.0.1:4310/#bot/arch-partner/sess_orchestrate';
      col2Head.textContent = zh ? '架构搭档' : 'Arch Partner';
      mainTitle.textContent = zh ? '跨仓协议对齐与远端节点回归验证' : 'Cross-repo contract sync & remote regression';
      mainBadge.textContent = 'SOUL.md · MEMORY.md';
      mainBadge.hidden = false;

      var foldedWorkersHtml = state.botFoldOpen
        ? '<div class="wb-list-item indented"><span class="s-dot muted"></span><span>' + (zh ? '✓ 已完成：核对 wire 二进制帧头' : '✓ Done: Verify wire frame header') + '</span></div>' +
          '<div class="wb-list-item indented"><span class="s-dot muted"></span><span>' + (zh ? '✓ 已完成：生成 ADR-0018 摘要' : '✓ Done: Summarize ADR-0018') + '</span></div>' +
          '<div class="wb-list-item indented"><span class="s-dot muted"></span><span>' + (zh ? '✓ 已完成：清理旧版测试快照' : '✓ Done: Prune stale test snapshots') + '</span></div>'
        : '';

      col2List.innerHTML = [
        '<div class="wb-group-label">' + (zh ? '会话 · 活跃露出 / 完结折叠' : 'SESSIONS · AUTO-FOLDED') + '</div>',
        '<button class="wb-list-item active" type="button">',
        '  <span class="s-dot run"></span>',
        '  <span>' + (zh ? '跨仓协议对齐与派发' : 'Cross-repo contract sync') + '</span>',
        '</button>',
        '<div class="wb-list-item indented">',
        '  <span class="s-dot run"></span>',
        '  <span>' + (zh ? '⚙ Worker · Codex (harbors)' : '⚙ Worker · Codex (harbors)') + '</span>',
        '</div>',
        '<div class="wb-list-item indented">',
        '  <span class="s-dot ok"></span>',
        '  <span>' + (zh ? '↗ 1 跳委派 · @linux 发布巡检' : '↗ 1-Hop · @linux Release Bot') + '</span>',
        '</div>',
        '<button id="wb-toggle-fold" class="wb-fold-row" type="button">',
        '  <span>' + (state.botFoldOpen ? '▾ ' : '↳ ') + (zh ? '已完成 3 个委派（点击展开/收拢）' : '3 completed delegations (click to toggle)') + '</span>',
        '</button>',
        foldedWorkersHtml,
        '<div class="wb-group-label">' + (zh ? '更早' : 'EARLIER') + '</div>',
        '<div class="wb-fold-row">' + (zh ? '▸ 更早 (6 · 查看历史原地高亮不跳位)' : '▸ Earlier (6 · in-place highlight without jumping)') + '</div>'
      ].join('');

      primaryPane.innerHTML = [
        '<div class="wb-chat-stream">',
        '  <div class="wb-user-msg">' + (zh
            ? '按 MEMORY.md 里的分层规范更新本机 harbors 的契约字段，并让 linux 开发机上的「发布巡检」Bot 跑一次集成回归。'
            : 'Update local harbors contracts per MEMORY.md rules, and ask Release Bot on linux-dev to run integration tests.') +
        '  </div>',
        '  <div class="wb-agent-msg">',
        '    <div class="wb-agent-header">',
        '      <span>' + (zh ? '狐 架构搭档 (Persistent Bot)' : 'Arch Partner (Persistent Bot)') + '</span>',
        '      <span class="wb-engine-tag">MEMORY.md synced · 1-Hop Guard</span>',
        '    </div>',
        '    <p style="margin:0">' + (zh
            ? '已读取长期记忆：保持 contracts 零外部依赖。我已自动启动 1 个同机隔离 Worktree Worker，并向在线主机 @linux-dev 的「发布巡检」发起 1 跳异步委派（无需人工填表启动 Worker）：'
            : 'Loaded MEMORY.md: keeping @harbor/contracts zero-dependency. Dispatched 1 local isolated Worktree Worker and 1-hop delegation to @linux-dev / Release Bot:') +
        '    </p>',
        '    <div class="mini-kv-list">',
        '      <div class="mini-kv"><span>⚙ Local Worker · feat/wire-v2 (Codex)</span><span style="color:var(--run-fg)">' + (zh ? '继承当前会话权限 · 运行中' : 'Inherits session mode · Running') + '</span></div>',
        '      <div class="mini-kv"><span>↗ Remote Bot · @linux-dev / ' + (zh ? '发布巡检' : 'Release Bot') + '</span><span style="color:var(--ok-fg)">' + (zh ? 'Outbox 已回报：142 tests passed' : 'Outbox returned: 142 tests passed') + '</span></div>',
        '    </div>',
        '  </div>',
        '</div>',
        '<div class="wb-composer-box">',
        '  <div class="wb-composer-input">',
        '    <span>' + (zh ? '继续向常驻搭档交代跨项目指令（输入 @ 直接引用同机项目与协作 Bot）…' : 'Message persistent Bot (type @ to reference projects and peer Bots)…') + '</span>',
        '    <span class="wb-send-pill">⏎</span>',
        '  </div>',
        '</div>'
      ].join('');

      var foldBtn = document.getElementById('wb-toggle-fold');
      if (foldBtn) {
        foldBtn.addEventListener('click', function () {
          state.botFoldOpen = !state.botFoldOpen;
          renderDesktopWorkbench();
        });
      }

    } else if (state.scenario === 'tasks') {
      primaryPane.style.padding = '';
      urlEl.textContent = 'http://127.0.0.1:4310/#tasks/today';
      col2Head.textContent = zh ? '任务中心' : 'Task Center';
      mainTitle.textContent = zh ? '★ 今天' : '★ Today';
      mainBadge.textContent = zh ? '可选扩展 · 对等漫游账本' : 'Optional Plugin · HLC Roaming';
      mainBadge.hidden = false;

      col2List.innerHTML = [
        '<button class="wb-list-item" type="button"><span>📥 ' + (zh ? '收件箱' : 'Inbox') + '</span><span class="wb-item-meta">2</span></button>',
        '<button class="wb-list-item active" type="button"><span>★ ' + (zh ? '今天' : 'Today') + '</span><span class="wb-item-meta" style="color:var(--warn-fg)">2</span></button>',
        '<button class="wb-list-item" type="button"><span>📅 ' + (zh ? '即将到来' : 'Upcoming') + '</span><span class="wb-item-meta">1</span></button>',
        '<button class="wb-list-item" type="button"><span>◇ ' + (zh ? '随时' : 'Anytime') + '</span></button>',
        '<button class="wb-list-item" type="button"><span>⚡ ' + (zh ? '进行中' : 'In Progress') + '</span><span class="wb-item-meta">2</span></button>',
        '<button class="wb-list-item" type="button"><span>✓ ' + (zh ? '日志' : 'Logbook') + '</span></button>',
        '<button class="wb-list-item" type="button"><span>↻ ' + (zh ? '循环任务' : 'Recurring') + '</span></button>'
      ].join('');

      function taskRowHtml(id, title, pillText, isHot) {
        var done = !!state.taskDone[id];
        return '<div class="wb-task-row' + (done ? ' done' : '') + '" data-task-id="' + id + '">' +
          '<span class="wb-checkbox">' + (done ? '✓' : '') + '</span>' +
          '<span class="wb-task-title">' + title + '</span>' +
          (pillText ? '<span class="wb-bookmark-pill' + (isHot ? ' hot' : '') + '">' + pillText + '</span>' : '') +
        '</div>';
      }

      primaryPane.innerHTML = [
        '<div class="wb-task-canvas">',
        taskRowHtml('t1',
          zh ? '核对 PTY 前台进程组围栏写入与 7 层架构门禁' : 'Verify PTY fg_pgid write fence & 7-layer DAG gate',
          zh ? '● 待授权 · 2 个会话' : '● Approval · 2 sessions',
          true
        ),
        '  <div class="wb-task-expanded">',
        '    <div style="font-size:12.5px;font-weight:600;margin-bottom:6px;">' + (zh ? '原地展开卡（0ms 瞬开 · 跨主机单向会话活书签）' : 'Inline Expanded Card (0ms · Cross-host live session bookmarks)') + '</div>',
        '    <div style="font-size:12px;color:var(--text-secondary);margin-bottom:10px;">' + (zh
              ? '任务系统对底层 Agent 100% 零感知、零指令注入；即使远端主机合盖离线，本地任务账本依然 100% 可编辑、可勾选完成。'
              : 'Zero prompt injection into agents; tasks remain 100% editable offline via SQLite HLC peer roaming.') + '</div>',
        '    <div class="mini-kv-list">',
        '      <div class="mini-kv"><span>● @mac-studio / harbors · ' + (zh ? '校验 7 层架构门禁' : 'Verify 7-layer DAG') + '</span><span style="color:var(--warn-fg)">' + (zh ? '等待工具授权 →' : 'Pending approval →') + '</span></div>',
        '      <div class="mini-kv"><span>● @linux-dev / api-gateway · zsh</span><span style="color:var(--ok-fg)">' + (zh ? '终端存活 · 空闲' : 'PTY alive · Idle') + '</span></div>',
        '    </div>',
        '  </div>',
        taskRowHtml('t2',
          zh ? '每日早间架构与依赖健康度只读巡检（日历循环 · Plan 模式双护栏）' : 'Daily morning architecture health check (Calendar recurring · Plan mode guardrails)',
          zh ? '↻ 工作日 09:00' : '↻ Weekdays 09:00',
          false
        ),
        taskRowHtml('t3',
          zh ? '验证手机端 390px 双列实色抽屉与终端辅助键条' : 'Verify 390px mobile dual-column solid drawer & terminal keybar',
          zh ? '已完成' : 'Completed',
          false
        ),
        '</div>',
        '<div style="display:flex;justify-content:space-between;align-items:center;padding-top:12px;border-top:1px solid var(--border-subtle);font-size:11.5px;color:var(--text-muted);">',
        '  <span>' + (zh ? '点击任意任务勾选框体验乐观完成反馈 · 按 N 键 1 秒原地新建' : 'Click any checkbox to toggle completion · Press N for 1s inline creation') + '</span>',
        '  <span class="mono">pnpm run plugin disable task</span>',
        '</div>'
      ].join('');

      primaryPane.querySelectorAll('.wb-task-row').forEach(function (row) {
        row.addEventListener('click', function () {
          var id = row.getAttribute('data-task-id');
          state.taskDone[id] = !state.taskDone[id];
          renderDesktopWorkbench();
          showToast(state.taskDone[id]
            ? (zh ? '✓ 已标记完成（支持无损保留关联会话撤销）' : '✓ Task completed (bookmarks preserved on undo)')
            : (zh ? '已恢复为进行中' : 'Reopened task'));
        });
      });
    }

    if (state.scenario !== 'terminal') {
      primaryPane.style.padding = '';
    }

    // Sub-navigation clicks inside Col 2
    col2List.querySelectorAll('[data-sub-go]').forEach(function (item) {
      item.addEventListener('click', function () {
        var target = item.getAttribute('data-sub-go');
        if (target === 'terminal') {
          state.scenario = 'terminal';
          renderDesktopWorkbench();
        } else if (target === 'chat' || target === 'chat-2') {
          state.scenario = 'chat';
          renderDesktopWorkbench();
        }
      });
    });
  }

  /* ==========================================================================
     5. Render Mobile 390px Full-Parity Stage
     ========================================================================== */
  function renderMobileStage() {
    var zh = state.lang === 'zh';
    var area = document.getElementById('phone-content-area');
    if (!area) return;

    document.querySelectorAll('.phone-view-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-phone-view') === state.phoneView);
    });

    if (state.phoneView === 'chat') {
      area.innerHTML = [
        '<div style="padding:14px;display:flex;flex-direction:column;gap:10px;font-size:12.5px;">',
        '  <div class="wb-user-msg" style="font-size:12px;">' + (zh ? '在手机上检查 feat/fenced-pty 分支测试并切到 Turbo 模式。' : 'Check feat/fenced-pty tests from phone and switch to Turbo mode.') + '</div>',
        '  <div class="wb-agent-msg" style="font-size:12px;">',
        '    <div class="wb-agent-header"><span>Claude Code</span><span class="wb-engine-tag">mac-studio</span></div>',
        '    <div>' + (zh ? '全部 142 项单元与集成测试已通过，工作树干净。底栏随时可切权限或打开 /btw 半屏实色旁路卡。' : 'All 142 unit & E2E tests passed. Switch modes or open /btw solid sheet right below.') + '</div>',
        '  </div>',
        '</div>',
        '<div style="padding:10px;border-top:1px solid var(--border-subtle);background:var(--bg-surface);">',
        '  <div style="display:flex;gap:4px;flex-wrap:wrap;margin-bottom:8px;">',
        '    <span class="mini-tag">Plan</span>',
        '    <span class="mini-tag accent">Accept Edits</span>',
        '    <span class="mini-tag warn">Turbo ▾</span>',
        '    <span class="mini-tag">/btw</span>',
        '  </div>',
        '  <div style="display:flex;justify-content:space-between;align-items:center;padding:7px 10px;border-radius:8px;background:var(--bg-input);border:1px solid var(--border-subtle);font-size:12px;color:var(--text-muted);">',
        '    <span>' + (zh ? '向 Agent 提问（支持 / 与 @）…' : 'Message agent (/ & @ supported)…') + '</span>',
        '    <span style="color:var(--accent-fg);font-weight:700;">↑</span>',
        '  </div>',
        '</div>'
      ].join('');
    } else {
      area.innerHTML = [
        '<div style="flex:1;background:#121317;color:#dfe4ed;padding:14px;font-family:var(--font-mono);font-size:11.5px;line-height:1.7;">',
        '  <div style="color:#7e8594;"># @xterm/headless mobile attach</div>',
        '  <div><span style="color:#4ade80;">➜</span> harbors $ harbor daemon status</div>',
        '  <div style="color:#9aa2b2;">daemon: running · 2 hosts paired</div>',
        '  <div><span style="color:#4ade80;">➜</span> harbors $ <span style="color:#6cb2ff;">' + state.phoneLastKey + '</span><span style="background:#6cb2ff;color:#121317;"> </span></div>',
        '</div>',
        '<div>',
        '  <div class="phone-keybar">',
        '    <button class="phone-key" type="button" data-pkey="Esc">Esc</button>',
        '    <button class="phone-key" type="button" data-pkey="Tab">Tab</button>',
        '    <button class="phone-key" type="button" data-pkey="^C">Ctrl+C</button>',
        '    <button class="phone-key" type="button" data-pkey="↑">↑</button>',
        '    <button class="phone-key" type="button" data-pkey="↓">↓</button>',
        '    <button class="phone-key" type="button" data-pkey="←">←</button>',
        '    <button class="phone-key" type="button" data-pkey="→">→</button>',
        '  </div>',
        '</div>'
      ].join('');

      area.querySelectorAll('.phone-key').forEach(function (k) {
        k.addEventListener('click', function () {
          var keyName = k.getAttribute('data-pkey');
          var samples = {
            'Esc': 'vim: normal mode [Esc]',
            'Tab': 'pnpm check:arch',
            '^C': '^C (SIGINT sent safely)',
            '↑': 'harbor ws list',
            '↓': 'harbor session list',
            '←': 'pnpm test:main',
            '→': 'harbor daemon restart'
          };
          state.phoneLastKey = samples[keyName] || keyName;
          renderMobileStage();
        });
      });
    }
  }

  /* ==========================================================================
     6. Quick Start Snippets
     ========================================================================== */
  var QS_SNIPPETS = {
    launch: 'git clone https://github.com/itharbors/harbors.git\ncd harbors\npnpm install && pnpm build\npnpm start   # http://127.0.0.1:4310',
    cli: '# Create an isolated Git worktree and run a zero-injection Codex session\nharbor ws create feat/auth --repo /path/to/repo\nharbor session start --project feat/auth --kind codex --prompt "Inspect build scripts and run tests" --wait',
    daemon: '# Link harbor CLI globally and manage daemon / optional extensions\npnpm --filter @harbor/cli link --global\nharbor daemon status\nharbor daemon restart          # Preserves active sessions & headless PTYs\npnpm run plugin disable task   # Optional: cleanly disable Task Center',
    tools: '# Companion cross-platform browser & desktop automation CLIs (macOS / Linux)\ncurl -fsSL https://raw.githubusercontent.com/itharbors/agent-tools/main/install.sh | bash\nchrome-ctl help'
  };

  function renderQuickStart() {
    var codeEl = document.getElementById('qs-code-block');
    if (codeEl) {
      codeEl.textContent = QS_SNIPPETS[state.activeQs] || QS_SNIPPETS.launch;
    }
    document.querySelectorAll('.qs-tab-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-qs') === state.activeQs);
    });
  }

  /* ==========================================================================
     7. Language & Theme Switching
     ========================================================================== */
  function applyLanguage(lang) {
    state.lang = lang === 'en' ? 'en' : 'zh';
    var dict = I18N[state.lang];
    document.documentElement.setAttribute('data-lang', state.lang);
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
    document.title = dict.page_title;

    var langBtn = document.getElementById('lang-toggle');
    if (langBtn) langBtn.textContent = dict.lang_btn;

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        if (HTML_KEYS[key]) el.innerHTML = dict[key];
        else el.textContent = dict[key];
      }
    });

    try { localStorage.setItem('harbors-site-lang', state.lang); } catch (e) {}
    renderDesktopWorkbench();
    renderMobileStage();
  }

  function applyTheme(theme) {
    state.theme = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    var meta = document.getElementById('meta-theme-color');
    if (meta) meta.setAttribute('content', state.theme === 'light' ? '#f5f6f9' : '#111215');
    try { localStorage.setItem('harbors-site-theme', state.theme); } catch (e) {}
  }

  /* ==========================================================================
     8. Event Bindings
     ========================================================================== */
  document.getElementById('lang-toggle').addEventListener('click', function () {
    applyLanguage(state.lang === 'zh' ? 'en' : 'zh');
  });

  document.getElementById('theme-toggle').addEventListener('click', function () {
    applyTheme(state.theme === 'light' ? 'dark' : 'light');
  });

  document.getElementById('hero-copy-btn').addEventListener('click', function () {
    copyToClipboard('git clone https://github.com/itharbors/harbors.git && cd harbors && pnpm install && pnpm build && pnpm start');
  });

  // Scenario tabs
  document.querySelectorAll('.scenario-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      state.scenario = tab.getAttribute('data-scenario');
      if (state.viewport !== 'desktop') {
        setViewport('desktop');
      }
      renderDesktopWorkbench();
    });
  });

  // Col 1 scope rows
  document.querySelectorAll('[data-goto-scenario]').forEach(function (row) {
    row.addEventListener('click', function () {
      state.scenario = row.getAttribute('data-goto-scenario');
      renderDesktopWorkbench();
    });
  });

  // Col 2 "+" button resets/opens clean chat
  document.getElementById('wb-col2-plus').addEventListener('click', function () {
    state.scenario = 'chat';
    state.toolApproved = false;
    renderDesktopWorkbench();
    showToast(state.lang === 'zh' ? '免弹窗即开原生会话（首条消息懒启动）' : 'Zero-modal native session ready');
  });

  // Focus mode [◧] button
  document.getElementById('wb-focus-toggle').addEventListener('click', function () {
    state.focusMode = !state.focusMode;
    document.getElementById('wb-shell').classList.toggle('focus-mode', state.focusMode);
  });

  // /btw Side Q&A toggle & quote back
  document.getElementById('wb-side-toggle').addEventListener('click', function () {
    state.sideOpen = !state.sideOpen;
    renderDesktopWorkbench();
  });

  document.getElementById('wb-quote-to-main').addEventListener('click', function () {
    state.quotedToMain = true;
    state.sideOpen = false;
    renderDesktopWorkbench();
  });

  // ⌘K Command Palette inside workbench
  var cmdkOverlay = document.getElementById('wb-cmdk-overlay');
  document.getElementById('wb-open-cmdk').addEventListener('click', function () {
    cmdkOverlay.hidden = false;
  });
  document.getElementById('wb-close-cmdk').addEventListener('click', function () {
    cmdkOverlay.hidden = true;
  });
  cmdkOverlay.addEventListener('click', function (e) {
    if (e.target === cmdkOverlay) cmdkOverlay.hidden = true;
  });
  document.querySelectorAll('[data-cmdk-go]').forEach(function (item) {
    item.addEventListener('click', function () {
      state.scenario = item.getAttribute('data-cmdk-go');
      cmdkOverlay.hidden = true;
      renderDesktopWorkbench();
    });
  });

  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      if (state.viewport === 'desktop') {
        e.preventDefault();
        cmdkOverlay.hidden = !cmdkOverlay.hidden;
      }
    } else if (e.key === 'Escape') {
      if (!cmdkOverlay.hidden) cmdkOverlay.hidden = true;
      else if (state.sideOpen) {
        state.sideOpen = false;
        renderDesktopWorkbench();
      }
    }
  });

  // Desktop vs Mobile viewport switcher
  function setViewport(vp) {
    state.viewport = vp === 'mobile' ? 'mobile' : 'desktop';
    document.querySelectorAll('.vp-btn').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-vp') === state.viewport);
    });
    document.getElementById('wb-desktop-stage').hidden = state.viewport !== 'desktop';
    document.getElementById('wb-mobile-stage').hidden = state.viewport !== 'mobile';
  }

  document.querySelectorAll('.vp-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      setViewport(btn.getAttribute('data-vp'));
    });
  });

  // Mobile dual-column drawer & view switcher
  var phoneDrawer = document.getElementById('phone-dual-drawer');
  document.getElementById('phone-drawer-toggle').addEventListener('click', function () {
    phoneDrawer.hidden = !phoneDrawer.hidden;
  });
  document.getElementById('phone-drawer-close').addEventListener('click', function () {
    phoneDrawer.hidden = true;
  });
  phoneDrawer.addEventListener('click', function (e) {
    if (e.target === phoneDrawer) phoneDrawer.hidden = true;
  });
  document.querySelectorAll('.phone-view-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.phoneView = btn.getAttribute('data-phone-view');
      phoneDrawer.hidden = true;
      renderMobileStage();
    });
  });

  // Quick start tabs & copy
  document.querySelectorAll('.qs-tab-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.activeQs = btn.getAttribute('data-qs');
      renderQuickStart();
    });
  });

  document.getElementById('qs-copy-btn').addEventListener('click', function () {
    copyToClipboard(QS_SNIPPETS[state.activeQs] || QS_SNIPPETS.launch);
  });

  /* ==========================================================================
     9. Initial Boot
     ========================================================================== */
  applyLanguage(state.lang);
  renderQuickStart();
})();
