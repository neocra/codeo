import { chmodSync, mkdtempSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { extractMarkedPath, mergePathEntries, userPath } from '../src/env/user-path';

describe('user PATH for a GUI-launched runtime', () => {
  it('keeps the inherited order, then appends new entries, without duplicates or blanks', () => {
    expect(mergePathEntries(['/usr/bin:/bin', '/opt/homebrew/bin:/usr/bin::', '/usr/local/bin'])).toBe('/usr/bin:/bin:/opt/homebrew/bin:/usr/local/bin');
  });

  it('reads the PATH between the markers, ignoring whatever the rc files print around it', () => {
    expect(extractMarkedPath('Welcome!\n__CODEO_PATH__/opt/homebrew/bin:/usr/bin__CODEO_PATH__\nbye')).toBe('/opt/homebrew/bin:/usr/bin');
    expect(extractMarkedPath('no markers here')).toBeNull();
  });

  it('adds the login shell PATH to the minimal launchd PATH, so `gh` from Homebrew is found', async () => {
    if (process.platform === 'win32') return;
    const dir = mkdtempSync(path.join(os.tmpdir(), 'codeo-path-'));
    const shell = path.join(dir, 'fake-shell');
    writeFileSync(shell, '#!/bin/sh\necho "motd noise"\nprintf "__CODEO_PATH__%s__CODEO_PATH__" "/opt/homebrew/bin:/usr/bin"\n');
    chmodSync(shell, 0o755);
    const result = await userPath({ PATH: '/usr/bin:/bin', SHELL: shell, HOME: dir }, { extraDirs: [] });
    expect(result).toBe('/usr/bin:/bin:/opt/homebrew/bin');
  });

  it('falls back to the well-known install directories when the shell cannot be read', async () => {
    if (process.platform === 'win32') return;
    const dir = mkdtempSync(path.join(os.tmpdir(), 'codeo-path-'));
    const result = await userPath({ PATH: '/usr/bin', SHELL: path.join(dir, 'missing-shell'), HOME: dir }, { extraDirs: [dir] });
    expect(result).toBe(`/usr/bin:${dir}`);
  });
});
