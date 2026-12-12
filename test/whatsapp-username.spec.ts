import { WhatsAppUsername } from '../src/whatsapp-username';

describe('WhatsAppUsername Class', () => {
    test.each(['klawdyo', 'a.b_c', 'abc', '123a', '___a'])('Username %s deve ser válido', (input) => {
        const whatsapp = new WhatsAppUsername(input);
        expect(whatsapp.id).toBe(input);
        expect(whatsapp.value).toBe(input);
        expect(whatsapp.toString()).toBe(input);
        expect(whatsapp.url).toBe(`https://wa.me/@${input}`);
    });

    test('Deve aceitar URL válida', () => {
        const whatsapp = new WhatsAppUsername('https://wa.me/@klawdyo');
        expect(whatsapp.id).toBe('klawdyo');
        expect(whatsapp.url).toBe('https://wa.me/@klawdyo');
    });

    test.each(['ab', '12345', '___', '.abc', 'abc.', 'a..b', 'Abc', 'a-bc'])(
        'Lança erro para username inválido %s',
        (input) => {
            expect(() => new WhatsAppUsername(input)).toThrow();
        },
    );

    test('Lança erro para URL fora do padrão', () => {
        expect(() => new WhatsAppUsername('https://wa.me/klawdyo')).toThrow();
        expect(() => new WhatsAppUsername('https://wa.me/@.abc')).toThrow();
    });

    test('Lança erro para valores nulos, indefinidos ou vazios', () => {
        expect(() => new WhatsAppUsername(null as any)).toThrow();
        expect(() => new WhatsAppUsername(undefined as any)).toThrow();
        expect(() => new WhatsAppUsername('')).toThrow();
    });
});
