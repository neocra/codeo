import { execFile } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';

const MARKER = '__CODEO_PATH__';

/**
 * Joins PATH strings: the first one's order is kept, later entries are appended once each, blanks dropped.
 */
export function mergePathEntries(paths: readonly (string | null | undefined)[]): string {
  const seen = new Set<string>();
  for (const p of paths) for (const entry of (p ?? '').split(path.delimiter)) if (entry) seen.add(entry);
  return [...seen].join(path.delimiter);
}

/** The PATH printed between markers, so banners or `echo`s in the user's rc files are ignored. */
export function extractMarkedPath(output: string): string | null {
  const start = output.indexOf(MARKER);
  const end = start < 0 ? -1 : output.indexOf(MARKER, start + MARKER.length);
  return end < 0 ? null : output.slice(start + MARKER.length, end);
}

/** The PATH of the user's interactive login shell (where Homebrew, nvm, asdf… add their directories), or null. */
function loginShellPath(shell: string, env: NodeJS.ProcessEnv, timeoutMs: number): Promise<string | null> {
  return new Promise((resolve) => {
    execFile(
      shell,
      ['-ilc', `printf '${MARKER}%s${MARKER}' "$PATH"`],
      { env, timeout: timeoutMs, windowsHide: true },
      (error, stdout) => resolve(error ? null : extractMarkedPath(String(stdout))),
    );
  });
}

export interface UserPathOptions {
  /** Directories added last if they exist, for when the shell cannot be read. */
  extraDirs?: readonly string[];
  timeoutMs?: number;
}

/**
 * A desktop app started from Finder/Dock inherits launchd's minimal PATH (`/usr/bin:/bin:/usr/sbin:/sbin`), so tools the
 * user installed with Homebrew & co. (`gh`, `node`, agent CLIs) are "not installed" for the runtime and everything it spawns.
 * Returns the inherited PATH completed with the login shell's PATH and the usual install directories.
 */
export async function userPath(env: NodeJS.ProcessEnv, options: UserPathOptions = {}): Promise<string> {
  const home = env['HOME'] ?? '';
  const extraDirs = options.extraDirs ?? ['/opt/homebrew/bin', '/opt/homebrew/sbin', '/usr/local/bin', ...(home ? [path.join(home, '.local/bin')] : [])];
  const shell = env['SHELL'] || '/bin/zsh';
  const fromShell = existsSync(shell) ? await loginShellPath(shell, env, options.timeoutMs ?? 5_000) : null;
  return mergePathEntries([env['PATH'], fromShell, ...extraDirs.filter((d) => existsSync(d))]);
}

/** Completes `process.env.PATH` in place (no-op on Windows, where GUI apps get the full user PATH). */
export async function ensureUserPath(): Promise<void> {
  if (process.platform === 'win32') return;
  process.env['PATH'] = await userPath(process.env);
}
