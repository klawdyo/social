import { Twitch } from '../src/twitch';

describe('Twitch Class', () => {
    test.each(['valid_username', 'validusername', 'ValidUsername1', 'abc1', 'a1_2_3'])(
        'Username %s deve ser definido',
        (input) => {
            const twitch = new Twitch(input);
            expect(twitch.id).toBe(input);
            expect(twitch.value).toBe(input);
            expect(twitch.toString()).toBe(input);
            expect(twitch.url).toBe(`https://twitch.tv/${input}`);
        },
    );

    test('Deve aceitar URL válida', () => {
        const twitch = new Twitch('https://twitch.tv/validusername');
        expect(twitch.id).toBe('validusername');
        expect(twitch.url).toBe('https://twitch.tv/validusername');
    });

    test('Deve aceitar www.twitch.tv', () => {
        expect(new Twitch('https://www.twitch.tv/validusername').url).toBe('https://twitch.tv/validusername');
    });

    test.each(['a', 'ab', 'abc'])('Lança erro no username curto %s', (input) => {
        expect(() => new Twitch(input)).toThrow();
    });

    test('Lança erro para username muito longo (mais de 25 caracteres)', () => {
        expect(() => new Twitch('a'.repeat(26))).toThrow();
    });

    test.each(['_abc', 'abc-def', 'abc.def', 'abc$'])('Lança erro para caracteres inválidos em %s', (input) => {
        expect(() => new Twitch(input)).toThrow();
    });

    test('Lança erro para URL fora do padrão', () => {
        expect(() => new Twitch('https://twitch.tv/invalid-user/')).toThrow();
        expect(() => new Twitch('https://evil.twitch.tv/validusername')).toThrow();
    });

    test('Lança erro para valores nulos, indefinidos ou vazios', () => {
        expect(() => new Twitch(null as any)).toThrow();
        expect(() => new Twitch(undefined as any)).toThrow();
        expect(() => new Twitch('')).toThrow();
    });
});
