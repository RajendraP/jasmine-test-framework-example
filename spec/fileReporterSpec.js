const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const FileReporter = require('./support/fileReporter');

describe('JSON file reporter', () => {
  let directory;
  let reporter;

  beforeEach(() => {
    directory = fs.mkdtempSync(path.join(os.tmpdir(), 'jasmine-report-'));
    reporter = new FileReporter(directory);
    reporter.jasmineStarted();
  });

  afterEach(() => {
    for (const name of fs.readdirSync(directory)) {
      fs.unlinkSync(path.join(directory, name));
    }
    fs.rmdirSync(directory);
  });

  it('records spec, suite, and global failures', () => {
    reporter.specDone({
      fullName: 'checks <value>',
      status: 'failed',
      duration: 12,
      failedExpectations: [{ message: 'bad <value>', stack: 'bad <value>' }]
    });
    reporter.suiteDone({
      fullName: 'setup',
      failedExpectations: [{ message: 'setup failed' }]
    });
    reporter.jasmineDone({
      overallStatus: 'failed',
      failedExpectations: [{ message: 'global error' }]
    });

    const json = JSON.parse(fs.readFileSync(path.join(directory, 'jasmine.json'), 'utf8'));
    expect(json.overallStatus).toBe('failed');
    expect(json.specs[0].failures[0].message).toBe('bad <value>');
    expect(json.suiteFailures[0].failures[0].message).toBe('setup failed');
    expect(json.failures[0].message).toBe('global error');
  });

  it('records pending specs and resets between runs', () => {
    reporter.specDone({ fullName: 'old spec', status: 'passed' });
    reporter.jasmineStarted();
    reporter.specDone({
      fullName: 'pending spec',
      status: 'pending',
      pendingReason: 'Not implemented'
    });
    reporter.jasmineDone({ overallStatus: 'passed' });

    const json = JSON.parse(fs.readFileSync(path.join(directory, 'jasmine.json'), 'utf8'));
    expect(json.specs.length).toBe(1);
    expect(json.specs[0].pendingReason).toBe('Not implemented');
  });
});
