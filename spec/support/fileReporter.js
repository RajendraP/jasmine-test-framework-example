const fs = require('node:fs');
const path = require('node:path');

function failureDetails(failures = []) {
  return failures.map(({ message, stack }) => ({ message, stack }));
}

class FileReporter {
  constructor(outputDir) {
    this.outputDir = outputDir;
  }

  jasmineStarted() {
    this.specs = [];
    this.suiteFailures = [];
  }

  specDone(result) {
    this.specs.push({
      name: result.fullName,
      status: result.status,
      duration: result.duration,
      pendingReason: result.pendingReason,
      failures: failureDetails(result.failedExpectations)
    });
  }

  suiteDone(result) {
    if (result.failedExpectations.length) {
      this.suiteFailures.push({
        name: result.fullName,
        failures: failureDetails(result.failedExpectations)
      });
    }
  }

  jasmineDone(result) {
    const report = {
      overallStatus: result.overallStatus,
      specs: this.specs,
      suiteFailures: this.suiteFailures,
      failures: failureDetails(result.failedExpectations)
    };
    fs.mkdirSync(this.outputDir, { recursive: true });
    fs.writeFileSync(path.join(this.outputDir, 'jasmine.json'), `${JSON.stringify(report, null, 2)}\n`);
  }
}

module.exports = FileReporter;
