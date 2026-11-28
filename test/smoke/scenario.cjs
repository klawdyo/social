// Mesmo roteiro executado pelo consumidor CommonJS e pelo consumidor ES Modules.
// Devolve apenas dados simples, para que os dois resultados possam ser comparados.
module.exports = function scenario(lib) {
  const { Social, SocialAccount, SocialError } = lib;

  const capture = (run) => {
    try {
      return { ok: run() };
    } catch (error) {
      return { error: error.name, slug: error.slug, isSocialError: error instanceof SocialError };
    }
  };

  return {
    exports: Object.keys(lib)
      .filter((name) => !['default', 'module.exports', '__esModule'].includes(name))
      .sort(),
    catalog: Social.all().map((network) => {
      const account = Social.create('@klawdyo', network);
      const again = new network.vo(account.url);
      return {
        slug: network.slug,
        url: account.url,
        isVO: account instanceof network.vo && account instanceof SocialAccount,
        frozen: Object.isFrozen(account) && Object.isFrozen(network) && Object.isFrozen(network.vo),
        equalsRoundTrip: account.equals(again),
        json: JSON.stringify(account),
        rejectsSpoof: !network.validate(account.url.replace('.com/', '.com.evil.com/').replace('/t.me/', '/t.me.evil.com/').replace('wa.me/', 'wa.me.evil.com/').replace('.net/', '.net.evil.com/')),
      };
    }),
    normalized: [
      ['https://www.twitter.com/klawdyo?s=20', 'x'],
      ['fb.me/klawdyo', 'facebook'],
      ['br.linkedin.com/in/klawdyo/', 'linkedin'],
      ['youtu.be/@klawdyo', 'youtube-channel'],
      ['wa.me/@klawdyo', 'whatsapp-username'],
      ['valid_user.t.me', 'telegram'],
    ].map(([value, slug]) => capture(() => Social.create(value, slug).url)),
    errors: [
      capture(() => new lib.Instagram('a b')),
      capture(() => Social.create(null, 'instagram')),
      capture(() => Social.create('klawdyo', 'desconhecida')),
    ],
    failClosed: [
      Social.validate('klawdyo', 'desconhecida'),
      Social.validate(123, 'instagram'),
      Social.validate('a'.repeat(100000), 'instagram'),
    ],
  };
};
