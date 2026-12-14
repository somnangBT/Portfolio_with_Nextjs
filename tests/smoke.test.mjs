import { test } from "node:test";
import assert from "node:assert";
import { existsSync, readFileSync } from "node:fs";

test("package.json has build and lint scripts", () => {
  const pkg = JSON.parse(readFileSync("package.json", "utf8"));
  assert.ok(pkg.scripts.build, "build script missing");
  assert.ok(pkg.scripts.lint, "lint script missing");
});

test("app entry exists", () => {
  assert.ok(
    existsSync("src/app/page.tsx") || existsSync("src/app/layout.tsx"),
    "src/app entry missing"
  );
});
