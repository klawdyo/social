// Teste de fumaça do pacote publicado: empacota, instala num projeto vazio e usa
// o resultado com `require` e com `import`. Os dois precisam se comportar igual.
import assert from 'node:assert/strict';
import { execFileSync, execSync } from 'node:child_process';
import { copyFileSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const root = join(here, '..', '..');
const workdir = join(root, '.temp', 'smoke');
const consumer = join(workdir, 'consumer');

// Dentro de `npm publish --dry-run`, a opção é herdada e impediria gerar o pacote.
const env = { ...process.env };
delete env.npm_config_dry_run;
const npm = (command, cwd) => execSync(`npm ${command}`, { cwd, env, stdio: 'pipe' });

rmSync(workdir, { recursive: true, force: true });
mkdirSync(consumer, { recursive: true });

try {
  npm('pack --ignore-scripts --pack-destination .temp/smoke', root);
  const tarball = readdirSync(workdir).find((file) => file.endsWith('.tgz'));
  assert.ok(tarball, 'npm pack não gerou o pacote');

  writeFileSync(join(consumer, 'package.json'), JSON.stringify({ name: 'smoke-consumer', private: true }));
  npm(`install ../${tarball} --ignore-scripts --no-audit --no-fund --no-package-lock`, consumer);

  for (const file of ['scenario.cjs', 'consumer.cjs', 'consumer.mjs']) {
    copyFileSync(join(here, file), join(consumer, file));
  }
  const run = (file) => JSON.parse(execFileSync(process.execPath, [file], { cwd: consumer, env }).toString());
  const cjs = run('consumer.cjs');
  const esm = run('consumer.mjs');

  // Cada formato precisa ter carregado o seu próprio arquivo, de dentro do pacote instalado.
  const installed = join('consumer', 'node_modules', '@klawdyo', 'social', 'dist') + sep;
  assert.ok(cjs.resolved.endsWith(`${installed}main.js`), `require carregou ${cjs.resolved}`);
  assert.ok(esm.resolved.endsWith(`${installed}main.mjs`), `import carregou ${esm.resolved}`);

  assert.deepEqual(esm.result, cjs.result, 'CommonJS e ES Modules se comportam de forma diferente');

  // Igualdade entre os dois não basta: o resultado também precisa estar certo.
  const { exports, catalog, normalized, errors, failClosed } = cjs.result;
  assert.ok(exports.includes('Social') && exports.includes('SocialError'));
  assert.equal(catalog.length, 9);
  for (const network of catalog) {
    assert.ok(network.isVO && network.frozen && network.equalsRoundTrip && network.rejectsSpoof, network.slug);
  }
  assert.deepEqual(normalized.map((item) => item.ok), [
    'https://x.com/klawdyo',
    'https://facebook.com/klawdyo',
    'https://linkedin.com/in/klawdyo',
    'https://youtube.com/@klawdyo',
    'https://wa.me/@klawdyo',
    'https://t.me/valid_user',
  ]);
  assert.ok(errors.every((item) => item.error === 'SocialError' && item.isSocialError));
  assert.deepEqual(failClosed, [false, false, false]);

  const manifest = JSON.parse(readFileSync(join(consumer, 'node_modules', '@klawdyo', 'social', 'package.json'), 'utf8'));
  assert.deepEqual(Object.keys(manifest.dependencies ?? {}), [], 'o pacote tem dependências de produção');
  const packages = readdirSync(join(consumer, 'node_modules')).filter((name) => !name.startsWith('.'));
  assert.deepEqual(packages, ['@klawdyo'], 'a instalação trouxe outros pacotes');

  console.log(`Smoke test OK em Node ${process.version}: CommonJS e ES Modules idênticos (${catalog.length} redes).`);
} finally {
  rmSync(workdir, { recursive: true, force: true });
}
