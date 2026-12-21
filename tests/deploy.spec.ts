import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

// Deploys run only when started by hand (Actions → Deploy → Run workflow).
test("deploy workflow runs only by hand", () => {
  const workflow = readFileSync(".github/workflows/deploy.yml", "utf8");
  const triggers = workflow.slice(
    workflow.indexOf("\non:"),
    workflow.indexOf("\npermissions:"),
  );
  expect(triggers).toContain("workflow_dispatch");
  expect(triggers).not.toContain("push:");
  expect(triggers).not.toContain("pull_request:");

  // A manual run still checks, tests and builds before it deploys.
  const deploy = workflow.indexOf("actions/deploy-pages");
  for (const step of ["pnpm check", "pnpm test", "pnpm build"]) {
    const at = workflow.indexOf(`run: ${step}`);
    expect(at, step).toBeGreaterThan(-1);
    expect(at, step).toBeLessThan(deploy);
  }
});
