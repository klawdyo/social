import { Social, SocialError, Telegram } from '../src/main';

describe('Telegram no formato usuario.t.me', () => {
    test.each([
        'valid_user.t.me',
        'valid_user.t.me/',
        'https://valid_user.t.me',
        'http://valid_user.t.me/',
        'https://valid_user.t.me/?start=abc',
        '  HTTPS://Valid_User.T.ME  ',
        'Valid_User.T.me',
    ])('%s vira o link padrão', (value) => {
        // O hostname não diferencia maiúsculas, então o username sai em minúsculas.
        expect(new Telegram(value).username).toBe('valid_user');
        expect(new Telegram(value).url).toBe('https://t.me/valid_user');
    });

    test('www.t.me continua sendo o domínio, e não um usuário', () => {
        expect(new Telegram('https://www.t.me/valid_user').username).toBe('valid_user');
        expect(Telegram.validate('https://www.t.me')).toBe(false);
        expect(Telegram.validate('www.t.me')).toBe(false);
    });

    test.each([
        't.me',
        '.t.me',
        'https://t.me',
        'abcd.t.me',
        `${'a'.repeat(33)}.t.me`,
        'invalid-user.t.me',
        'evil.valid_user.t.me',
        'www.valid_user.t.me',
        'valid_user.t.me/other_user',
        'https://valid_user.t.me/other_user',
        'valid_user.t.me.evil.com',
        'https://valid_user.t.me.evil.com',
        'https://valid_user.t.me@evil.com',
        'https://user:pass@valid_user.t.me',
        'https://valid_user.t.me:8080',
        'https://evil.com/valid_user.t.me',
        'https://evil.com\\.valid_user.t.me',
        'ftp://valid_user.t.me',
        'valid_usert.me',
        'valid_user.telegram.me',
        'valid_user.telegram.dog',
    ])('%s é recusada', (value) => {
        expect(Telegram.validate(value)).toBe(false);
        expect(() => new Telegram(value)).toThrow(SocialError);
    });

    // Lista oficial: https://core.telegram.org/api/links
    test.each([
        'addemoji', 'addlist', 'addstickers', 'addstyle', 'addtheme', 'auction', 'auth', 'boost', 'call',
        'confirmphone', 'contact', 'giftcode', 'invoice', 'joinchat', 'login', 'm', 'nft', 'proxy',
        'setlanguage', 'share', 'socks', 'web', 'a', 'k', 'z',
    ])('o subdomínio reservado %s.t.me não é um usuário', (name) => {
        expect(Telegram.validate(`${name}.t.me`)).toBe(false);
        expect(Telegram.validate(`https://${name.toUpperCase()}.t.me`)).toBe(false);
    });

    test('o formato não vale para as outras redes', () => {
        for (const network of Social.all()) {
            if (network.slug !== 'telegram') expect(network.validate('https://valid_user.t.me')).toBe(false);
        }
    });

    test('responde em menos de 50 ms a uma entrada gigante', () => {
        const start = performance.now();
        expect(Telegram.validate(`${'a'.repeat(100_000)}.t.me`)).toBe(false);
        expect(performance.now() - start).toBeLessThan(50);
    });
});
