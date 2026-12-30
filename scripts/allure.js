const fs = require('node:fs');
const path = require('node:path');
const Jasmine = require('jasmine');
const allure = require('allure-commandline');

async function main() {
  const runsDir = path.resolve('allure-results', 'runs');
  fs.mkdirSync(runsDir, { recursive: true });
  const resultsDir = fs.mkdtempSync(path.join(runsDir, 'run-'));
  process.env.ALLURE_RESULTS_DIR = resultsDir;

  const runner = new Jasmine();
  runner.exitOnCompletion = false;
  await runner.loadConfigFile();
  const result = await runner.execute();

  const reportExitCode = await new Promise((resolve, reject) => {
    const child = allure(['generate', resultsDir, '--clean', '-o', 'allure-report']);
    child.once('error', reject);
    child.once('exit', (code, signal) => {
      if (signal) {
        reject(new Error(`Allure terminated by ${signal}`));
      } else {
        resolve(code);
      }
    });
  });

  if (result.overallStatus !== 'passed' || reportExitCode !== 0) {
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
