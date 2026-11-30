---
name: superqode-deploy
description: 部署并验收 SuperQode（PyPI 2.35.0 · main@61b3013）。用于隔离安装与 CLI 核验、无模型 Harness 定义与 doctor 诊断、WorkOrder 任务 DAG 与有界 worker 交付、FactorySpec 七层工厂、隐藏评估器验证、SuperGauge 裁决与人工签名发布，以及落实证据、密钥、备份、成本和人工交付门禁。不用于无授权模型调用、自动 merge、关闭 Issue、删除分支或直接生产发布。
---

# SuperQode 2.35.0 部署与验收

## 0. 版本合同与证据边界

- 官方仓库：https://github.com/superagenticai/superqode
- 固定 PyPI 版本：`2.35.0`；研究基准提交：`61b3013d02295265ceede5c515d5c5540fd66644`（main，2026-11-28）。
- Python 要求：`>=3.12,<3.14`（PyPI 元数据）。
- 许可证：Apache-2.0，依据固定提交的 `LICENSE`。
- macOS App：0.6.0 Public Beta，Apple Silicon、macOS 14+、签名公证、内嵌 Python 引擎、手动更新。
- 事实核验日期：2026-11-29。
- 项目快速演进（2.x 包 + 0.6 App Beta）；CLI、规格字段与协议行为可能变化。
- 本轮为 B 级实测（沙箱 Python 3.12.12）：venv 内 `pip install superqode` 得到 2.35.0；`superqode --version` 与 `sq --version` 一致；`factory`／`work`／`harness` 三组 `--help` 可用；`sq harness init --template coding` 生成 HarnessSpec 与 `.agents/`；`sq harness doctor` 报告 Status ok、0 blocker、0 warning、17 项检查。
- 本轮真实失败：`pip --prefix` 路线只装出部分依赖并报权限提示；`uv tool install --python 3.13` 在本沙箱下载解释器超时。两者均不作为安装依据。
- 未实测：真实模型调用、WorkOrder 交付、Factory 试运行、隐藏评估器验证、SuperGauge、release-challenge／authorize／apply、A2A／UHP 服务、macOS App、Docker／e2b／modal 沙箱、评估与优化。

本手册中的官方命令不是本站成功记录。只报告实际执行的步骤、输出和未验证项；不得把 CLI 出现、doctor 通过或 worker `completed` 写成端到端交付通过。

## 1. 硬性前置检查

按路线核对，而不是先执行真实模型任务：

```bash
# 所有路线
uname -s && uname -m
python3 --version    # >=3.12,<3.14
superqode --version  # 安装固定版本后再执行
sq --version         # sq 是同一安装的短别名

# 可选沙箱后端按实际选择单独检查
docker version
```

准备专用目录，项目、产物和秘密流程分开：

```bash
sudo install -d -m 750 /srv/superqode/{projects,artifacts,secrets}
# secrets 只表示独立密钥流程边界；不要在这里写入真实 key 后提交或打进镜像
```

真实交付至少还需要：模型授权（本地 / BYOK / 订阅 / ACP）、已批准仓库任务、独立评审的验收期望，以及明确的 worker 并发、时长、成本、token、工具调用与任务风险上限。

## 2. 路线选择

| 路线 | 适用场景 | 主要风险 | 网络／端口 |
| --- | --- | --- | --- |
| A · 安装核验 | 隔离安装、版本与子命令核对 | 安装方式选错、CLI 成功被过度解释 | 只访问 PyPI 与官方安装脚本 |
| B · Harness 诊断 | init／validate／doctor 无模型检查 | 缺省模型策略被当作已验证 | 无需网络（本实测） |
| C · WorkOrder 交付 | 任务 DAG、有界 worker、检查与人工合并 | 预算误读、租约恢复、并行污染 | 由模型路由与仓库决定 |
| D · Factory 与发布 | FactorySpec、隐藏评估器、Gauge、签名 | 评估器泄露、签名治理失守 | 由部署模式决定；A2A／UHP 另需显式暴露 |

先 A，再 B；只有无模型检查和外层授权通过后才进入 C。D 的验证与签名门禁必须逐项独立验收，不能继承 A／B 结论。

## 3. 路线 A：隔离安装与 CLI 核验（本站实测）

```bash
python3 -m venv /tmp/sq-venv
/tmp/sq-venv/bin/pip install superqode
/tmp/sq-venv/bin/superqode --version
# 实测输出：superqode, version 2.35.0
/tmp/sq-venv/bin/sq --version
/tmp/sq-venv/bin/sq factory --help
/tmp/sq-venv/bin/sq work --help
/tmp/sq-venv/bin/sq harness --help
```

官方路线同样可用：

```bash
curl -fsSL https://superqode.dev/install.sh | sh
# 或
uv tool install --python 3.13 superqode
```

只有版本与预期一致后，才由维护者决定使用方式。`pip --prefix` 在本实测中不完整；不要把未核验安装直接投入共享环境。CLI 帮助可用只证明安装可运行，不能证明模型质量、仓库权限或生产安全。

