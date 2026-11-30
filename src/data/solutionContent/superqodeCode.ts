const zh = {
  INSTALL_CODE: `# 官方安装路线；A 路线为本站 B 级实测，不需要模型或 GitHub 凭据
# 方式一：官方安装脚本（拉取 PyPI 最新版到隔离环境，不用 sudo）
curl -fsSL https://superqode.dev/install.sh | sh

# 方式二：uv（官方推荐；--python 3.13 在本沙箱下载超时，非必须）
uv tool install --python 3.13 superqode

# 方式三：本站实测路线——系统 Python 3.12 venv（包要求 >=3.12,<3.14）
python3 -m venv /tmp/sq-venv
/tmp/sq-venv/bin/pip install superqode
/tmp/sq-venv/bin/superqode --version   # 实测输出：superqode, version 2.35.0
/tmp/sq-venv/bin/sq --version          # sq 是同一安装的短别名

# 实测提醒：pip --prefix 路线只装出部分依赖并报权限提示，不作为安装依据
# 版本与子命令一致只证明安装可运行，不证明模型、WorkOrder 或工厂已通过`,
  CONFIG_CODE: `# 无模型 Harness 定义与诊断；B 路线为本站实测
cd /path/to/approved-project

# 生成 coding 模板规格（本站实测：同时创建 .agents/skills 与 .agents/roles）
sq harness init repo-coder --template coding --output harness.yaml

# 无模型诊断（本站实测：Status ok · 0 blocker · 0 warning · 17 项检查）
sq harness validate --spec harness.yaml
sq harness doctor --spec harness.yaml
sq harness explain --spec harness.yaml

# 生成的 HarnessSpec 节选（本站实测生成物）：
# version: 1
# flavor: coding
# runtime: { backend: builtin }
# execution_policy: { sandbox: local, approval_profile: balanced,
#                     allow_write: true, allow_shell: true, allow_network: false }

# model_registry 空缺是预期；真实运行前显式配置模型来源、路由与预算
# 模型 key 留在官方凭据流程，不写进 harness.yaml、Git 或网站`,
  DATA_CODE: `HarnessSpec 执行模型（官方 README） {
  1. SPEC     选择 coding / no-tool / local-model / 自定义行为
  2. MODEL    解析本地或托管模型策略
  3. RUNTIME  builtin / SDK / ACP / 其他后端
  4. TOOLS    文件、搜索、编辑、shell、MCP 或无工具
  5. SESSION  流式事件、持久历史与上下文压缩
  6. OUTPUT   文本、类型化数据、工作流结果与验证
}

# FactorySpec 七层（.superqode/factory.yaml）：
# factories-as-code · data_context · compute（每任务隔离 worktree）
# inference · improvement · orchestration · access
# governance 横跨全部七层：权限、预算、发布签名与 Gauge 要求

# 证据分层：事件图谱（统一各运行时）/ WorkOrder 时间线 /
# 验证报告 / SuperGauge 记录 / 签名证明
# worker completed、doctor ok、就绪检查标签都不是交付授权`,
  LOCAL_ROUTE_CODE: `# 官方 WorkOrder 交付环；本站未执行，需要模型授权与已批准任务
cd /path/to/approved-project

# 以草稿创建 WorkOrder，再补依赖任务图
sq work create "Implement and review the authentication fix" \\
  --repo . --task-id investigate --task-title "Investigate" \\
  --role investigator --harness rlm-code \\
  --acceptance-test "uv run pytest -q tests/test_auth.py" \\
  --max-workers 2 --max-seconds 1800
sq work add-task work_... "Implement the smallest safe fix" \\
  --task-id implement --role implementer --harness harness.yaml \\
  --depends-on investigate
sq work queue work_...

# 终端一：有界 worker；终端二：观察
sq work worker work_... --id builder-01 --concurrency 2 --once
sq work watch work_...

# 门禁与交付：approve 绑定候选摘要，merge 前复查目标漂移
sq work check work_...
sq work prepare work_...
sq work diff work_...
sq work approve work_... --actor maintainer --reason "reviewed and green"
sq work merge work_... --actor maintainer --cleanup

# SuperQode 不替用户 stage 或 commit；merge 与清理由维护者决定`,
  DEPLOY_ROUTE_CODE: `# 官方 Factory 与签名发布路线；本站未执行任何一步
# 定义与试运行
sq factory init --template fix-and-verify
sq factory describe "build, test and deploy"
sq factory check --application
sq factory trial "Fix the export freeze"
sq factory worker WORK_ID --live

# 隐藏评估器验证与 SuperGauge 裁决
sq factory verify WORK_ID --execute
sq factory evidence trace WORK_ID
sq factory decide WORK_ID

# 发布：Gauge ship 记录 + 人工签名缺一不可
sq factory release-challenge WORK_ID --key owner
sq factory authorize WORK_ID --proof .superqode/release-proof.json
sq factory apply WORK_ID --candidate-id ARTIFACT_ID --candidate-digest SHA256_DIGEST

# 改进回路（held-out 门禁；采用是显式动作）
sq harness eval --spec harness.yaml --tasks evals/tasks.yaml --split held-out --live
sq harness improve --spec harness.yaml --tasks evals/tasks.yaml --budget 4

# macOS App（0.6.0 Public Beta）：Factory Studio 五步引导同一引擎
# 评估器文件从 worker 副本移除；模型评审只能 hold / reject`,
  AUTOMATION_CODE: `# 外层自动化合同形状，不是 SuperQode CLI；本站未执行真实模型交付
approved_dispatch:
  spec: harness.yaml                 # 仓库评审过的 HarnessSpec
  factory: .superqode/factory.yaml   # 七层定义 + governance 签名人
  workorder: drafted-then-queued
  route: no-subscription             # private / local / cheap / best / review
  budgets: bounded workers + seconds + cost + tokens + tool calls
  acceptance: independently reviewed expected outcomes
  delivery: gauge ship record + human signature + human merge

# 调度器只提交已批准目标；公开文本不得直接获得分派或签名能力
# 预算在任务边界失败关闭；未上报指标视为失败
# 保存：版本与提交、规格哈希、WorkOrder 时间线、验证报告、
# Gauge 记录、签名证明、候选摘要、成本与人工决定
# 模型 key、签名私钥与 A2A key 不进规格、Git、日志或快照`,
}

