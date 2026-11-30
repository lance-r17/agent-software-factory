import openHandsDeployMarkdownEn from '../../skills/deploy/en/openhands-agent-canvas-deploy/SKILL.md?raw'
import miniSweAgentDeployMarkdownEn from '../../skills/deploy/en/mini-swe-agent-deploy/SKILL.md?raw'
import sweAgentDeployMarkdownEn from '../../skills/deploy/en/swe-agent-legacy-deploy/SKILL.md?raw'
import agentlessDeployMarkdownEn from '../../skills/deploy/en/agentless-deploy/SKILL.md?raw'
import metagptDeployMarkdownEn from '../../skills/deploy/en/metagpt-deploy/SKILL.md?raw'
import sweAfDeployMarkdownEn from '../../skills/deploy/en/swe-af-deploy/SKILL.md?raw'
import omnigentDeployMarkdownEn from '../../skills/deploy/en/omnigent-deploy/SKILL.md?raw'
import loomDeployMarkdownEn from '../../skills/deploy/en/loom-deploy/SKILL.md?raw'
import aseDeployMarkdownEn from '../../skills/deploy/en/ase-deploy/SKILL.md?raw'
import scionDeployMarkdownEn from '../../skills/deploy/en/scion-deploy/SKILL.md?raw'
import superqodeDeployMarkdownEn from '../../skills/deploy/en/superqode-deploy/SKILL.md?raw'
import type { DeploySkill } from './deploySkills'

export const openHandsDeploySkillEn: DeploySkill = {
  slug: 'openhands-agent-canvas',
  title: 'OpenHands Agent Canvas deployment manual',
  description: 'A complete SKILL.md instruction set for coding Agents, including four trust-boundary deployment routes, exact commands, secret and state management, official software-factory integration, eight acceptance gates, troubleshooting, upgrades, backups, and security red lines.',
  version: 'OpenHands Agent Canvas v1.43.0', verifyDate: '2026-11-21', fileName: 'openhands-agent-canvas-en.md', accent: 'pink',
  routes: [{ id: 'A', label: 'Local npm full stack' }, { id: 'B', label: 'Single Docker container' }, { id: 'C', label: 'Container per conversation' }, { id: 'D', label: 'Persistent VM service' }],
  outline: ['00 Hard prerequisites (Node >= 24 / uv / Docker)', '01 Four-route selection table', '02 Route A: local npm full stack', '03 Route B: single Docker container', '04 Route C: container per conversation', '05 Route D: persistent VM service', '06 Secrets and state management', '07 Optional official software-factory integration', '08 Eight acceptance gates', '09 Troubleshooting (8 items)', '10 Upgrades and backups', '11 Security red lines and sources'],
  content: openHandsDeployMarkdownEn,
}

export const miniSweAgentDeploySkillEn: DeploySkill = {
  slug: 'mini-swe-agent',
  title: 'mini-SWE-agent deployment manual',
  description: 'A complete SKILL.md instruction set for coding Agents, including environment preparation, local confirmation, hardened Docker, trajectory acceptance, and troubleshooting.',
  version: 'mini-SWE-agent v2.4.6', verifyDate: '2026-11-21', fileName: 'mini-swe-agent-en.md', accent: 'green',
  routes: [{ id: 'A', label: 'Local confirmation' }, { id: 'B', label: 'Hardened Docker' }],
  outline: ['01 Scope & version contract', '02 Choose a route', '03 Dependencies & directories', '04 Model & secret environment', '05 Exact commands', '06 Automation integration', '07 Acceptance checklist', '08 Troubleshooting', '09 Risks & lifecycle'],
  content: miniSweAgentDeployMarkdownEn,
}

export const sweAgentDeploySkillEn: DeploySkill = {
  slug: 'swe-agent',
  title: 'SWE-agent (legacy) deployment manual',
  description: 'A complete SKILL.md instruction set for coding Agents, including source installation, hardened Docker, Modal, batch benchmarks, trajectory inspection, and migration boundaries.',
  version: 'SWE-agent v1.1.0 (legacy)', verifyDate: '2026-11-21', fileName: 'swe-agent-legacy-en.md', accent: 'yellow',
  routes: [{ id: 'A', label: 'Hardened Docker' }, { id: 'B', label: 'Modal cloud' }, { id: 'C', label: 'Batch benchmarks' }, { id: 'D', label: 'Trajectory review' }],
  outline: ['01 Scope & version contract', '02 Choose a route', '03 Dependencies & directories', '04 Model & secret environment', '05 Exact commands', '06 Automation integration', '07 Acceptance checklist', '08 Troubleshooting', '09 Risks & lifecycle'],
  content: sweAgentDeployMarkdownEn,
}


