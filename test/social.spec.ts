import { Instagram, Social, SocialAccount, SocialError } from '../src/main';
import { fixtures } from './fixtures';

describe.each(fixtures)('Social: $slug', ({ slug, prefix, maxLength, hosts, path, valid, invalid }) => {
    const network = Social.fromSlug(slug)!;
    const VO = network.vo as unknown as typeof Instagram;
    const host = hosts[0];

    test('expõe os metadados, iguais aos estáticos do VO', () => {
        expect(network).toMatchObject({ slug, prefix, maxLength });
        expect(network.name).toBeTruthy();
        expect(network.description).toBeTruthy();
        expect(network.placeholder).toBeTruthy();
        expect([VO.slug, VO.prefix, VO.maxLength, VO.displayName]).toEqual([slug, prefix, maxLength, network.name]);
        expect(VO.allowedHosts).toEqual(expect.arrayContaining(hosts));
    });

    test.each(valid)('aceita o username %s', (username) => {
        expect(Social.validate(username, slug)).toBe(true);
        expect(Social.validate(username, network)).toBe(true);
        expect(network.validate(username)).toBe(true);
        expect(VO.validate(username)).toBe(true);

        const account = Social.create(`  ${username}  `, slug);
        expect(account).toBeInstanceOf(VO);
        expect(account).toBeInstanceOf(SocialAccount);
        expect(account.username).toBe(username);
        expect(account.url).toBe(`${prefix}${username}`);
        expect(account.getUrl()).toBe(account.url);
        expect(account.toString()).toBe(username);
        expect(account.slug).toBe(slug);
        expect(account.prefix).toBe(prefix);
    });

    test.each(invalid)('rejeita %s', (username) => {
        expect(Social.validate(username, slug)).toBe(false);
        expect(VO.validate(username)).toBe(false);
        expect(() => Social.create(username, slug)).toThrow(SocialError);
        expect(() => new VO(username)).toThrow(SocialError);
    });

    test('aceita @usuario e remove o @', () => {
        const user = valid[0];
        expect(new VO(`@${user}`).url).toBe(`${prefix}${user}`);
        expect(Social.validate(`@@${user}`, slug)).toBe(false);
        expect(Social.validate('@', slug)).toBe(false);
    });

    test('respeita o tamanho máximo', () => {
        expect(Social.validate('a'.repeat(maxLength), slug)).toBe(true);
        expect(Social.validate('a'.repeat(maxLength + 1), slug)).toBe(false);
    });

    // `test.for` não desmonta os casos que são arrays.
    test.for([null, undefined, 123, {}, [], ['klawdyo'], true, '', '   ', 'kla wdyo', 'kla\u0000wdyo', 'kla\u007Fwdyo', 'kla\twdyo'])(
        'é fail-closed para %j',
        (value) => {
            expect(Social.validate(value, slug)).toBe(false);
            expect(network.validate(value)).toBe(false);
            expect(VO.validate(value)).toBe(false);
            expect(() => Social.create(value as string, slug)).toThrow(SocialError);
            expect(() => new VO(value as string)).toThrow(SocialError);
        },
    );

    test('o erro informa o slug', () => {
        expect(() => new VO(null as any)).toThrow(expect.objectContaining({ name: 'SocialError', slug }));
    });

    test('o VO é imutável e comparado por valor', () => {
        const account = new VO(valid[0]);
        expect(Object.isFrozen(account)).toBe(true);
        expect(Object.isFrozen(VO)).toBe(true);
        expect(Object.isFrozen(VO.allowedHosts)).toBe(true);
        expect(() => { (account as any).username = 'outro'; }).toThrow(TypeError);
        expect(() => { (VO as any).prefix = 'https://evil.com/'; }).toThrow(TypeError);

        expect(account.equals(new VO(valid[0]))).toBe(true);
        expect(account.equals(new VO(valid[1]))).toBe(false);
        expect(account.equals(valid[0])).toBe(false);
        expect(account.equals(null)).toBe(false);
        expect(JSON.parse(JSON.stringify(account))).toEqual({ slug, username: valid[0], url: `${prefix}${valid[0]}` });
    });

    describe('URLs', () => {
        const user = valid[0];

        test.each(hosts.flatMap((h) => ['https', 'http'].flatMap((protocol) => [
            `${protocol}://${h}${path}${user}`,
            `${protocol}://${h}${path}${user}/`,
            `${protocol}://${h}${path}${user}?utm_source=app#topo`,
        ])))('aceita a URL %s', (url) => {
            expect(Social.validate(url, slug)).toBe(true);
            expect(new VO(url).username).toBe(user);
            expect(new VO(url).url).toBe(`${prefix}${user}`);
        });

        test.each(hosts.flatMap((h) => [
            `${h}${path}${user}`,
            `${h}${path}${user}/?utm_source=app`,
        ]))('aceita a URL sem protocolo %s', (url) => {
            expect(Social.validate(url, slug)).toBe(true);
            expect(new VO(url).url).toBe(`${prefix}${user}`);
        });

        test.each([
            `https://${host}.evil.com${path}${user}`,
            `https://evil${host}${path}${user}`,
            `https://evil.com/${host}${path}${user}`,
            `https://evil.com/?${host}${path}${user}`,
            `https://evil.com#https://${host}${path}${user}`,
            `https://${host}@evil.com${path}${user}`,
            `https://user:pass@${host}${path}${user}`,
            `https://user@${host}${path}${user}`,
            `https://${host}:8080${path}${user}`,
            `https://${host}\\@evil.com${path}${user}`,
            `https:${host}${path}${user}`,
            `ftp://${host}${path}${user}`,
            `file://${host}${path}${user}`,
            `javascript://${host}${path}${user}`,
            `data://${host}${path}${user}`,
            `://${host}${path}${user}`,
            'https://',
            'https://[',
            `https://${host}`,
            `https://${host}${path}`,
            `https://${host}${path}${user}/extra`,
            `https://${host}${path}${user}//`,
            `/${host}${path}${user}`,
            `//${host}${path}${user}`,
            `evil.com/${host}${path}${user}`,
            `${host}.evil.com${path}${user}`,
            `user:pass@${host}${path}${user}`,
            `${host}@evil.com${path}${user}`,
            `${host}:8080${path}${user}`,
            `${host}\\@evil.com${path}${user}`,
            `${host}${path}${user}/extra`,
            ...invalid.map((name) => `https://${host}${path}${name}`),
        ])('rejeita a URL %s', (url) => {
            expect(Social.validate(url, slug)).toBe(false);
            expect(() => new VO(url)).toThrow(SocialError);
        });
    });

    test.each(['javascript:alert(1)', 'data:text/html,<script>alert(1)</script>', '../../etc/passwd', 'a/b', 'a?b', '<script>'])(
        'rejeita a entrada hostil %s',
        (value) => expect(Social.validate(value, slug)).toBe(false),
    );

    test.each([
        'a'.repeat(100_000),
        '.'.repeat(100_000),
        `${'a.'.repeat(50_000)}!`,
        `https://${'a.'.repeat(50_000)}com/user`,
        `https://${host}${path}${'a'.repeat(100_000)}!`,
        `a${' '.repeat(100_000)}!`,
    ])('responde em menos de 50 ms a uma entrada gigante (caso %#)', (value) => {
        const start = performance.now();
        const result = Social.validate(value, slug);
        expect(() => new VO(value)).toThrow(SocialError);
        expect(performance.now() - start).toBeLessThan(50);
        expect(result).toBe(false);
    });
});

