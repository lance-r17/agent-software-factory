import { Fragment } from 'react'
import { ArrowDown, ArrowLeft, ArrowRight, Check, Database, FileJson, GitBranch, KeyRound, RotateCcw, ShieldAlert } from 'lucide-react'
import type { Locale } from '../locale'

const copy = {
  zh: {
    architecture: {
      topLeft: '图 1 · HarnessSpec 与 FactorySpec 构成的控制面', topRight: '规格定义行为，WorkOrder 承载交付，Gauge 约束发布', inputLabel: '输入 / 仓库资产',
      issueTitle: '仓库拥有的合同', issueLines: ['harness.yaml：运行时、模型策略、工具', 'factory.yaml：七层工厂定义', 'eval tasks 与受保护评估器'], secretTitle: '连接与凭据策略', secretLines: ['ACP / A2A / MCP / UHP 互联', 'BYOK、订阅、本地模型与路由意图', '签名 API key 携带客户、层级与有效期'], coreLabel: 'SUPERQODE 控制面与执行面',
      localizeTitle: '控制面：macOS / CLI / TUI', localizeLines: ['Factory Studio 五步引导', 'sq factory / sq work / sq harness', '事件图谱统一各运行时输出'], repairTitle: 'WorkOrder 引擎 + Worker', repairLines: ['任务 DAG、租约、预算与崩溃恢复', '每任务隔离 Git worktree', '证据、检查、评审与最终决定'], validateTitle: '验证 + SuperGauge', validateLines: ['评估器从 worker 副本中移除', 'ship / hold / reject 绑定候选', '模型评审只能 hold 或 reject'], outputLabel: '输出 / 人工门禁',
      outputLines: ['补丁、评审、检查与轨迹', '绑定修订与候选的 SuperGauge 记录', '人工签名后才 apply 到工作树'], evidenceTitle: '改进回路边界', evidenceLines: ['held-out 门禁下优化 harness', '候选仍是可审阅 artifact', '评估只记录行为，不改写规格'],
      boundaryLead: '边界外：', boundaryBody: 'SuperQode 不提供模型与免费额度，开源包不含多客户端协作与托管团队管理；预算在任务边界强制执行，merge 与生产发布仍属外层人工流程。',
      caption: '规格是仓库拥有的可读合同，WorkOrder 是耐用交付机械，隐藏评估器与 SuperGauge 把发布绑定到人工签名。',
    },
    workflow: {
      topLeft: '图 2 · 从工厂定义到签名发布的工作流', topRight: '每个门禁都要落到可重放证据',
      steps: [
        ['定义工厂（FactorySpec）', '七层规格写明数据上下文、计算、推理、改进、编排、访问与跨层治理；修订与源提交一起版本化。'],
        ['编译并试运行 WorkOrder', '把保存的 FactorySpec 编译成固定计划，以 WorkOrder 形式准入队列；compile 只打印草稿，不入队不执行。'],
        ['Worker 有界领取任务', 'worker 原子领取依赖就绪任务，在隔离 worktree 中执行；租约与心跳支撑崩溃恢复。'],
        ['隐藏评估器验证', '评估器文件在 Agent 启动前从任务 worktree 移除；对只读副本逐项报告 passed / failed / blocked / never ran。'],
        ['SuperGauge 裁决', '对确切候选给出 ship / hold / reject；模型评审可以 hold 或 reject，但永远不能 approve。'],
        ['人工签名', '发布要求治理设定的 Gauge 等级（默认 L2）ship 记录与候选人签名同时成立，缺一不可。'],
        ['应用确切候选', 'apply 按候选 ID 与 SHA-256 摘要落到工作树；SuperQode 不替用户 stage 或 commit。'],
        ['评估并改进工厂', 'held-out 门禁下比较与改进 harness / 技能 / 路由；采用是显式动作，改进候选保留为证据。'],
      ],
      loopLabel: '有界改进回路', loopText: '评估 → 优化 → held-out 门禁 → 人工采用', caption: '发布需要 Gauge 记录与人工签名双重成立；任何单一信号都不构成交付授权。',
    },
    data: {
      topLeft: '图 3 · 规格、事件与证据合同', topRight: 'HarnessSpec、WorkOrder 与 Gauge 记录各自独立',
      events: [
        ['spec', 'HarnessSpec 六段执行模型', 'SPEC → MODEL → RUNTIME → TOOLS → SESSION → OUTPUT；会话耐用，harness 可替换且保留会话 ID。'],
        ['order', 'WorkOrder 耐用交付', '目标、任务 DAG、角色、预算、租约、worktree、证据、检查、评审与最终决定集中在一个 WorkOrder。'],
        ['verify', '受保护验证', '对确切候选的只读副本运行评估器；读取或写入评估器的尝试被记录，编辑被丢弃。'],
        ['gauge', 'SuperGauge 发布记录', '记录检查项、成立条件、验收人与回滚目标；开源规格，任何工具都可实现。'],
        ['improve', '改进与谱系', '路由、模型、运行时与 harness 谱系随工厂模块记录；GEPA Omni 单独暂存选中规格并跑密封 held-out 门禁。'],
      ],
      note: '本地默认 SQLite 加仓库拥有文件：.superqode/ 下的 factory.yaml、WorkOrder store 与 workers/ 心跳快照都可能包含需求、源码、模型输出与凭据引用。限制读取主体、保留期与备份范围；秘密只走受控 broker 与签名 key 流程。',
      caption: '规格、事件与证据分开保存；交付仍需可重放的 diff、检查、Gauge 记录与人工决定。',
    },
    deployment: {
      topLeft: '图 4 · 部署与验证路线', topRight: '本轮 B 级实测仅覆盖 A、B；C 路线命令来自官方文档',
      lanes: [
        { tag: 'A · PyPI 安装核验', title: '隔离环境安装与 CLI 检查', flow: ['venv 安装 2.35.0', '--version / --help', '子命令清单'], body: '本站已实测。Python 3.12 venv 安装成功，superqode 与 sq 版本输出一致，factory / work / harness 子命令可用。' },
        { tag: 'B · Harness 定义诊断', title: 'init + doctor 无模型检查', flow: ['harness init', '生成 spec', 'doctor 17 项'], body: '本站已实测。coding 模板生成 HarnessSpec 与 .agents 目录，doctor 报告 0 blocker、0 warning、17 项检查通过；未做任何模型调用。' },
        { tag: 'C · WorkOrder 交付', title: '队列、worker 与签名发布', flow: ['work create', 'worker 执行', 'approve + merge'], body: '官方路线，本站未执行。需要模型授权与真实仓库任务；验证、SuperGauge 与人工签名门禁须逐项独立验收。' },
      ],
      caption: '先证明安装与无模型诊断，再进入需要模型授权的 WorkOrder 与工厂路线；验收结论不得跨级继承。',
    },
  },
  en: {
    architecture: {
      topLeft: 'FIG 1 · A CONTROL PLANE OF HARNESSPEC AND FACTORYSPEC', topRight: 'Specs define behavior, WorkOrders carry delivery, Gauge gates release', inputLabel: 'INPUT / REPO ASSETS',
      issueTitle: 'Repository-owned contracts', issueLines: ['harness.yaml: runtime, model policy, tools', 'factory.yaml: seven-layer factory definition', 'Eval tasks and protected evaluators'], secretTitle: 'Connection and credential policy', secretLines: ['ACP / A2A / MCP / UHP interop', 'BYOK, subscriptions, local models, route intents', 'Signed API keys carry customer, tier, and expiry'], coreLabel: 'SUPERQODE CONTROL AND EXECUTION PLANES',
      localizeTitle: 'Control plane: macOS / CLI / TUI', localizeLines: ['Factory Studio five-step journey', 'sq factory / sq work / sq harness', 'One event graph across runtimes'], repairTitle: 'WorkOrder engine + workers', repairLines: ['Task DAG, leases, budgets, crash recovery', 'An isolated Git worktree per task', 'Evidence, checks, review, final decision'], validateTitle: 'Verification + SuperGauge', validateLines: ['Evaluators removed from worker copies', 'ship / hold / reject bound to the candidate', 'Model judges may hold or reject, never approve'], outputLabel: 'OUTPUT / HUMAN GATES',
      outputLines: ['Patches, reviews, checks, and traces', 'SuperGauge records bound to revision + candidate', 'apply reaches the tree only after a human signature'], evidenceTitle: 'Improvement-loop boundaries', evidenceLines: ['Harnesses improve under held-out gates', 'Candidates stay reviewable artifacts', 'Evaluation records behavior, never edits specs'],
      boundaryLead: 'Outside the boundary:', boundaryBody: ' SuperQode ships no model and no free credits; the open-source package excludes multi-client collaboration and hosted team admin. Budgets enforce at task boundaries; merge and production release stay with outer human processes.',
      caption: 'Specs are readable repository-owned contracts, WorkOrders are the durable delivery machinery, and hidden evaluators plus SuperGauge bind release to a human signature.',
    },
    workflow: {
      topLeft: 'FIG 2 · FACTORY DEFINITION TO SIGNED RELEASE', topRight: 'Every gate maps to replayable evidence',
      steps: [
        ['Define the Factory (FactorySpec)', 'Seven layers cover data context, compute, inference, improvement, orchestration, access, and cross-layer governance; revisions version with source commits.'],
        ['Compile and trial a WorkOrder', 'A saved FactorySpec compiles into a pinned plan admitted as a WorkOrder; compile only prints a draft and never queues or executes.'],
        ['Workers claim with bounds', 'Workers atomically claim dependency-ready tasks inside isolated worktrees; leases and heartbeats drive crash recovery.'],
        ['Hidden-evaluator verification', 'Evaluator files are removed from task worktrees before agents start; each check reports passed / failed / blocked / never ran against a read-only copy.'],
        ['SuperGauge verdict', 'The exact candidate receives ship / hold / reject; model judges may hold or reject but never approve.'],
        ['Human signature', 'Release requires the governance-set Gauge level (default L2) ship record and a candidate-bound human signature; neither alone suffices.'],
        ['Apply the exact candidate', 'apply lands a candidate by ID and SHA-256 digest; SuperQode never stages or commits the user checkout.'],
        ['Evaluate and improve the Factory', 'Compare and improve harnesses, skills, and routes under held-out gates; adoption is explicit and candidates remain evidence.'],
      ],
      loopLabel: 'Bounded improvement loop', loopText: 'Evaluate → optimize → held-out gate → human adopt', caption: 'Release needs both a Gauge record and a human signature; no single signal grants delivery authorization.',
    },
    data: {
      topLeft: 'FIG 3 · SPEC, EVENT, AND EVIDENCE CONTRACTS', topRight: 'HarnessSpec, WorkOrder, and Gauge records stay independent',
      events: [
        ['spec', 'HarnessSpec six-stage execution model', 'SPEC → MODEL → RUNTIME → TOOLS → SESSION → OUTPUT; sessions are durable and switching harnesses keeps the session ID.'],
        ['order', 'Durable WorkOrder delivery', 'Goal, task DAG, roles, budgets, leases, worktrees, evidence, checks, review, and the final decision live in one WorkOrder.'],
        ['verify', 'Protected verification', 'Evaluators run against a read-only copy of the exact candidate; read or write attempts on them are recorded, edits dropped.'],
        ['gauge', 'SuperGauge release record', 'Records what was checked, which conditions held, who accepted, and the revert target; an open specification any tool may implement.'],
        ['improve', 'Improvement and lineage', 'Route, model, runtime, and harness lineage persist with the factory module; GEPA Omni stages selected specs separately behind a sealed held-out gate.'],
      ],
      note: 'The local default is SQLite plus repository-owned files: factory.yaml, the WorkOrder store, and workers/ heartbeat snapshots under .superqode/ can hold requirements, source, model output, and credential references. Restrict readers, retention, and backup scope; secrets only move through the controlled broker and signed-key flows.',
      caption: 'Specs, events, and evidence persist separately; delivery still needs replayable diffs, checks, Gauge records, and human decisions.',
    },
    deployment: {
      topLeft: 'FIG 4 · DEPLOYMENT AND VERIFICATION ROUTES', topRight: 'Level-B local evidence covers A and B only; route C commands come from official docs',
      lanes: [
        { tag: 'A · PYPI INSTALL CHECKS', title: 'Isolated install and CLI checks', flow: ['venv installs 2.35.0', '--version / --help', 'Subcommand inventory'], body: 'Tested here. A Python 3.12 venv installed cleanly, superqode and sq report matching versions, and the factory / work / harness subcommands are available.' },
        { tag: 'B · HARNESS DEFINITION', title: 'Model-free init + doctor', flow: ['harness init', 'Spec generated', '17 doctor checks'], body: 'Tested here. The coding template generated a HarnessSpec and .agents directories; doctor reported 0 blockers, 0 warnings, 17 checks passed. No model call occurred.' },
        { tag: 'C · WORKORDER DELIVERY', title: 'Queue, workers, signed release', flow: ['work create', 'worker executes', 'approve + merge'], body: 'Official route, not executed here. It needs model authorization and a real repository task; verification, SuperGauge, and human-signature gates each need independent acceptance.' },
      ],
      caption: 'Prove installation and model-free diagnostics first, then enter model-backed WorkOrder and factory routes; acceptance never inherits across levels.',
    },
  },
}