## 4. 路线 B：Harness 定义与无模型诊断（本站实测）

```bash
cd /path/to/approved-project
sq harness init repo-coder --template coding --output harness.yaml
# 实测生成：harness.yaml + .agents/skills + .agents/roles
sq harness validate --spec harness.yaml
sq harness doctor --spec harness.yaml
# 实测：Status: ok · Ready: yes · 0 blocker(s), 0 warning(s), 17 check(s)
sq harness explain --spec harness.yaml
```

生成规格节选（实测生成物）：`version: 1`、`flavor: coding`、`runtime.backend: builtin`、`execution_policy` 含 `sandbox: local`、`approval_profile: balanced`、`allow_write: true`、`allow_shell: true`、`allow_network: false`。

- `model_registry` 报告“未配置模型策略”是预期；CLI／provider 默认在运行期选择模型。
- 提交 `harness.yaml` 前先审查 `execution_policy`：沙箱、写权限、shell、网络与审批档位。
- 工具以进程宿主权限执行；只在受信任 checkout 上运行带写权限的 harness。

## 5. 路线 C：WorkOrder 交付环（官方路线，本站未执行）

```bash
cd /path/to/approved-project
sq work create "Implement and review the authentication fix" \
  --repo . --task-id investigate --task-title "Investigate" \
  --role investigator --harness rlm-code \
  --acceptance-test "uv run pytest -q tests/test_auth.py" \
  --max-workers 2 --max-seconds 1800
sq work add-task work_... "Implement the smallest safe fix" \
  --task-id implement --role implementer --harness harness.yaml \
  --depends-on investigate
sq work queue work_...

sq work worker work_... --id builder-01 --concurrency 2 --once
sq work watch work_...

sq work check work_...
sq work prepare work_...
sq work diff work_...
sq work approve work_... --actor maintainer --reason "reviewed and green"
sq work merge work_... --actor maintainer --cleanup
```

- 就绪任务被原子领取；产补丁角色获得隔离 worktree，纯证据角色不能改文件；重叠修改会阻塞而不是互相覆盖。
- `approve` 绑定准备好的候选摘要；`merge` 复查目标漂移后才应用；SuperQode 不替用户 stage 或 commit。
- 预算（worker、时长、累计成本、token、工具调用、任务风险）在任务边界检查，未上报指标失败关闭；进行中的单次模型调用可能超限完成，provider 侧限额作补充。
- 前台 worker 设计为由 launchd／systemd／Kubernetes／CI／tmux 监督；`SIGTERM` 停止领取并让活动任务排空；同一 worker 身份有进程锁。

## 6. 路线 D：Factory 与签名发布（官方路线，本站未执行）

```bash
sq factory init --template fix-and-verify
sq factory describe "build, test and deploy"
sq factory check --application
sq factory trial "Fix the export freeze"
sq factory worker WORK_ID --live
sq factory verify WORK_ID --execute
sq factory evidence trace WORK_ID
sq factory decide WORK_ID
sq factory release-challenge WORK_ID --key owner
sq factory authorize WORK_ID --proof .superqode/release-proof.json
sq factory apply WORK_ID --candidate-id ARTIFACT_ID --candidate-digest SHA256_DIGEST
```

两种模式都要明确：

- FactorySpec 七层：factories-as-code、data_context、compute（每任务隔离 worktree）、inference、improvement、orchestration、access；governance 横跨全部（权限、预算、签名人、`release_gauge` 默认 L2）。
- 评估器文件在 Agent 启动前从任务 worktree 移除，沙箱开启时遮蔽；访问尝试被记录、编辑被丢弃；遗留自动包装必须先替换。
- SuperGauge ship／hold／reject 绑定修订与确切候选；模型评审只能 hold 或 reject；发布要求 Gauge 记录与人工签名同时成立。
- 就绪检查只标注 `configured`／`execution_tested`／`quality_evaluated`，不产生分数。
- 远程暴露：`serve a2a` 默认只提供 harness-shortlist 技能；远程运行 harness 需显式 `--expose-harness` 并命名规格；A2A key 带客户、层级与有效期。

本站未执行任何工厂试运行、验证、签名或远程服务。完成安装与诊断不等于交付路线验收通过。

## 7. 证据、自动化与门禁

HarnessSpec 执行模型为 SPEC → MODEL → RUNTIME → TOOLS → SESSION → OUTPUT；会话耐用，切换 harness 保留会话 ID。每个运行时的输出归一化为统一事件图谱（`sq harness events <run-id>`／`sq harness graph <run-id> --json`）。

外层自动化只提交已批准目标，并选择规格、路由策略、预算与验收合同。公开文本不得直接获得分派、签名或高权限 harness 能力。

