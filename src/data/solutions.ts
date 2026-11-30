export type Solution = {
  slug: string
  title: string
  subtitle: string
  description: string
  version: string
  license: string
  stars: string
  verifiedAt: string
  tags: string[]
  category: '仓库自治' | '编程 Agent'
  tone: 'pink' | 'green' | 'blue' | 'yellow'
  lifecycle?: 'active' | 'watch' | 'archived'
  archivedAt?: string
  archiveReason?: string
  archiveEvidenceUrl?: string
  successorSlug?: string
}

export const solutions: Solution[] = [
  {
    slug: 'superqode', title: 'SuperQode', subtitle: '用 HarnessSpec、WorkOrder 与 SuperGauge 把交付变成带签名的门禁流水线',
    description: 'Apache-2.0 Harness 工程化工具链：HarnessSpec / FactorySpec 以版本化合同约束运行时与权限，WorkOrder 驱动有界 worker，隐藏评估器与 SuperGauge 治理质量，apply / merge 必须人工签名。固定 PyPI 2.35.0 · main@61b3013；实测 venv 安装、CLI 与 harness init / doctor 17 项检查（B 级），真实模型交付未执行。',
    version: 'PyPI 2.35.0 · main@61b3013', license: 'Apache-2.0', stars: 'Harness 工程化', verifiedAt: '2026-11-29',
    tags: ['Python 3.12–3.13', 'HarnessSpec 合同', 'SuperGauge 评估', '人工签名门禁'], category: '仓库自治', tone: 'pink',
  },
  {
    slug: 'scion', title: 'Scion', subtitle: '用 Hub、Runtime Broker 与隔离工作区组织异构 Agent 协作',
    description: 'Apache-2.0 多 Agent 与人员协作平台：统一身份、状态和分派，连接 Docker、Podman、Kubernetes、Cloud Run 等 Runtime；模板、Skill Bank 和四类 workspace 复用角色与隔离策略。固定 v0.3.0 · tag@7035829；本次仅 C 级文档与源码核验，CLI、容器和真实模型未运行。',
    version: 'v0.3.0 · tag@7035829', license: 'Apache-2.0', stars: '多 Agent 控制面', verifiedAt: '2026-11-28',
    tags: ['Hub + Broker', '多 harness', '四类 Workspace', 'Hosted / HA'], category: '仓库自治', tone: 'blue',
  },
  {
    slug: 'ase', title: 'ASE', subtitle: '用持久任务、工程技能和可选 Fleet 组织 Agent 软件工程',
    description: '围绕 Claude Code 的 Apache-2.0 工程工具箱，对 Copilot / Codex 提供较弱支持：插件、数十个技能、CLI / MCP、任务看板与附件串联计划、draft、实现、资格和集成。固定 2.1.6；实测隔离安装、Node 22.22 CLI 与 enterprise Fleet 配置生成，真实模型和 Fleet 启动未执行。',
    version: '2.1.6 · tag@8c1c959', license: 'Apache-2.0', stars: '任务驱动工程', verifiedAt: '2026-11-27',
    tags: ['Node ≥22.22', 'Claude Code', 'Task Store', '可选 Agent Fleet'], category: '仓库自治', tone: 'green',
  },
  {
    slug: 'loom', title: 'Loom', subtitle: '用 Rust MCP 状态机，把编码 Agent 变成可恢复的交付环',
    description: 'Apache-2.0 开放交付 harness：请求清单、字段组读取、writeTargets 与 TaskResult 串联澄清、计划、执行、评审、修复和本地预览。固定 0.3.0 · main@fc4c0ba；脚本语法与 7 项 Python 测试通过，Release、Rust、真实模型和 Docker 未实测。',
    version: 'v0.3.0 · main@fc4c0ba', license: 'Apache-2.0', stars: '状态化交付', verifiedAt: '2026-11-26',
    tags: ['Rust MCP', 'Python ≥ 3.11', '.loom 状态', '本地 Compose 预览'], category: '仓库自治', tone: 'yellow',
  },
  {
    slug: 'omnigent', title: 'Omnigent', subtitle: '把异构编码 Agent 纳入同一控制、协作与策略层',
    description: 'Apache-2.0 多 Agent 元 harness：统一 CLI / Web UI、服务与执行宿主，Agent YAML 声明子 Agent 和策略；Polly 示例以并行 worktree、固定 diff 和跨供应商评审交付 PR。固定 v0.23.0；仅实测安装、CLI 与规格解析。',
    version: 'v0.23.0', license: 'Apache-2.0', stars: '多 Agent 控制层', verifiedAt: '2026-11-25',
    tags: ['Python 3.12+', '多 harness', '策略门禁', 'Polly worktree'], category: '仓库自治', tone: 'blue',
  },
  {
    slug: 'swe-af', title: 'SWE-AF', subtitle: '用 Issue DAG、三层控制环和 checkpoint 驱动自治工程队',
    description: 'AgentField 上的 Apache-2.0 软件工厂节点：目标经 PRD、架构和 Issue DAG 进入 worktree 并行编码、评审、QA、合并与验证。固定 main@0de5364；Python 2,641 项测试通过，真实模型与 Go 未执行。',
    version: 'main@0de5364', license: 'Apache-2.0', stars: '自治工程队', verifiedAt: '2026-11-24',
    tags: ['Python 3.12', 'Issue DAG', '三层控制环', 'checkpoint'], category: '仓库自治', tone: 'green',
  },
  {
    slug: 'metagpt', title: 'MetaGPT', subtitle: '把软件公司的 SOP 落成角色、消息与文件产物',
    description: 'FoundationAgents 的 MIT 多角色框架：ProductManager、Architect、ProjectManager、Engineer 与可选 QA 通过共享环境和 ProjectRepo 协作。本页固定 v0.8.1，实测依赖漂移、核心导入与 CLI 兼容组合；真实模型生成未执行。',
    version: 'v0.8.1', license: 'MIT', stars: '角色化 SOP', verifiedAt: '2026-11-23',
    tags: ['Python 3.11', '多角色 SOP', '消息订阅', 'ProjectRepo'], category: '编程 Agent', tone: 'pink',
  },
  {
    slug: 'agentless', title: 'Agentless', subtitle: '不用自由工具循环，把修复拆成定位、生成、验证选择',
    description: 'OpenAutoCoder 的 MIT 研究流水线：层级定位、多样本补丁、回归 / 复现测试与多数投票。适合研究固定流程和 SWE-bench 复现；官方依赖未锁定，本页给出 2026 年实测兼容组合。',
    version: 'v1.5.0', license: 'MIT', stars: '2.1k', verifiedAt: '2026-11-22',
    tags: ['Python 3.11', 'SWE-bench', '固定流水线', 'JSONL 证据'], category: '编程 Agent', tone: 'blue',
  },
  {
    slug: 'swe-agent', title: 'SWE-agent', subtitle: 'SWE-bench 时代的高影响力 Agent 框架，现由 mini 接棒',
    description: 'Python ≥ 3.11 的 MIT 研究框架，完整呈现 ACI、工具束、轨迹与批量实验。官方已进入维护模式并推荐 mini-SWE-agent；本页固定 v1.1.0，保留源码复现、Docker / Modal 路线与历史迁移边界。',
    version: 'v1.1.0', license: 'MIT', stars: '遗产研究', verifiedAt: '2026-11-21',
    tags: ['Python ≥ 3.11', 'SWE-ReX', 'ACI', '研究 / 批处理'], category: '编程 Agent', tone: 'yellow',
    lifecycle: 'archived', archivedAt: '2026-11-23',
    archiveReason: '官方 README 声明开发重心已转向 mini-SWE-agent（superseded）。',
    archiveEvidenceUrl: 'https://github.com/SWE-agent/SWE-agent#readme',
    successorSlug: 'mini-swe-agent',
  },
  {
    slug: 'mini-swe-agent', title: 'mini-SWE-agent', subtitle: '用约 100 行核心逻辑，跑通模型到补丁的最小闭环',
    description: 'SWE-agent 团队当前的轻量主线。线性 messages、可替换 Model / Environment、完整 trajectory 与成本限制；适合作为外层软件工厂的单任务执行内核，而不是直接替代 CI、人审与权限系统。',
    version: 'v2.4.6', license: 'MIT', stars: '官方主线', verifiedAt: '2026-11-21',
    tags: ['Python ≥ 3.10', 'bash-only', 'Docker 可选', '可序列化轨迹'], category: '编程 Agent', tone: 'green',
  },
  {
    slug: 'openhands-agent-canvas', title: 'OpenHands Agent Canvas', subtitle: '把多步骤研发流程，画成一张可检查的动态白板',
    description: 'OpenHands v1 的全新本地界面：Conversation 是实时会话流，Plan 是带进度和子任务的动态计划。适合希望观察、暂停并接管编码 Agent 的团队，也适合作为软件工厂的人机协作前端。',
    version: 'v1.43.0', license: 'MIT', stars: '28.9k', verifiedAt: '2026-11-20',
    tags: ['Electron + React', 'FastAPI', '多会话', '人工接管'], category: '编程 Agent', tone: 'pink',
  },
]