function Lines({ lines }: { lines: string[] }) {
  return <small>{lines.map((line, index) => <Fragment key={line}>{index > 0 && <br />}{line}</Fragment>)}</small>
}

export function SuperqodeArchitectureDiagram({ locale }: { locale: Locale }) {
  const c = copy[locale].architecture
  return <figure className="paper-diagram architecture-diagram">
    <div className="diagram-topline"><span>{c.topLeft}</span><span>{c.topRight}</span></div>
    <div className="arch-grid">
      <div className="arch-column input-column">
        <span className="diagram-label">{c.inputLabel}</span>
        <div className="diagram-box yellow"><GitBranch /><strong>{c.issueTitle}</strong><Lines lines={c.issueLines} /></div>
        <div className="diagram-box pink"><KeyRound /><strong>{c.secretTitle}</strong><Lines lines={c.secretLines} /></div>
      </div>
      <div className="arch-arrow" aria-hidden="true"><ArrowRight /></div>
      <div className="arch-core">
        <span className="diagram-label">{c.coreLabel}</span>
        <div className="core-loop">
          <div className="diagram-box blue"><span className="box-index">1</span><strong>{c.localizeTitle}</strong><Lines lines={c.localizeLines} /></div>
          <div className="loop-arrows" aria-hidden="true"><span>admit <ArrowRight size={10} /></span><span><ArrowLeft size={10} /> state</span></div>
          <div className="diagram-box green"><span className="box-index">2</span><strong>{c.repairTitle}</strong><Lines lines={c.repairLines} /></div>
          <div className="loop-arrows" aria-hidden="true"><span>candidate <ArrowRight size={10} /></span><span><ArrowLeft size={10} /> verdict</span></div>
          <div className="diagram-box yellow"><span className="box-index">3</span><strong>{c.validateTitle}</strong><Lines lines={c.validateLines} /></div>
        </div>
      </div>
      <div className="arch-arrow" aria-hidden="true"><ArrowRight /></div>
      <div className="arch-column output-column">
        <span className="diagram-label">{c.outputLabel}</span>
        <div className="diagram-box green"><Check /><strong>Artifacts + evidence</strong><Lines lines={c.outputLines} /></div>
        <div className="diagram-box blue"><FileJson /><strong>{c.evidenceTitle}</strong><Lines lines={c.evidenceLines} /></div>
      </div>
    </div>
    <div className="diagram-boundary"><ShieldAlert size={18} /><strong>{c.boundaryLead}</strong>{c.boundaryBody}</div>
    <figcaption>{c.caption}</figcaption>
  </figure>
}

