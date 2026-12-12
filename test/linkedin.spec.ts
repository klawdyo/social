import { LinkedIn } from '../src/linkedin';

describe('LinkedIn Class', () => {
    test('Deve aceitar username válido diretamente', () => {
        const linkedin = new LinkedIn('valid-username');
        expect(linkedin.id).toBe('valid-username');
        expect(linkedin.value).toBe('valid-username');
        expect(linkedin.toString()).toBe('valid-username');
        expect(linkedin.url).toBe('https://linkedin.com/in/valid-username');
    });

    test('Deve aceitar URL válida', () => {
        const linkedin = new LinkedIn('https://linkedin.com/in/valid-username');
        expect(linkedin.id).toBe('valid-username');
        expect(linkedin.url).toBe('https://linkedin.com/in/valid-username');
    });

    test('Deve lançar erro para username muito curto, longo ou inválido', () => {
        expect(() => new LinkedIn('ab')).toThrow();
        expect(() => new LinkedIn('a'.repeat(101))).toThrow();
        expect(() => new LinkedIn('a_b')).toThrow();
    });

    test('Deve lançar erro para URL fora do padrão', () => {
        expect(() => new LinkedIn('https://linkedin.com/in/')).toThrow();
    });

    test('Deve lançar erro para valores nulos, indefinidos ou vazios', () => {
        expect(() => new LinkedIn(null as any)).toThrow();
        expect(() => new LinkedIn(undefined as any)).toThrow();
        expect(() => new LinkedIn('')).toThrow();
    });
});
