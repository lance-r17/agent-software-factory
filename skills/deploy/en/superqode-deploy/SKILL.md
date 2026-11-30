---
name: superqode-deploy
description: Deploy, verify, and operate SuperQode (sq) as a Harness Engineering and gated-delivery layer for an Agent Software Factory, in official order — verify install (B, tested), harness init/diagnose (B, tested), WorkOrder + Factory-gated delivery (official route, not executed end to end). Use for sq / SuperQode / sq harness / sq factory / sq work / WorkOrder / SuperGauge / QE Agent / improvement loop.
---

# SuperQode (sq) Deployment Guide

## 0. Version contract and evidence boundary

This skill targets the environment **verified on this site on 2026-11-29**:

- **Toolchain**: SuperQode (sq) `2.35.0` (PyPI), Python `>=3.12,<3.14` (requires-python on PyPI; this sandbox verified on 3.12); sq App on macOS 14+.
- **Baseline commit**: `superagenticai/superqode` `main@61b3013d02295265ceede5c515d5c5540fd66644` (2026-11-28T19:33:37Z, via GitHub HTML).
- **PyPI**: version 2.35.0, Apache-2.0, `https://pypi.org/pypi/superqode/json` (queried 2026-11-29).
- **License**: Apache License 2.0 (root LICENSE, lines 1–201 standard text).

**Evidence levels (site convention)**: A = executed end to end; B = install/import/CLI checks executed; C = documentation review only.

| Item | Level | Notes |
| --- | --- | --- |
| venv install 2.35.0, `superqode --version` / `sq --version` | **B** | Executed in this site's sandbox; both print `superqode, version 2.35.0`. |
| `sq factory --help` / `sq work --help` / `sq harness --help` | **B** | Executed; subcommand trees confirmed present. |
| `sq harness init` + `validate` + `explain` + `doctor` | **B** | Executed in a temp directory; doctor reported `Status: ok · 0 blocker(s), 0 warning(s), 17 check(s)`. |
| WorkOrder / Factory full delivery + signing | C | Official docs only — **requires models, providers, and credentials; not executed in this sandbox; no approval-gate bypass claims.** |
| `install.sh` one-liner / `uv tool install` | C | Official install route; requires an interactive shell and/or network-managed Python, **not run in this sandbox** (see §2). |
| Multi-agent runtime (`sq agent run`, etc.) | C | Not covered by this skill; out of factory scope. |

> **No credentials are stored in this skill.** Runtime integration credentials (Slack/Linear/GitHub, etc.) go to a local vault; model credentials go to environment variables or the host secret store — do not write them into YAML, Git, or evidence.

**Honest failures (worth repeating, for reproducibility):**

1. `pip install --prefix=/tmp/... superqode` installed only part of the dependency tree and `superqode/__init__.py` was missing (the sandbox has a `~/.local` user-site interference warning) → **use a venv or uv tool isolation instead of `--prefix`.**
2. `uv tool install --python 3.13 superqode` exceeded the sandbox network deadline while downloading managed Python (toolchain itself is fine) → **fall back to system Python 3.12 + venv.**

## 1. Hard prerequisites (all must pass)

1. Python `>=3.12,<3.14` — `python3 --version`.
2. Network access to `pypi.org`; `curl -sI https://pypi.org/simple/superqode/` returns 200.
3. For Factory/WorkOrder delivery: at least one model provider's API credentials are configured on the host (check with `sq model`); this skill does not distribute credentials.
4. Delivery actions (`apply` / `merge`) run **only after a human signature** — no flag skips the approval gates.
5. Artifacts and evidence are written to the **working directory or a dedicated volume** (`.superqode/`); treat that directory as the evidence root and do not commit it to Git.

## 2. Pick a route

| Route | Purpose | Evidence level | When to use |
| --- | --- | --- | --- |
| A. Install verification | Verify CLI availability | **B (tested)** | Every time, before anything else |
| B. Harness init + diagnostics | Verify HarnessSpec template + host capability checks | **B (tested)** | Producing Harness contracts for the factory |
| C. WorkOrder delivery | Bounded multi-worker delivery + gates | C (official route) | Production delivery |
| D. Factory + release | Connect existing Harness to FactorySpec, SuperGauge, apply | C (official route) | Release governance |

## 3. Route A: install and verify (tested)

```bash
# Official quick route (interactive; not run in this sandbox)
curl -fsSL https://superqode.ai/install.sh | bash

# Official isolation route (managed-Python download may be slow on weak networks)
uv tool install superqode

# Tested route: system Python 3.12 + venv
python3 -m venv /tmp/sq-venv
/tmp/sq-venv/bin/pip install superqode

# Verify (expected: superqode, version 2.35.0)
sq --version
superqode --version
sq factory --help
sq work --help
sq harness --help
```

