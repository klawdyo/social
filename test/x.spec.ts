import { X } from '../src/x';

describe('X Class', () => {
    test('Deve aceitar username válido diretamente', () => {
        const x = new X('valid_username');
        expect(x.id).toBe('valid_username');
        expect(x.value).toBe('valid_username');
        expect(x.toString()).toBe('valid_username');
        expect(x.url).toBe('https://x.com/valid_username');
    });

    test.each(['https://x.com/validusername', 'https://x.com/0', 'https://x.com/_a_'])(
        'A URL %s deve ser válida',
        (url) => {
            expect(new X(url).url).toBe(url);
        },
    );

    test('Deve lançar erro para username muito curto ou longo', () => {
        expect(() => new X('')).toThrow();
        expect(() => new X('a'.repeat(16))).toThrow();
    });

    test.each([
        'https://x.com/-/',
        'https://x.com//',
        'https://x.com/2222222222222222/',
        'https://x.com/a.a',
    ])('Deve lançar erro para URL %s', (url) => {
        expect(() => new X(url)).toThrow();
    });

    test('Deve lançar erro para valores nulos, indefinidos ou vazios', () => {
        expect(() => new X(null as any)).toThrow();
        expect(() => new X(undefined as any)).toThrow();
        expect(() => new X('')).toThrow();
    });
});
