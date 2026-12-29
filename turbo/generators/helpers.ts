import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

import type { PlopTypes } from "@turbo/gen";

const KEBAB_NAME_REGEX = /^[a-z](?:[a-z0-9]|-(?=[a-z0-9]))*$/;

export interface TurboAnswers extends PlopTypes.Answers {
  name?: string;
  turbo?: {
    paths?: {
      root?: string;
    };
  };
}

interface SyncAttempt {
  command: string;
  args: string[];
  env?: NodeJS.ProcessEnv;
}

export function getRepoRoot(answers?: TurboAnswers): string {
  return answers?.turbo?.paths?.root ?? process.cwd();
}

export function normalizeTsInput(raw: string): string {
  return raw.trim().replace(/^@repo\//, "");
}

export function getTsPackageShortName(dirName: string): string {
  return dirName.endsWith("-ts") && dirName.length > 3 ? dirName.slice(0, -3) : dirName;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function findExistingTsPackageByName(rootDir: string, packageName: string): string | undefined {
  const packagesDir = path.join(rootDir, "packages");
  if (!fs.existsSync(packagesDir)) {
    return undefined;
  }

  for (const entry of fs.readdirSync(packagesDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) {
      continue;
    }
    const pkgJsonPath = path.join(packagesDir, entry.name, "package.json");
    if (!fs.existsSync(pkgJsonPath)) {
      continue;
    }
    try {
      const parsed: unknown = JSON.parse(fs.readFileSync(pkgJsonPath, "utf8"));
      if (isRecord(parsed) && parsed.name === packageName) {
        return `packages/${entry.name}`;
      }
    } catch {
      // Ignore malformed package.json files
    }
  }
  return undefined;
}

function validateBaseName(
  normalized: string,
  example: string,
  rootDir: string,
  dirName: string,
): true | string {
  if (!normalized) {
    return "Package name is required.";
  }
  if (!KEBAB_NAME_REGEX.test(normalized)) {
    return `Use lowercase kebab-case starting with a letter (e.g. ${example}).`;
  }
  if (fs.existsSync(path.join(rootDir, "packages", dirName))) {
    return `Directory 'packages/${dirName}' already exists.`;
  }
  return true;
}

export function validatePackageName(raw: string, rootDir: string): true | string {
  const dirName = normalizeTsInput(raw);
  const baseResult = validateBaseName(dirName, "'ui' or 'shared-utils'", rootDir, dirName);
  if (baseResult !== true) {
    return baseResult;
  }
  const fullPackageName = `@repo/${getTsPackageShortName(dirName)}`;
  const existing = findExistingTsPackageByName(rootDir, fullPackageName);
  if (existing) {
    return `Package '${fullPackageName}' already exists at '${existing}'.`;
  }
  return true;
}

export function assertValid(result: true | string): void {
  if (result !== true) {
    throw new Error(result);
  }
}

export function runWorkspaceSync(
  attempts: SyncAttempt[],
  rootDir: string,
  fallbackHint: string,
): string {
  for (const { command, args, env } of attempts) {
    try {
      execFileSync(command, args, {
        cwd: rootDir,
        stdio: "inherit",
        env: env ? { ...process.env, ...env } : process.env,
      });
      return `Ran '${command} ${args.join(" ")}'`;
    } catch {
      // Try next sync strategy
    }
  }
  return `Warning: automatic sync skipped (${fallbackHint}).`;
}
