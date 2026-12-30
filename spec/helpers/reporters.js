const AllureJasmineReporter = require('allure-jasmine');
const { JUnitXmlReporter } = require('jasmine-reporters');
const { configure } = require('@serenity-js/core');
const serenityReporterForJasmine = require('@serenity-js/jasmine').default;
const FileReporter = require('../support/fileReporter');

configure({
  crew: [['@serenity-js/html-reporter', {
    outputDirectory: './reports/serenity-js',
    specDirectory: './spec'
  }]]
});

jasmine.getEnv().addReporter(serenityReporterForJasmine({ specDirectory: 'spec' }));

jasmine.getEnv().addReporter(new AllureJasmineReporter({
  resultsDir: process.env.ALLURE_RESULTS_DIR || 'allure-results'
}));

jasmine.getEnv().addReporter(new JUnitXmlReporter({
  savePath: 'reports',
  filePrefix: 'junit',
  consolidateAll: true
}));

jasmine.getEnv().addReporter(new FileReporter('reports'));