describe('domínios alternativos', () => {
    test.each([
        ['https://m.facebook.com/klawdyo', 'facebook'],
        ['https://www.twitter.com/klawdyo?s=20', 'x'],
        ['https://br.linkedin.com/in/klawdyo/', 'linkedin'],
        ['https://www.threads.com/@klawdyo', 'threads'],
        ['http://telegram.me/klawdyo', 'telegram'],
        ['HTTPS://WWW.INSTAGR.AM/klawdyo', 'instagram'],
        ['http://www.wa.me/@klawdyo/', 'whatsapp-username'],
        ['wa.me/@klawdyo', 'whatsapp-username'],
        ['fb.me/klawdyo', 'facebook'],
        ['https://m.me/klawdyo?ref=abc', 'facebook'],
        ['facebook.com.br/klawdyo', 'facebook'],
        ['https://ig.me/m/klawdyo', 'instagram'],
        ['ig.me/m/klawdyo/', 'instagram'],
        ['www.instagram.com.br/klawdyo', 'instagram'],
        ['linkedin.com.br/in/klawdyo', 'linkedin'],
        ['youtu.be/@klawdyo', 'youtube-channel'],
        ['https://youtu.be/@klawdyo?si=abc', 'youtube-channel'],
        ['music.youtube.com/@klawdyo', 'youtube-channel'],
        ['gaming.youtube.com/@klawdyo', 'youtube-channel'],
        ['youtube.com.br/@klawdyo', 'youtube-channel'],
        ['Instagram.com/klawdyo', 'instagram'],
    ])('%s é normalizada para o padrão único', (url, slug) => {
        const canonical = Social.create('klawdyo', slug);
        const account = Social.create(url, slug);
        expect(account.url).toBe(canonical.url);
        expect(account.getUrl()).toBe(canonical.url);
        expect(account.equals(canonical)).toBe(true);
    });

    test.each([
        ['https://evil.facebook.com/klawdyo', 'facebook'],
        ['https://zz.linkedin.com/in/klawdyo', 'linkedin'],
        ['https://evil.br.linkedin.com/in/klawdyo', 'linkedin'],
        ['https://br.linkedin.com.evil.com/in/klawdyo', 'linkedin'],
        ['https://faketwitter.com/klawdyo', 'x'],
        ['https://youtu.be/dQw4w9WgXcQ', 'youtube-channel'],
        ['https://youtube.com/user/klawdyo', 'youtube-channel'],
        ['https://ig.me/klawdyo', 'instagram'],
        ['https://ig.me/m/klawdyo', 'facebook'],
        ['https://instagram.com/m/klawdyo', 'instagram'],
        ['https://lnkd.in/klawdyo', 'linkedin'],
        ['https://evil.fb.me/klawdyo', 'facebook'],
        ['https://api.whatsapp.com/@klawdyo', 'whatsapp-username'],
        ['https://wa.me/klawdyo', 'whatsapp-username'],
        ['https://wa.me/5584999999999', 'whatsapp-username'],
    ])('%s é recusada', (url, slug) => {
        expect(Social.validate(url, slug)).toBe(false);
    });
});