export const agentlessDeploySkillEn: DeploySkill = {
  slug: 'agentless',
  title: 'Agentless deployment manual',
  description: 'A complete SKILL.md instruction set for coding Agents, including dependency-drift repair, five reproduction routes, secret boundaries, eight acceptance gates, and troubleshooting.',
  version: 'Agentless v1.5.0', verifyDate: '2026-11-22', fileName: 'agentless-en.md', accent: 'blue',
  routes: [{ id: 'A', label: 'Compatible environment' }, { id: 'B', label: 'Hierarchical localization' }, { id: 'C', label: 'Multi-sample repair' }, { id: 'D', label: 'Validation and selection' }, { id: 'E', label: 'Cost audit' }],
  outline: ['01 Hard prerequisites', '02 Dependency drift and verified pins', '03 Choose a route', '04 Source installation and CLI checks', '05 Model, dataset, and directory boundaries', '06 Official SWE-bench phase commands', '07 Outer automation gates', '08 Eight acceptance gates', '09 Troubleshooting', '10 Upgrades, backup, and cost control', '11 Security red lines and sources'],
  content: agentlessDeployMarkdownEn,
}


export const metagptDeploySkillEn: DeploySkill = {
  slug: 'metagpt',
  title: 'MetaGPT deployment manual',
  description: 'An independent SKILL.md instruction set pinning v0.8.1 and its commit, documenting tested LanceDB / Click compatibility, with offline verification, documentation-first, isolated full-generation, and serialized-recovery routes plus secret boundaries, acceptance, and troubleshooting.',
  version: 'MetaGPT v0.8.1', verifyDate: '2026-11-23', fileName: 'metagpt-deploy-en.md', accent: 'pink',
  routes: [{ id: 'A', label: 'Offline verification' }, { id: 'B', label: 'Documentation first' }, { id: 'C', label: 'Isolated full generation' }, { id: 'D', label: 'Serialized recovery' }],
  outline: ['00 Version contract and evidence boundaries', '01 Hard prerequisites', '02 Four-route selection table', '03 Route A: fixed source and compatibility installation', '04 Offline configuration, imports, and CLI checks', '05 Real model configuration', '06 Route B: documentation first', '07 Route C: isolated full generation and QA', '08 Route D: serialized recovery', '09 Outer automation gates', '10 Eight acceptance gates', '11 Troubleshooting', '12 Upgrades, backups, security red lines, and sources'],
  content: metagptDeployMarkdownEn,
}


export const sweAfDeploySkillEn: DeploySkill = {
  slug: 'swe-af',
  title: 'SWE-AF deployment manual',
  description: 'An independent SKILL.md instruction set pinning main@0de5364, recording 2,641 tested Python checks and the untested Go boundary, with offline verification, Python Compose, Go node, and single-Issue delegation routes plus secret, callback, budget, recovery, and human-merge gates.',
  version: 'SWE-AF main@0de5364', verifyDate: '2026-11-24', fileName: 'swe-af-deploy-en.md', accent: 'green',
  routes: [{ id: 'A', label: 'Offline Python verification' }, { id: 'B', label: 'Python Compose' }, { id: 'C', label: 'Go node' }, { id: 'D', label: 'Single-Issue delegation' }],
  outline: ['00 Version contract and evidence boundary', '01 Hard prerequisites', '02 Four-route selection table', '03 Route A: offline Python verification', '04 Route B: Python Compose full stack', '05 Route C: Go node', '06 Route D: single-Issue delegation', '07 Recovery, state, and automation gates', '08 Eight acceptance gates', '09 Troubleshooting', '10 Upgrades, backups, and security red lines', '11 Official sources'],
  content: sweAfDeployMarkdownEn,
}


export const omnigentDeploySkillEn: DeploySkill = {
  slug: 'omnigent',
  title: 'Omnigent deployment manual',
  description: 'An independent SKILL.md instruction set pinning v0.23.0 and its commit, with level-B wheel, CLI, and Polly spec checks, four offline / local / Docker / Polly routes, and explicit Agent contracts, secrets, sandboxes, review, and human-merge gates.',
  version: 'Omnigent v0.23.0', verifyDate: '2026-11-25', fileName: 'omnigent-deploy-en.md', accent: 'blue',
  routes: [{ id: 'A', label: 'Offline package and spec checks' }, { id: 'B', label: 'Local control layer' }, { id: 'C', label: 'Docker + Postgres' }, { id: 'D', label: 'Polly parallel engineering' }],
  outline: ['00 Version contract and evidence boundaries', '01 Hard prerequisites', '02 Four-route selection table', '03 Route A: pinned offline verification', '04 Route B: local control layer', '05 Route C: Docker service', '06 Route D: Polly parallel engineering', '07 Agent contracts and automation gates', '08 Eight acceptance gates', '09 Troubleshooting', '10 Upgrades, backups, and security red lines', '11 Official sources'],
  content: omnigentDeployMarkdownEn,
}


