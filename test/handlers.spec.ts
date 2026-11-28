import * as lib from '../src/main';

test('exporta os VOs, inclusive com a grafia do documento (Linkedin, Tiktok)', () => {
    expect(lib.Linkedin).toBe(lib.LinkedIn);
    expect(lib.Tiktok).toBe(lib.TikTok);
    expect(lib.Social.all().map((network) => network.vo)).toEqual([
        lib.Facebook, lib.Instagram, lib.LinkedIn, lib.TikTok, lib.Telegram,
        lib.Threads, lib.X, lib.YoutubeChannel, lib.WhatsAppUsername,
    ]);
});