每次运行保存：固定版本与提交、Python 版本、规格内容哈希、路由策略、WorkOrder ID 与时间线、租约与心跳、验证报告、Gauge 记录、签名证明、候选 ID 与 SHA-256 摘要、模型与工具用量、成本、未验证项和人工决定。

外层系统仍负责可信 CI、秘密扫描、干净副本复验、PR 审核和授权。只创建或更新 PR；不自动 merge、不关闭 Issue、不删除分支、不直接发布生产。

## 8. 八道验收闸门

1. **版本**：PyPI 2.35.0、`61b3013`、Python 版本、安装方式、规格哈希与路由策略一致且已保存。
2. **安装**：`version`、子命令清单来自实际执行；不使用实测失败的 `--prefix` 路线结论。
3. **诊断**：`init` 生成物、`validate`、`doctor` 逐项输出经过审查；`model_registry` 空缺不被写成模型已验证。
4. **权限**：`execution_policy`、审批档位、沙箱与工具边界符合批准范围；规格与日志中无明文秘密。
5. **隔离**：WorkOrder 任务 DAG、租约、worktree 与并行行为经小任务验证；worker 身份锁生效。
6. **验证**：评估器对 worker 隐藏、访问被记录；验证报告逐项 passed／failed／blocked／never ran 可追溯。
7. **发布**：Gauge ship 记录达到治理等级并绑定修订与候选；签名证明与候选摘要一致，二者缺一不得 apply。
8. **交付**：外层干净副本复验和秘密扫描通过后再审 PR；merge、Issue close、清理、回滚和生产部署由人决定。

## 9. 常见故障

- **`pip --prefix` 安装不完整**：本站实测只装出部分依赖并报权限提示。改用 venv／uv tool／install.sh，以 `--version` 一致为准。
- **`uv tool install --python 3.13` 超时**：本站沙箱下载托管解释器超时；包要求 `>=3.12,<3.14`。用系统 Python 3.12 建 venv；传输失败最多重试一次并保留现场。
- **`doctor` 报告无模型策略**：生成模板预期行为。真实运行前显式配置模型来源、路由与预算。
- **验收检查缺失**：官方要求独立评审的期望结果；保存修正定义并准备全新试运行，不用仓库自检冒充受保护验收。
- **worker 退出或租约过期**：重启监督服务让租约自动恢复，或 `sq work recover --stale-after 300`；不要以同一身份跑两个活跃服务。
- **预算未在单次调用中生效**：预算是任务边界机制；把任务切小并配置 provider 侧请求限额。
- **第三方原生运行时凭据未受控**：broker 当前只覆盖 `fetch`／`web_fetch`；其他客户端按未受控处理并限制暴露面。
- **远程暴露过大**：保持 `serve a2a` 默认最小技能面；确需暴露时逐规格授权并使用签名 key。

## 10. 升级、备份与成本控制

升级前固定 PyPI 版本、研究提交、Python 版本、规格哈希、路由策略与安装方式指纹。阅读 Release 说明，重点检查规格字段、协议版本（A2A／UHP）与沙箱行为变化。

备份 `.superqode/`（factory.yaml、WorkOrder store、workers 快照）、HarnessSpec、Gauge 记录与外层 artifacts；不备份明文密钥。定期在隔离副本验证恢复，不能只确认文件存在。

在副本依次重验安装、doctor、无模型只读检查、小型 WorkOrder、验证与签名流程。保留旧制品和证据直到新路线独立通过；生产发布、回滚由外层人工流程定义。

限制 worker 并发、任务时长、累计成本、token、工具调用与任务风险；连续失败保留现场并停止自动重试。删除 WorkOrder 前确认产物与证据已保存；`completed` 不是删除或交付依据。

## 11. 安全红线与官方来源

- 不把模型 key、签名私钥、A2A API key 或其他秘密写进 HarnessSpec、factory.yaml、Git、state、日志、快照、网站或容器镜像。
- 不在不可信 checkout 上运行带写权限的 harness；工具以宿主用户权限执行。
- 不让公开输入直接创建 WorkOrder 或触发工厂分派；不允许无界委派、模型调用、重启或成本。
- 不把 doctor 通过、就绪标签、Gauge verdict 或 worker `completed` 单独当作交付授权；发布必须 Gauge 记录与人工签名同时成立。
- 不自动 merge、不关闭 Issue、不删除分支、不直接部署生产；不为通过检查修改上游源码、关闭 TLS 或伪造模型／验证／签名证据。

官方来源：

- https://github.com/superagenticai/superqode
- https://pypi.org/project/superqode/
- https://github.com/superagenticai/superqode/blob/61b3013d02295265ceede5c515d5c5540fd66644/README.md
- https://github.com/superagenticai/superqode/blob/61b3013d02295265ceede5c515d5c5540fd66644/docs/advanced/software-factory.md
- https://docs.superqode.dev/advanced/software-factory/
- https://superqode.dev
- https://github.com/superagenticai/superqode/blob/61b3013d02295265ceede5c515d5c5540fd66644/LICENSE
