import { defineConfig } from 'tsdown';

export default defineConfig({
  entry: ['src/main.ts'],
  format: ['esm', 'cjs'],
  platform: 'neutral',
  target: 'es2022',
  dts: true,
  clean: true,
  // Gera `exports`, `main`, `module` e `types` no package.json a partir do build.
  exports: { legacy: true },
  // Falham o build se o pacote publicado estiver quebrado.
  publint: true,
  attw: { profile: 'node16', level: 'error' },
});