export function SuperqodeWorkflowDiagram({ locale }: { locale: Locale }) {
  const c = copy[locale].workflow
  return <figure className="paper-diagram workflow-diagram">
    <div className="diagram-topline"><span>{c.topLeft}</span><span>{c.topRight}</span></div>
    <ol className="workflow-steps">{c.steps.map(([title, text], index) => <li key={title} className={['yellow', 'blue', 'pink', 'green', 'blue', 'yellow', 'pink', 'green'][index]}>
      <span className="flow-number">{String(index + 1).padStart(2, '0')}</span><strong>{title}</strong><p>{text}</p>{index < c.steps.length - 1 && <ArrowDown className="flow-down" aria-hidden="true" />}
    </li>)}</ol>
    <div className="loop-back"><RotateCcw className="loop-back-icon" aria-hidden="true" /><span>{c.loopLabel}</span><strong>{c.loopText}</strong></div>
    <figcaption>{c.caption}</figcaption>
  </figure>
}

export function SuperqodeDataEventDiagram({ locale }: { locale: Locale }) {
  const c = copy[locale].data
  return <figure className="paper-diagram data-diagram">
    <div className="diagram-topline"><span>{c.topLeft}</span><span>{c.topRight}</span></div>
    <div className="event-layout">
      <ol className="event-stream">{c.events.map(([role, title, text], index) => <li key={`${role}-${index}`} className={index === 4 ? 'exit-event' : ''}><span className="event-role">{role}</span><div><strong>{title}</strong><p>{text}</p></div></li>)}</ol>
      <div className="trajectory-note"><Database /><strong>.superqode/</strong><code>factory.yaml<br />workorders/store.sqlite3<br />workers/ heartbeats<br />evidence + checks<br />gauge records</code><p>{c.note}</p></div>
    </div>
    <figcaption>{c.caption}</figcaption>
  </figure>
}

export function SuperqodeDeploymentDiagram({ locale }: { locale: Locale }) {
  const c = copy[locale].deployment
  return <figure className="paper-diagram deployment-diagram">
    <div className="diagram-topline"><span>{c.topLeft}</span><span>{c.topRight}</span></div>
    <div className="deployment-lanes">{c.lanes.map((lane, index) => <div className={`deploy-lane ${['yellow', 'green', 'blue'][index]}`} key={lane.tag}><span className="lane-tag">{lane.tag}</span><h3>{lane.title}</h3><div className="lane-flow"><span>{lane.flow[0]}</span><ArrowRight size={12} aria-hidden="true" /><span>{lane.flow[1]}</span><ArrowRight size={12} aria-hidden="true" /><span>{lane.flow[2]}</span></div><p>{lane.body}</p></div>)}</div>
    <figcaption>{c.caption}</figcaption>
  </figure>
}
