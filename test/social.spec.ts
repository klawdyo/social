import { Facebook, Social, SocialError } from '../src/main';

describe('Social (classe base)', () => {
    test('expõe id, value, url e toString a partir da entrada', () => {
        const account = new Facebook('https://www.facebook.com/klawdyo');
        expect(account).toBeInstanceOf(Social);
        expect(account.id).toBe('klawdyo');
        expect(account.value).toBe('klawdyo');
        expect(account.toString()).toBe('klawdyo');
        expect(account.url).toBe('https://facebook.com/klawdyo');
    });

    test('extrai o valor de um username direto', () => {
        const account = new Facebook('klawdyo');
        expect(account.id).toBe('klawdyo');
        expect(account.url).toBe('https://facebook.com/klawdyo');
    });

    test('é imutável', () => {
        const account = new Facebook('klawdyo');
        expect(Object.isFrozen(account)).toBe(true);
        expect(() => { (account as any).id = 'outro'; }).toThrow(TypeError);
        expect(() => { (account as any).url = 'https://evil.com'; }).toThrow(TypeError);
    });

    test('lança SocialError para entrada inválida', () => {
        expect(() => new Facebook('inválido!')).toThrow(SocialError);
        expect(() => new Facebook('https://evil.com/klawdyo')).toThrow(SocialError);
    });
});
