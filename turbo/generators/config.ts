import type { PlopTypes } from "@turbo/gen";

import {
  type TurboAnswers,
  assertValid,
  getRepoRoot,
  getTsPackageShortName,
  normalizeTsInput,
  runWorkspaceSync,
  validatePackageName,
} from "./helpers";

function buildPackageActions(answers?: TurboAnswers): PlopTypes.ActionType[] {
  const rootDir = getRepoRoot(answers);
  const rawName = answers?.name ?? "";
  assertValid(validatePackageName(rawName, rootDir));

  const dirName = normalizeTsInput(rawName);
  const data = { dirName, packageShortName: getTsPackageShortName(dirName) };

  return [
    {
      type: "add",
      path: "packages/{{dirName}}/package.json",
      templateFile: "templates/package/package.json.hbs",
      data,
    },
    {
      type: "add",
      path: "packages/{{dirName}}/tsconfig.json",
      templateFile: "templates/package/tsconfig.json.hbs",
      data,
    },
    {
      type: "add",
      path: "packages/{{dirName}}/src/index.ts",
      templateFile: "templates/package/src/index.ts.hbs",
      data,
    },
    {
      type: "add",
      path: "packages/{{dirName}}/vitest.config.ts",
      templateFile: "templates/package/vitest.config.ts.hbs",
      data,
    },
    {
      type: "add",
      path: "packages/{{dirName}}/test/index.test.ts",
      templateFile: "templates/package/test/index.test.ts.hbs",
      data,
    },
    () =>
      runWorkspaceSync(
        [{ command: "pnpm", args: ["install", "--offline"] }],
        rootDir,
        "run 'pnpm install' to link the workspace package",
      ),
  ];
}

export default function generator(plop: PlopTypes.NodePlopAPI): void {
  plop.setGenerator("package", {
    description: "Add a new TypeScript package (@repo/*) under packages/",
    prompts: [
      {
        type: "input",
        name: "name",
        message: "Package name (e.g. ui or shared-utils):",
        validate: (input: string, answers?: TurboAnswers) =>
          validatePackageName(input, getRepoRoot(answers)),
      },
    ],
    actions: buildPackageActions,
  });
}
