const scenario = require('./scenario.cjs');

const resolved = require.resolve('@klawdyo/social');
process.stdout.write(JSON.stringify({ resolved, result: scenario(require('@klawdyo/social')) }));
