import { Instagram } from '../src/instagram';

describe('Instagram Class', () => {
    test.each([
        'valid_username',
        'valid.username',
        'validusername_',
        '_validusername_',
        '90validusername',
        'validusername88',
    ])('Usuário %s deve ser válido', (username) => {
        const instagram = new Instagram(username);
        expect(instagram.id).toBe(username);
        expect(instagram.value).toBe(username);
        expect(instagram.toString()).toBe(username);
        expect(instagram.url).toBe(`https://instagram.com/${username}`);
    });

    test('Deve aceitar URL válida', () => {
        const instagram = new Instagram('https://instagram.com/valid.username');
        expect(instagram.id).toBe('valid.username');
        expect(instagram.url).toBe('https://instagram.com/valid.username');
    });

    test.each(['inva-lid', 'inva..lid', 'invalid-', '-invalid', 'invalid.', '.invalid'])(
        'Deve lançar erro para usuário inválido %s',
        (username) => {
            expect(() => new Instagram(username)).toThrow();
        },
    );

    test.each([
        'https://instagram.com/inva-lid',
        'https://instagram.com/inva..lid',
        'https://instagram.com/invalid-',
        'https://instagram.com/-invalid',
        'https://instagram.com/invalid.',
        'https://instagram.com/.invalid',
    ])('Deve lançar erro para URL fora do padrão', (url) => {
        expect(() => new Instagram(url)).toThrow();
    });

    test('Deve lançar erro para valores nulos, indefinidos, vazios ou longos', () => {
        expect(() => new Instagram(null as any)).toThrow();
        expect(() => new Instagram(undefined as any)).toThrow();
        expect(() => new Instagram('')).toThrow();
        expect(() => new Instagram('a'.repeat(31))).toThrow();
    });
});