describe('Social: catálogo', () => {
    const slugs = fixtures.map((f) => f.slug);

    test('lista todas as redes e slugs', () => {
        expect(Social.slugs()).toEqual(slugs);
        expect(Social.all().map((n) => n.slug)).toEqual(slugs);
    });

    test('é imutável', () => {
        expect(Object.isFrozen(Social)).toBe(true);
        expect(Object.isFrozen(Social.all())).toBe(true);
        expect(Object.isFrozen(Social.slugs())).toBe(true);
        Social.all().forEach((network) => expect(Object.isFrozen(network)).toBe(true));
        expect(() => { (Social.INSTAGRAM as any).prefix = 'https://evil.com/'; }).toThrow(TypeError);
        expect(() => { (Social as any).INSTAGRAM = {}; }).toThrow(TypeError);
        expect(() => { (Social.all() as any).push({}); }).toThrow(TypeError);
    });

    test('as propriedades estáticas são as do catálogo', () => {
        expect(Social.all()).toEqual([
            Social.FACEBOOK, Social.INSTAGRAM, Social.LINKEDIN, Social.TIKTOK, Social.TELEGRAM,
            Social.THREADS, Social.X, Social.YOUTUBE_CHANNEL, Social.WHATSAPP_USERNAME,
        ]);
    });

    test.each(Social.all())('padrão: $slug aceita URL, inclusive o link que gera', ({ slug, vo }) => {
        const { allowedHosts, urlPath } = vo as unknown as typeof Instagram;
        expect(allowedHosts.length).toBeGreaterThan(0);

        const account = Social.create('klawdyo', slug);
        expect(Social.create(account.url, slug).equals(account)).toBe(true);
        for (const host of allowedHosts) {
            expect(Social.create(`https://${host}${urlPath}klawdyo`, slug).url).toBe(account.url);
        }
    });

    test('fromSlug e isValidSlug', () => {
        expect(Social.fromSlug('instagram')).toBe(Social.INSTAGRAM);
        expect(Social.isValidSlug('instagram')).toBe(true);
        for (const slug of ['', 'desconhecido', 'Instagram', 'constructor', '__proto__', 'toString']) {
            expect(Social.fromSlug(slug)).toBeUndefined();
            expect(Social.isValidSlug(slug)).toBe(false);
        }
        expect(Social.isValidSlug(null)).toBe(false);
        expect(Social.isValidSlug(1)).toBe(false);
    });

    test.each(['desconhecido', '', 'constructor', null, undefined, 1, {}])(
        'é fail-closed para a rede %j',
        (network) => {
            expect(Social.validate('abc', network as any)).toBe(false);
            expect(() => Social.create('abc', network as any)).toThrow(SocialError);
        },
    );

    test('ignora regras de uma definição forjada com slug conhecido', () => {
        const forged = { ...Social.INSTAGRAM, prefix: 'https://evil.com/', validate: () => true, vo: Object as any };
        expect(Social.validate('<script>', forged)).toBe(false);
        expect(Social.create('klawdyo', forged).url).toBe('https://instagram.com/klawdyo');
    });

    test('contas de redes diferentes não são iguais', () => {
        const instagram = Social.create('klawdyo', Social.INSTAGRAM);
        expect(instagram.equals(Social.create('klawdyo', Social.FACEBOOK))).toBe(false);
        expect(instagram.equals(Social.create('https://instagram.com/klawdyo/', 'instagram'))).toBe(true);
    });
});