Acceptance: both binaries print the same version; `factory` exposes 15 subcommands (`init`, `describe`, `check`, `trial`, `worker`, `verify`, `evidence`, `improve`, `status`, `decide`, `release-challenge`, `authorize`, `apply`, `replay`, `bundle`); `work` exposes `create`, `add-task`, `queue`, `worker`, `watch`, `check`, `prepare`, `diff`, `approve`, `merge`, `verify`; `harness` exposes `init`, `validate`, `check`, `doctor`, `auth`, `generate`, `verify`, `eval`, `compare`, `improve`, `describe`, `explain`.

## 4. Route B: HarnessSpec init + diagnostics (tested)

HarnessSpec is SuperQode's versionable execution contract. Init from a template first, then diagnose:

```bash
mkdir -p /tmp/sq-harness && cd /tmp/sq-harness
sq harness init repo-coder --template coding --output harness.yaml
sq harness validate harness.yaml
sq harness explain harness.yaml
sq harness doctor harness.yaml
```

Observed output:

```text
✓ Harness configuration is valid
Status: ok · 0 blocker(s), 0 warning(s), 17 check(s)
```

The generated coding template carries these key policies (excerpt):

```yaml
version: 1
name: repo-coder
flavor: coding
runtime:
  backend: builtin
execution_policy:
  sandbox: local
  approval_profile: balanced
  allow_write: true
  allow_shell: true
  allow_network: false
```

Field meanings:

- `runtime.backend: builtin` runs without extra runtime infrastructure; switching to sandboxed/isolated backends happens on the same file.
- `execution_policy` is the action boundary: `sandbox`, approval intensity, and whether write/shell/network are allowed. **For production, run with `allow_network: false` by default and re-enable per WorkOrder.**
- A green doctor means the host is missing no critical capabilities (it was green in this sandbox); blockers/warnings must be explained before use.

Governance requirements:

1. Every `harness.yaml` enters the repo and goes through review; change history is auditable.
2. `sq harness eval` runs benchmark tasks (default `datasets/harness_tasks/core.jsonl`, generate one with `sq harness generate`) to compare configs; **the model can veto (reject) a change, but cannot approve one** — approval is human.
3. `sq harness improve` proposes improved drafts in the same format; adoption requires human review.

## 5. Route C: WorkOrder delivery (official route — not executed)

> Source: `sq work --help` command tree and official docs. Full flow requires model credentials; **not executed in this sandbox.**

```bash
# 1. Create a work order and split tasks
sq work create repo-coder "Add OAuth login"
sq work add-task repo-coder --title "Design schema" --type plan
sq work queue repo-coder

# 2. Start a bounded worker and watch
sq work worker repo-coder
sq work watch repo-coder

# 3. Gates and verification
sq work check repo-coder
sq work verify repo-coder -- <command> [args...]   # run custom verification
sq work prepare repo-coder                          # produce reviewable diff
sq work diff repo-coder

# 4. Human approval and merge (cannot be skipped)
sq work approve repo-coder
sq work merge repo-coder
```

Boundary rules:

- The worker's scope comes from the HarnessSpec/work order definition; out-of-scope actions must be rejected at `check`/`prepare`.
- Custom verification (`-- <command>`) must include at least: build, tests, and lint/static checks.
- `approve` is a human action. CI may prepare materials, but **must not call `approve`/`merge` automatically**.

## 6. Route D: Factory + release governance (official route — not executed)

The Software Factory workflow connects an existing QE/Harness to a FactorySpec. Official route (from `sq factory --help` and the pinned `docs/advanced/software-factory.md`):

```bash
# 1. Initialize the factory contract and read current state
sq factory init
sq factory describe
sq factory check

# 2. Dry run + launch workers
sq factory trial -- dry run preview of agents/workers
sq factory worker -- Launch a worker for a work order

# 3. Verification and evidence
sq factory verify
sq factory evidence trace

# 4. Decide / release challenge / authorize / apply (human-signature sequence)
sq factory decide
sq factory release-challenge
sq factory authorize --role owner --expiry 8h --sign-with <path-or-agent>
sq factory apply

# 5. Harness benchmarks + improvement proposals
sq harness eval harness.yaml --task-dir datasets/harness_tasks
sq harness improve harness.yaml
```

