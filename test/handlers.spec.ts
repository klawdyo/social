import * as lib from '../src/main';

test('exporta a base, o erro e todos os Value Objects', () => {
    expect(lib.Linkedin).toBe(lib.LinkedIn);
    expect(lib.Tiktok).toBe(lib.TikTok);

    expect(typeof lib.Social).toBe('function');
    expect(typeof lib.SocialError).toBe('function');
    expect(typeof lib.Facebook).toBe('function');
    expect(typeof lib.Instagram).toBe('function');
    expect(typeof lib.LinkedIn).toBe('function');
    expect(typeof lib.TikTok).toBe('function');
    expect(typeof lib.Telegram).toBe('function');
    expect(typeof lib.Threads).toBe('function');
    expect(typeof lib.Twitch).toBe('function');
    expect(typeof lib.X).toBe('function');
    expect(typeof lib.YoutubeChannel).toBe('function');
    expect(typeof lib.YoutubeVideo).toBe('function');
    expect(typeof lib.WhatsAppUsername).toBe('function');
});
