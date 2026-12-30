# Learning Jasmine

This runnable Node.js project introduces [Jasmine](https://jasmine.github.io/pages/docs_home.html), a JavaScript testing framework. It uses Jasmine's Node runner and c8 (V8/Istanbul) for coverage.

## Setup and run

Run the following commands from the `jasmine-test-framework-example` directory. Install a Serenity/JS-supported Node.js version: 22.22.2 or later in the 22.x line, 24.15.0 or later in the 24.x line, or 26.x. With [nvm](https://github.com/nvm-sh/nvm), run `nvm install` and `nvm use` in this directory to select the version in `.nvmrc`. Verify your active version with `node --version`, then run:

```sh
npm ci
npm test
npm run coverage
```

The test command runs the specs and exits nonzero if they fail. Coverage prints a summary and writes an HTML report to `coverage/index.html`. Coverage measures executed code, not test quality. Generated reports and dependencies are ignored.

## Test reports

These reports are available from the project:

| Report | Reporter | Output |
| --- | --- | --- |
| Interactive HTML | `@serenity-js/jasmine` and `@serenity-js/html-reporter` | `reports/serenity-js/index.html` |
| JSON | Custom Jasmine reporter | `reports/jasmine.json` |
| JUnit XML | `jasmine-reporters` | `reports/junit.xml` |
| Allure results | `allure-jasmine` | `allure-results/` |
| Allure HTML | `allure-commandline` | `allure-report/index.html` |
| Code coverage | c8 (V8/Istanbul) | Terminal summary and `coverage/index.html` |

The helper `spec/helpers/reporters.js` registers the test reporters for `npm test`, `npm run coverage`, and `npm run test:allure`. c8 runs only with `npm run coverage` and is configured in `package.json`. The Allure HTML report requires a separate generation step below.

Open the Serenity/JS HTML report in a browser. The JSON report contains overall status, spec results, and failures; the JUnit XML report can be consumed by CI tools.

The JSON report uses a custom Jasmine reporter in `spec/support/fileReporter.js` and is overwritten on each run, as is the JUnit report. The Serenity/JS report retains run history in `reports/serenity-js/`; keep that directory to see trends. See the [Serenity/JS Jasmine guide](https://serenity-js.org/handbook/test-runners/jasmine/) and [HTML reporter guide](https://serenity-js.org/handbook/reporting/html-reporter/).

To run the tests and generate a fresh Allure 2 HTML report, then open it (requires Java, available as `java` on your PATH):

```sh
npm run test:allure
npm run allure:open
```

The Allure 2 CLI generates `allure-report/index.html`, replacing the previous generated report. `test:allure` keeps each run's raw results in a separate directory under `allure-results/runs/`, so old results are not mistaken for retries. It generates a report when a completed test run has failed specs and returns a nonzero exit code.

Regular `npm test` and `npm run coverage` append raw Allure results to `allure-results/`. To generate a report from those accumulated results instead, run `npm run allure:generate`. See the [Allure Jasmine guide](https://allurereport.org/docs/jasmine/).

For code coverage, `npm run coverage` uses c8 to print a text summary and generate the separate HTML coverage report at `coverage/index.html`.

### Clean reports and run fresh

These commands permanently delete generated reports, raw Allure results, and Serenity/JS run history. The `allure-report-v3-backup/` directory, if present, is not deleted.

```sh
rm -rf reports coverage .c8_output .nyc_output allure-results allure-report
npm run coverage
npm run test:allure
```

Open `reports/serenity-js/index.html` for the latest Serenity/JS report, `coverage/index.html` for coverage, or run `npm run allure:open` for the Allure report.

## Features

1. **Test runner:** `npm test` invokes Jasmine's CLI. `spec/support/jasmine.mjs` tells it where to find specs and enables randomized execution. Run one file with `npx jasmine spec/calculatorSpec.js`, or filter by suite/spec name with `npx jasmine --filter="divide"`. Use `npx jasmine --seed=1234` to reproduce a reported random seed.
2. **Built-in assertions:** `expect` and matchers such as `toBe`, `toEqual`, `toBeCloseTo`, and `toThrowError` appear in `spec/calculatorSpec.js`. `toBe` checks identity/value; `toEqual` checks deep equality. Use `.not` to negate a matcher.
3. **Built-in spies:** `jasmine.createSpyObj` creates a fake repository, `and.resolveTo`/`and.rejectWith` configure its responses, and `toHaveBeenCalledWith` verifies calls. `spyOn` wraps an existing method; `and.callThrough()` runs the original. See `spec/greetingServiceSpec.js`.
4. **Test grouping:** `describe` groups related specs, nested `describe` blocks provide context, and `it` defines a spec. In `spec/greetingServiceSpec.js`, `beforeEach` creates a fresh repository spy; a nested suite installs a mock clock with `beforeEach` and removes it with `afterEach`. Jasmine also provides `beforeAll` and `afterAll`.
5. **Asynchronous testing:** the greeting specs demonstrate `async`/`await`, a returned promise, and a `done` callback. Always await or return asynchronous expectations, or call `done` after callback assertions, so Jasmine waits. Use `done.fail(error)` for callback errors. See the [async tutorial](https://jasmine.github.io/tutorials/async).
6. **Code coverage:** `npm run coverage` runs Jasmine through c8. The `c8` configuration includes all files under `src`, including files not loaded by a spec, and produces text and HTML reports.
7. **BDD:** Jasmine's `describe`/`it` vocabulary expresses behavior. For example, “greeting service / greetUser / greets a user returned by the repository” reads as a behavior specification; the spec arranges a user, calls the service, and checks its result and interaction.
8. **TDD:** TDD is a development workflow, not a separate Jasmine API: write a failing test, implement the smallest change that passes, then refactor while keeping tests green. The `multiply` specs in `spec/calculatorSpec.js` and implementation in `src/calculator.js` show a finished example. To practice the cycle yourself, try the exercise below.

## Try the TDD cycle

1. Add an `it` in `spec/calculatorSpec.js` expecting `calculator.subtract(5, 3)` to be `2`. Run `npm test` and observe the failure (red).
2. Add and export `subtract` in `src/calculator.js`. Run `npm test` again (green).
3. Refactor if needed, rerun the tests, and add cases such as zero or negative numbers. Run `npm run coverage` to see which source lines are exercised.

## Project layout

`src/` contains the example code, `spec/` contains the Jasmine specs, and `spec/support/jasmine.mjs` configures the runner. Start with the [first suite tutorial](https://jasmine.github.io/tutorials/your_first_suite) and the [Node setup guide](https://jasmine.github.io/setup/nodejs.html) for more details.