`factory.yaml` core fields (from the official template docs): `mode`, `work_mode`, `spec_paths` (linking HarnessSpecs), `allowed_models`, `runtime_profile`, `execution_policy`, `approval`, `objective`, `routing`. **The authorizer signs locally (file or agent), never in the cloud; `--sign-with` points to a local key/agent.**

## 7. Evidence automation gate (site convention)

1. **Admission gate**: `sq --version` output, `harness doctor` summary, and `harness.yaml` / `factory.yaml` hashes recorded into run evidence (level B).
2. **Configuration gate**: HarnessSpec/FactorySpec diffs + review record; store `sq harness explain` output as the explanation artifact.
3. **Execution gate**: WorkOrder create/queue/worker/watch logs; on failure, stop and keep the work order pending — no retries around the gates.
4. **Validation gate**: `work check` / `work verify` / `factory verify` / `evidence trace` artifacts retained, including failures.
5. **Delivery gate**: `work approve`/`factory authorize` signature artifacts + `apply`/`merge` results; **unsigned deliveries are invalid.**

## 8. Eight acceptance gates (all required)

1. Version output is the pinned version (2.35.0) or a reviewed upgrade.
2. `sq harness doctor harness.yaml` → `0 blocker(s)`.
3. `harness.yaml` / `factory.yaml` are reviewed and under version control.
4. Execution policy matches production requirements (`sandbox`, approval intensity, network/write permissions).
5. The WorkOrder task list is complete, and worker scope is bounded.
6. Verification artifacts (build/test/lint/custom commands) are complete and kept.
7. Approval/signatures are human and traceable; no skip flags.
8. Evidence (`.superqode/`, event logs, signature files) is archived per retention policy and not committed to Git.

## 9. Troubleshooting

| Symptom | Cause | Fix |
| --- | --- | --- |
| `pip --prefix` install → `No module named superqode` | user-site interference / partial install (tested) | Use venv or `uv tool install`; stay away from `--prefix`. |
| `uv tool install --python 3.13` stalls | Managed Python download too slow (tested) | Use system Python 3.12 + venv, or pre-install the managed toolchain. |
| `install.sh` not responding | Corporate network requires proxy / interactive shell | Set proxy or use the PyPI route; never pipe an unaudited script blindly in production — review first. |
| `sq` command not found after install | bin directory not on PATH | Add the venv/uv tool bin directory to PATH; verify with `which sq`. |
| `sq harness init --output x.yaml` → unexpected argument | `--output` is only for `init`, not `new` | Use `sq harness init ... --output harness.yaml`. |
| doctor reports blockers | Host lacks capabilities (e.g. sandbox/runtime) | Install or disable per doctor's itemized output, then re-diagnose. |
| WorkOrder stuck in pending | Queue or worker not started | `sq work queue` + `sq work worker`; check with `sq work watch`. |
| apply/merge rejected | Missing authorization/signature | `factory authorize --role owner --sign-with ...` before `apply`; human signature required. |

## 10. Upgrade, backup, cost

- **Upgrade**: `uv tool upgrade superqode` or `pip install -U superqode`; after upgrading, re-run `--version` + `harness doctor` acceptance. Pin the version in CI to avoid silent drift (the project iterates fast — 2.x within 2026-11).
- **Backup**: back up `harness.yaml`/`factory.yaml` and the `.superqode/` evidence directory; runtime state is rebuildable from Git.
- **Cost**: the tool itself is Apache-2.0 and free; costs are model API calls and evaluation compute. Estimate per-WorkOrder spend from `factory trial` output before scaling workers.

## 11. Security red lines and official sources

Red lines:

1. No credentials in YAML / Git / evidence; model keys and integration tokens live in env vars or a local vault.
2. No auto-approve; `approve`/`authorize`/`apply` are human-only.
3. Evaluator keys are managed separately; rotation must not invalidate historical signatures (key ID + rotation record).
4. `allow_network: false` by default; any exception requires explicit policy and review.
5. Fast release cycle: re-run version + doctor acceptance on every upgrade; do not chase blindly.

Official sources (as of 2026-11-29):

- Repository: https://github.com/superagenticai/superqode
- PyPI: https://pypi.org/project/superqode/
- README (pinned): https://github.com/superagenticai/superqode/blob/61b3013d02295265ceede5c515d5c5540fd66644/README.md
- Software Factory docs (pinned): https://github.com/superagenticai/superqode/blob/61b3013d02295265ceede5c515d5c5540fd66644/docs/advanced/software-factory.md
- Docs site: https://docs.superqode.dev/advanced/software-factory/
- Homepage: https://superqode.dev
- LICENSE (pinned): https://github.com/superagenticai/superqode/blob/61b3013d02295265ceede5c515d5c5540fd66644/LICENSE