type CodeShape<T> = { [K in keyof T]: unknown }

const en = {
  INSTALL_CODE: `# Official installation routes; route A is level-B evidence from this site, no model or GitHub credentials needed
# Option 1: official installer (pulls the latest PyPI release into an isolated env, no sudo)
curl -fsSL https://superqode.dev/install.sh | sh

# Option 2: uv (officially recommended; --python 3.13 timed out downloading here and is optional)
uv tool install --python 3.13 superqode

# Option 3: tested here — system Python 3.12 venv (package requires >=3.12,<3.14)
python3 -m venv /tmp/sq-venv
/tmp/sq-venv/bin/pip install superqode
/tmp/sq-venv/bin/superqode --version   # observed: superqode, version 2.35.0
/tmp/sq-venv/bin/sq --version          # sq is the short alias of the same install

# Observed here: pip --prefix installed only partial dependencies with a permission notice; not install evidence
# Matching versions and subcommands prove only that the install runs, never models, WorkOrders, or factories`,
  CONFIG_CODE: `# Model-free harness definition and diagnostics; route B was executed here
cd /path/to/approved-project

# Generate the coding-template spec (observed here: also creates .agents/skills and .agents/roles)
sq harness init repo-coder --template coding --output harness.yaml

# Model-free diagnostics (observed here: Status ok · 0 blockers · 0 warnings · 17 checks)
sq harness validate --spec harness.yaml
sq harness doctor --spec harness.yaml
sq harness explain --spec harness.yaml

# Generated HarnessSpec excerpt (observed artifact here):
# version: 1
# flavor: coding
# runtime: { backend: builtin }
# execution_policy: { sandbox: local, approval_profile: balanced,
#                     allow_write: true, allow_shell: true, allow_network: false }

# An empty model_registry is expected; configure model sources, routes, and budgets before real runs
# Keep model keys in official credential flows, never in harness.yaml, Git, or the website`,
  DATA_CODE: `HarnessSpec execution model (official README) {
  1. SPEC     Choose coding / no-tool / local-model / custom behavior
  2. MODEL    Resolve local or hosted model policy
  3. RUNTIME  builtin / SDK / ACP / other backends
  4. TOOLS    File, search, edit, shell, MCP, or no tools
  5. SESSION  Streamed events, durable history, context compaction
  6. OUTPUT   Text, typed data, workflow results, validation
}

# FactorySpec seven layers (.superqode/factory.yaml):
# factories-as-code · data_context · compute (isolated worktree per task)
# inference · improvement · orchestration · access
# governance spans all layers: permissions, budgets, release signers, Gauge level

# Evidence layers: unified event graph / WorkOrder timeline /
# verification reports / SuperGauge records / signature proof
# worker completed, doctor ok, and readiness labels never grant delivery`,
  LOCAL_ROUTE_CODE: `# Official WorkOrder delivery loop; not executed here — needs model authorization and an approved task
cd /path/to/approved-project

# Create a draft WorkOrder, then add the dependency graph
sq work create "Implement and review the authentication fix" \\
  --repo . --task-id investigate --task-title "Investigate" \\
  --role investigator --harness rlm-code \\
  --acceptance-test "uv run pytest -q tests/test_auth.py" \\
  --max-workers 2 --max-seconds 1800
sq work add-task work_... "Implement the smallest safe fix" \\
  --task-id implement --role implementer --harness harness.yaml \\
  --depends-on investigate
sq work queue work_...

# Terminal one: a bounded worker; terminal two: the operator view
sq work worker work_... --id builder-01 --concurrency 2 --once
sq work watch work_...

# Gates and delivery: approve binds the candidate digest; merge rechecks target drift
sq work check work_...
sq work prepare work_...
sq work diff work_...
sq work approve work_... --actor maintainer --reason "reviewed and green"
sq work merge work_... --actor maintainer --cleanup

# SuperQode never stages or commits the user checkout; maintainers own merge and cleanup`,
  DEPLOY_ROUTE_CODE: `# Official Factory and signed-release route; no step executed here
# Define and trial
sq factory init --template fix-and-verify
sq factory describe "build, test and deploy"
sq factory check --application
sq factory trial "Fix the export freeze"
sq factory worker WORK_ID --live

# Hidden-evaluator verification and the SuperGauge verdict
sq factory verify WORK_ID --execute
sq factory evidence trace WORK_ID
sq factory decide WORK_ID

# Release: the Gauge ship record and a human signature are both required
sq factory release-challenge WORK_ID --key owner
sq factory authorize WORK_ID --proof .superqode/release-proof.json
sq factory apply WORK_ID --candidate-id ARTIFACT_ID --candidate-digest SHA256_DIGEST

# Improvement loop (held-out gates; adoption is explicit)
sq harness eval --spec harness.yaml --tasks evals/tasks.yaml --split held-out --live
sq harness improve --spec harness.yaml --tasks evals/tasks.yaml --budget 4

# macOS app (0.6.0 Public Beta): Factory Studio drives the same engine in five steps
# Evaluator files are removed from worker copies; model judges can only hold / reject`,
  AUTOMATION_CODE: `# Outer automation contract shape, not a SuperQode CLI; no real model delivery ran here
approved_dispatch:
  spec: harness.yaml                 # HarnessSpec reviewed with the repository
  factory: .superqode/factory.yaml   # Seven layers + governance signers
  workorder: drafted-then-queued
  route: no-subscription             # private / local / cheap / best / review
  budgets: bounded workers + seconds + cost + tokens + tool calls
  acceptance: independently reviewed expected outcomes
  delivery: gauge ship record + human signature + human merge

# The scheduler submits approved goals only; public text never gains dispatch or signing power
# Budgets fail closed at task boundaries; unreported metrics count as failure
# Retain: versions and commits, spec hashes, WorkOrder timelines, verification reports,
# Gauge records, signature proofs, candidate digests, cost, and human decisions
# Keep model keys, signing keys, and A2A keys out of specs, Git, logs, and snapshots`,
} satisfies CodeShape<typeof zh>

export const superqodeCode = { zh, en }