export const loomDeploySkillEn: DeploySkill = {
  slug: 'loom',
  title: 'Loom deployment manual',
  description: 'An independent SKILL.md instruction set pinning 0.3.0 and fc4c0ba, with syntax and seven Python checks plus explicit Release / Rust boundaries, four offline / plugin / delivery / local-preview routes, and MCP contracts, state, secrets, and human-delivery gates.',
  version: 'Loom v0.3.0 · main@fc4c0ba', verifyDate: '2026-11-26', fileName: 'loom-deploy-en.md', accent: 'yellow',
  routes: [{ id: 'A', label: 'Offline source checks' }, { id: 'B', label: 'Official Agent plugin' }, { id: 'C', label: 'Delivery and recovery' }, { id: 'D', label: 'Local Compose preview' }],
  outline: ['00 Version contract and evidence boundaries', '01 Hard prerequisites', '02 Four-route selection table', '03 Route A: pinned offline source verification', '04 Route B: official plugin and read-only smoke', '05 Route C: real delivery, review, and recovery', '06 Route D: local Docker Compose preview', '07 MCP contracts and automation gates', '08 Eight acceptance gates', '09 Troubleshooting', '10 Upgrades, backups, and security red lines', '11 Official sources'],
  content: loomDeployMarkdownEn,
}


export const aseDeploySkillEn: DeploySkill = {
  slug: 'ase',
  title: 'ASE deployment manual',
  description: 'An independent SKILL.md instruction set pinning 2.1.6 and 8c1c959, with level-B npm, Node 22.22 CLI, MCP-list, and enterprise Fleet-configuration checks, four Release / plugin / named-task / Fleet routes, and Task Store, secret, separate-working-copy, and human-delivery gates.',
  version: 'ASE 2.1.6 · tag@8c1c959', verifyDate: '2026-11-27', fileName: 'ase-deploy-en.md', accent: 'green',
  routes: [{ id: 'A', label: 'Release and CLI checks' }, { id: 'B', label: 'Official Agent plugin' }, { id: 'C', label: 'Named tasks and drafts' }, { id: 'D', label: 'Agent Fleet' }],
  outline: ['00 Version contract and evidence boundaries', '01 Hard prerequisites', '02 Four-route selection table', '03 Route A: pinned Release checks in isolation', '04 Route B: official plugin and read-only status', '05 Route C: named tasks, drafts, and implementation', '06 Route D: Agent Fleet', '07 Task Store and automation gates', '08 Eight acceptance gates', '09 Troubleshooting', '10 Upgrades, backups, and security red lines', '11 Official sources'],
  content: aseDeployMarkdownEn,
}


export const scionDeploySkillEn: DeploySkill = {
  slug: 'scion',
  title: 'Scion deployment manual',
  description: 'An independent SKILL.md instruction set pinning v0.3.0 and 7035829 with explicit level-C evidence boundaries, four Release / Workstation / role-and-workspace / Hosted-Hub routes, and state, secret, Runtime, backup, cost, and human-delivery gates.',
  version: 'Scion v0.3.0 · tag@7035829', verifyDate: '2026-11-28', fileName: 'scion-deploy-en.md', accent: 'blue',
  routes: [{ id: 'A', label: 'Pinned Release checks' }, { id: 'B', label: 'Local Workstation' }, { id: 'C', label: 'Roles and isolated workspaces' }, { id: 'D', label: 'Hosted Hub / HA' }],
  outline: ['00 Version contract and level-C evidence boundaries', '01 Hard prerequisites (Go / Git / Runtime)', '02 Four-route selection table', '03 Route A: pinned Release and SHA256SUMS', '04 Route B: local Workstation', '05 Route C: role templates, harness configs, and workspaces', '06 Route D: Hosted Hub / HA', '07 State, automation, and evidence gates', '08 Eight acceptance gates', '09 Troubleshooting', '10 Upgrades, backups, and cost control', '11 Security red lines and official sources'],
  content: scionDeployMarkdownEn,
}


export const superqodeDeploySkillEn: DeploySkill = {
  slug: 'superqode',
  title: 'SuperQode deployment manual',
  description: 'An independent SKILL.md instruction set pinning PyPI 2.35.0 and main@61b3013, with level-B venv install, CLI, and harness init/doctor 17-check evidence, four install / Harness-diagnostics / WorkOrder-delivery / Factory-release routes, and credential-routing, evidence, human-signature, and troubleshooting gates.',
  version: 'SuperQode 2.35.0 · main@61b3013', verifyDate: '2026-11-29', fileName: 'superqode-deploy-en.md', accent: 'pink',
  routes: [{ id: 'A', label: 'Install checks' }, { id: 'B', label: 'Harness diagnostics' }, { id: 'C', label: 'WorkOrder delivery' }, { id: 'D', label: 'Factory and release' }],
  outline: ['00 Version contract and evidence boundaries', '01 Hard prerequisites (Python 3.12-3.13 / network / credentials)', '02 Four-route selection table', '03 Route A: install and version checks', '04 Route B: HarnessSpec init and diagnostics', '05 Route C: WorkOrder delivery', '06 Route D: Factory and release governance', '07 Evidence automation gates', '08 Eight acceptance gates', '09 Troubleshooting', '10 Upgrades, backups, and cost', '11 Security red lines and official sources'],
  content: superqodeDeployMarkdownEn,
}
