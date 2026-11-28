import { fileURLToPath } from 'node:url';

import * as lib from '@klawdyo/social';
// Import nomeado, como um consumidor escreveria: falha se o export não existir.
import { Instagram, Social, SocialAccount, SocialError } from '@klawdyo/social';
import scenario from './scenario.cjs';

if (![Instagram, Social, SocialAccount, SocialError].every((value) => typeof value === 'function')) {
  throw new Error('Exports nomeados ausentes no ESM');
}

const resolved = fileURLToPath(import.meta.resolve('@klawdyo/social'));
process.stdout.write(JSON.stringify({ resolved, result: scenario(lib) }));
