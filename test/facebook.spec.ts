import { Facebook } from '../src/facebook';

describe('Facebook Class', () => {
    test.each([
        'valid_username',
        'valid.username',
        'validusername_',
        '_validusername_',
        '90validusername',
        'validusername88',
    ])('Usuário %s deve ser válido', (username) => {
        const facebook = new Facebook(username);
        expect(facebook.id).toBe(username);
        expect(facebook.value).toBe(username);
        expect(facebook.toString()).toBe(username);
        expect(facebook.url).toBe(`https://facebook.com/${username}`);
    });

    test('Deve aceitar URL válida', () => {
        const facebook = new Facebook('https://facebook.com/valid.username');
        expect(facebook.id).toBe('valid.username');
        expect(facebook.url).toBe('https://facebook.com/valid.username');
    });

    test.each(['inva-lid', 'inva..lid', 'invalid-', '-invalid', 'invalid.', '.invalid'])(
        'Deve lançar erro para usuário inválido %s',
        (username) => {
            expect(() => new Facebook(username)).toThrow();
        },
    );

    test.each([
        'https://facebook.com/inva-lid',
        'https://facebook.com/inva..lid',
        'https://facebook.com/invalid-',
        'https://facebook.com/-invalid',
        'https://facebook.com/invalid.',
        'https://facebook.com/.invalid',
    ])('Deve lançar erro para URL fora do padrão', (url) => {
        expect(() => new Facebook(url)).toThrow();
    });

    test('Deve lançar erro para valores nulos, indefinidos, vazios ou longos', () => {
        expect(() => new Facebook(null as any)).toThrow();
        expect(() => new Facebook(undefined as any)).toThrow();
        expect(() => new Facebook('')).toThrow();
        expect(() => new Facebook('a'.repeat(31))).toThrow();
    });
});
