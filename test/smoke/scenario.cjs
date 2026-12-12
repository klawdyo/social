// Mesmo roteiro executado pelo consumidor CommonJS e pelo consumidor ES Modules.
// Devolve apenas dados simples, para que os dois resultados possam ser comparados.
module.exports = function scenario(lib) {
  const { Facebook, Instagram, LinkedIn, Social, SocialError, YoutubeVideo } = lib;

  const capture = (run) => {
    try {
      return { ok: run() };
    } catch (error) {
      return { error: error.name, isSocialError: error instanceof SocialError };
    }
  };

  const account = new Facebook('https://facebook.com/klawdyo');
  const video = new YoutubeVideo('https://youtu.be/abcde-12345?t=120');

  return {
    exports: Object.keys(lib)
      .filter((name) => !['default', 'module.exports', '__esModule'].includes(name))
      .sort(),
    account: {
      id: account.id,
      value: account.value,
      url: account.url,
      toString: account.toString(),
      isVO: account instanceof Facebook && account instanceof Social,
      frozen: Object.isFrozen(account),
    },
    video: {
      id: video.id,
      url: video.url,
      thumb: video.thumb,
      image: video.image,
    },
    normalized: [
      new Instagram('https://instagram.com/klawdyo').url,
      new LinkedIn('https://linkedin.com/in/klawdyo').url,
      new YoutubeVideo('https://www.youtube.com/watch?v=abcde-12345').url,
    ],
    errors: [
      capture(() => new Facebook('a b')),
      capture(() => new YoutubeVideo('https://vimeo.com/123')),
    ],
  };
};