export const solutionsEn: Solution[] = [
  {
    slug: 'superqode', title: 'SuperQode', subtitle: 'HarnessSpec, WorkOrders, and SuperGauge turn delivery into a signed, gated pipeline',
    description: 'An Apache-2.0 harness-engineering toolchain: HarnessSpec / FactorySpec pin runtime and permissions as versioned contracts, WorkOrders drive bounded workers, hidden evaluators and SuperGauge govern quality, and apply / merge require a human signature. Pins PyPI 2.35.0 · main@61b3013; venv install, CLI, and harness init / doctor (17 checks) were tested at level B, while real-model delivery was not executed.',
    version: 'PyPI 2.35.0 · main@61b3013', license: 'Apache-2.0', stars: 'Harness engineering', verifiedAt: '2026-11-29',
    tags: ['Python 3.12-3.13', 'HarnessSpec contracts', 'SuperGauge evals', 'Human-signature gates'], category: '仓库自治', tone: 'pink',
  },
  {
    slug: 'scion', title: 'Scion', subtitle: 'A Hub, Runtime Brokers, and isolated workspaces organize heterogeneous Agent collaboration',
    description: 'An Apache-2.0 collaboration platform for Agents and people: centralized identity, state, and dispatch connect to Docker, Podman, Kubernetes, Cloud Run, and other Runtimes. Templates, a Skill Bank, and four workspace modes reuse roles and isolation strategies. Pins v0.3.0 · tag@7035829; level-C documentation and source review only, with no CLI, container, or real-model execution.',
    version: 'v0.3.0 · tag@7035829', license: 'Apache-2.0', stars: 'Multi-Agent control plane', verifiedAt: '2026-11-28',
    tags: ['Hub + Broker', 'Multi-harness', 'Four workspace modes', 'Hosted / HA'], category: '仓库自治', tone: 'blue',
  },
  {
    slug: 'ase', title: 'ASE', subtitle: 'Persistent tasks, engineering skills, and an optional Fleet organize Agentic Software Engineering',
    description: 'An Apache-2.0 toolkit built primarily around Claude Code, with reduced Copilot / Codex support. Its plugin, dozens of skills, CLI / MCP, task boards, and attachments connect plans, drafts, implementation, qualification, and integration. Pins 2.1.6; isolated installation, Node 22.22 CLI, and enterprise Fleet configuration were tested, while real models and Fleet startup were not.',
    version: '2.1.6 · tag@8c1c959', license: 'Apache-2.0', stars: 'Task-driven engineering', verifiedAt: '2026-11-27',
    tags: ['Node ≥22.22', 'Claude Code', 'Task Store', 'Optional Agent Fleet'], category: '仓库自治', tone: 'green',
  },
  {
    slug: 'loom', title: 'Loom', subtitle: 'A Rust MCP state machine turns a coding Agent into a recoverable delivery loop',
    description: 'An Apache-2.0 open delivery harness: request manifests, field-group reads, writeTargets, and TaskResults connect clarification, planning, execution, review, repair, and local preview. Pins 0.3.0 · main@fc4c0ba; syntax and seven Python tests passed, while Release, Rust, real models, and Docker were not tested.',
    version: 'v0.3.0 · main@fc4c0ba', license: 'Apache-2.0', stars: 'Stateful delivery', verifiedAt: '2026-11-26',
    tags: ['Rust MCP', 'Python ≥ 3.11', '.loom state', 'Local Compose preview'], category: '仓库自治', tone: 'yellow',
  },
  {
    slug: 'omnigent', title: 'Omnigent', subtitle: 'One control, collaboration, and policy layer for heterogeneous coding Agents',
    description: 'An Apache-2.0 multi-Agent meta-harness with shared CLI / Web UI, server, and execution hosts. Agent YAML declares sub-agents and policies, while Polly demonstrates parallel worktrees, pinned diffs, and cross-vendor review before PR delivery. Pins v0.23.0; only installation, CLI, and spec parsing were tested.',
    version: 'v0.23.0', license: 'Apache-2.0', stars: 'Multi-Agent control', verifiedAt: '2026-11-25',
    tags: ['Python 3.12+', 'Multi-harness', 'Policy gates', 'Polly worktrees'], category: '仓库自治', tone: 'blue',
  },
  {
    slug: 'swe-af', title: 'SWE-AF', subtitle: 'An autonomous engineering team driven by an Issue DAG, three control loops, and checkpoints',
    description: 'An Apache-2.0 software-factory node on AgentField: goals become PRDs, architecture, and an Issue DAG, then parallel worktree coding, review, QA, merge, and verification. Pins main@0de5364; 2,641 Python tests passed, while real models and Go were not executed.',
    version: 'main@0de5364', license: 'Apache-2.0', stars: 'Autonomous team', verifiedAt: '2026-11-24',
    tags: ['Python 3.12', 'Issue DAG', 'Three control loops', 'Checkpoints'], category: '仓库自治', tone: 'green',
  },
  {
    slug: 'metagpt', title: 'MetaGPT', subtitle: 'Software-company SOPs expressed as roles, messages, and file artifacts',
    description: 'FoundationAgents’ MIT-licensed multi-role framework: ProductManager, Architect, ProjectManager, Engineer, and optional QA collaborate through a shared environment and ProjectRepo. This analysis pins v0.8.1 and checks dependency drift, core imports, and CLI compatibility; real model generation was not executed.',
    version: 'v0.8.1', license: 'MIT', stars: 'Role-based SOP', verifiedAt: '2026-11-23',
    tags: ['Python 3.11', 'Multi-role SOP', 'Message subscriptions', 'ProjectRepo'], category: '编程 Agent', tone: 'pink',
  },
  {
    slug: 'agentless', title: 'Agentless', subtitle: 'A fixed pipeline for localization, repair, validation, and selection',
    description: 'OpenAutoCoder’s MIT-licensed research pipeline: hierarchical localization, multi-sample patches, regression / reproduction tests, and majority voting. Useful for studying fixed pipelines and SWE-bench reproduction; its official dependencies are unpinned, so this page records a compatibility combination verified in 2026.',
    version: 'v1.5.0', license: 'MIT', stars: '2.1k', verifiedAt: '2026-11-22',
    tags: ['Python 3.11', 'SWE-bench', 'Fixed pipeline', 'JSONL evidence'], category: '编程 Agent', tone: 'blue',
  },
  {
    slug: 'swe-agent', title: 'SWE-agent', subtitle: 'The influential SWE-bench-era agent framework, now succeeded by mini',
    description: 'An MIT-licensed research framework requiring Python 3.11 or later, with a complete ACI, tool bundles, trajectories, and batch experiments. The official project is in maintenance mode and recommends mini-SWE-agent. This analysis pins v1.1.0 and preserves source reproduction, Docker / Modal routes, and migration boundaries.',
    version: 'v1.1.0', license: 'MIT', stars: 'Legacy research', verifiedAt: '2026-11-21',
    tags: ['Python ≥ 3.11', 'SWE-ReX', 'ACI', 'Research / batches'], category: '编程 Agent', tone: 'yellow',
    lifecycle: 'archived', archivedAt: '2026-11-23',
    archiveReason: 'The official README states that active development has moved to mini-SWE-agent (superseded).',
    archiveEvidenceUrl: 'https://github.com/SWE-agent/SWE-agent#readme',
    successorSlug: 'mini-swe-agent',
  },
  {
    slug: 'mini-swe-agent', title: 'mini-SWE-agent', subtitle: 'A minimal model-to-patch loop with roughly 100 lines of core logic',
    description: 'The lightweight, current mainline from the SWE-agent team. Linear messages, replaceable Model / Environment protocols, complete trajectories, and cost limits make it a strong single-task execution kernel inside a larger software factory—not a replacement for CI, human review, or access control.',
    version: 'v2.4.6', license: 'MIT', stars: 'Official mainline', verifiedAt: '2026-11-21',
    tags: ['Python ≥ 3.10', 'bash-only', 'Optional Docker', 'Serializable traces'], category: '编程 Agent', tone: 'green',
  },
  {
    slug: 'openhands-agent-canvas', title: 'OpenHands Agent Canvas', subtitle: 'A live whiteboard for inspecting multi-step development work',
    description: 'A new local interface for OpenHands v1: Conversation is the live session stream, while Plan is a dynamic plan with progress and subtasks. It suits teams that want to observe, pause, and take over coding agents, and can serve as the human-agent collaboration front end of a software factory.',
    version: 'v1.43.0', license: 'MIT', stars: '28.9k', verifiedAt: '2026-11-20',
    tags: ['Electron + React', 'FastAPI', 'Multiple sessions', 'Human takeover'], category: '编程 Agent', tone: 'pink',
  },
]
