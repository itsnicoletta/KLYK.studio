import { execFile, spawn } from "node:child_process";
import { mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const require = createRequire(import.meta.url);
const execute = promisify(execFile);
const here = dirname(fileURLToPath(import.meta.url));
const root = dirname(here);
const runDir = join(root, ".nuxt", "browser-tests");
mkdirSync(runDir, { recursive: true });

const preview = spawn(process.execPath, [
  require.resolve("serve/build/main.js"),
  join(root, ".output", "public"),
  "--listen", "tcp://127.0.0.1:0",
  "--no-clipboard",
], { cwd: runDir, windowsHide: true });
preview.stderr.pipe(process.stderr);

function previewOrigin() {
  return new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error("Static preview did not start")), 10_000);
    let output = "";
    function detectOrigin(chunk) {
      output += chunk;
      const url = output.match(/Accepting connections at (http:\/\/127\.0\.0\.1:\d+)/);
      if (url) {
        preview.stdout.off("data", detectOrigin);
        preview.stdout.resume();
        clearTimeout(timeout);
        resolve(url[1]);
      }
    }
    preview.stdout.on("data", detectOrigin);
    preview.once("error", (error) => {
      clearTimeout(timeout);
      reject(error);
    });
    preview.once("exit", (code) => {
      clearTimeout(timeout);
      reject(new Error(`Static preview exited with code ${code}`));
    });
  });
}

const cli = require.resolve("@playwright/cli/playwright-cli.js");
const browser = process.env.KLYK_TEST_BROWSER || (process.platform === "win32" ? "msedge" : "chrome");
const session = `klyk-tests-${process.pid}`;
const cliEnv = {
  ...process.env,
  PWTEST_DAEMON_SESSION_DIR: join(runDir, "daemon"),
};

async function runPlaywright(args, timeout) {
  try {
    const { stdout, stderr } = await execute(process.execPath, [cli, `-s=${session}`, ...args], {
      cwd: runDir,
      env: cliEnv,
      timeout,
      windowsHide: true,
    });
    process.stdout.write(stdout);
    process.stderr.write(stderr);
    return stdout;
  } catch (error) {
    if (error.stdout) process.stdout.write(error.stdout);
    if (error.stderr) process.stderr.write(error.stderr);
    throw error;
  }
}

let opened = false;
try {
  const origin = await previewOrigin();
  await runPlaywright(["open", origin + "/forms.html", `--browser=${browser}`, "--idle-timeout=90000"], 25_000);
  opened = true;
  const output = await runPlaywright(["run-code", "--filename=" + join(here, "site.browser.cjs")], 70_000);
  if (!output.includes("KLYK browser checks passed:")) throw new Error("Browser checks did not complete");
} finally {
  try {
    if (opened) await runPlaywright(["close"], 10_000);
  } finally {
    preview.kill();
  }
}
