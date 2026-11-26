/* Reviewer probe for cowork#1565 at 36c5a275, real Windows only. The workflow
 * (probe-windows.yml) creates the repositories and plants each scenario as a
 * second standard account `other` first, then runs this file as the runner's
 * own account, then checks again as `other`. This file is the user's step:
 * open each project in Code mode, as `startCodingTerminal` would. */
import * as fs from 'fs';
import { it } from 'vitest';
import { ensureTaskWorktree } from './coding-workspace';

const out = (s: string) => fs.appendFileSync(process.env.PROBE_OUT!, s + '\n');

it.each(['A', 'B', 'C', 'D'])('scenario %s: the user opens the project in Code mode', async (name) => {
  const repo = `C:\\src\\app${name}`;
  try {
    const worktree = await ensureTaskWorktree(repo, 'task1');
    out(`${name} ensureTaskWorktree: ok ${worktree.path}`);
  } catch (err) {
    out(`${name} ensureTaskWorktree: threw ${(err as Error).constructor.name}: ${(err as Error).message}`);
  }
}, 120_000);
