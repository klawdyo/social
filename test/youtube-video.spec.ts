import { YoutubeVideo } from '../src/youtube-video';

const urls = [
    'https://www.youtube.com/watch?v=abcde-12345&feature=featured',
    'https://www.youtube.com/watch?v=abcde-12345',
    'http://www.youtube.com/watch?v=abcde-12345',
    '//www.youtube.com/watch?v=abcde-12345',
    'www.youtube.com/watch?v=abcde-12345',
    'https://youtube.com/watch?v=abcde-12345',
    'http://youtube.com/watch?v=abcde-12345',
    '//youtube.com/watch?v=abcde-12345',
    'youtube.com/watch?v=abcde-12345',
    'https://m.youtube.com/watch?v=abcde-12345',
    'http://m.youtube.com/watch?v=abcde-12345',
    '//m.youtube.com/watch?v=abcde-12345',
    'm.youtube.com/watch?v=abcde-12345',
    'https://www.youtube.com/v/abcde-12345?fs=1&hl=en_US',
    'http://www.youtube.com/v/abcde-12345?fs=1&hl=en_US',
    '//www.youtube.com/v/abcde-12345?fs=1&hl=en_US',
    'www.youtube.com/v/abcde-12345?fs=1&hl=en_US',
    'youtube.com/v/abcde-12345?fs=1&hl=en_US',
    'https://www.youtube.com/embed/abcde-12345?autoplay=1',
    'https://www.youtube.com/embed/abcde-12345',
    'http://www.youtube.com/embed/abcde-12345',
    '//www.youtube.com/embed/abcde-12345',
    'www.youtube.com/embed/abcde-12345',
    'https://youtube.com/embed/abcde-12345',
    'http://youtube.com/embed/abcde-12345',
    '//youtube.com/embed/abcde-12345',
    'youtube.com/embed/abcde-12345',
    'https://youtu.be/abcde-12345?t=120',
    'https://youtu.be/abcde-12345',
    'http://youtu.be/abcde-12345',
    '//youtu.be/abcde-12345',
    'youtu.be/abcde-12345',
    'https://www.youtube.com/HamdiKickProduction?v=abcde-12345',
];

const notUrls = [
    '',
    undefined,
    'http://g1.com/video',
    'https://youtu.be/as',
    'https://youtu.be/abcde-123456',
    'https://youtu.be/abcde-12345_',
    'https://youtu.be/abcde-1234@',
];

describe('YoutubeVideo', () => {
    test.each(urls)('extrai o ID e normaliza a URL %s', (url) => {
        const video = new YoutubeVideo(url);
        expect(video.id).toBe('abcde-12345');
        expect(video.value).toBe('abcde-12345');
        expect(video.toString()).toBe('abcde-12345');
        expect(video.url).toBe('https://www.youtube.com/watch?v=abcde-12345');
        expect(video.thumb).toBe('https://i.ytimg.com/vi/abcde-12345/mqdefault.jpg');
        expect(video.image).toBe('https://i.ytimg.com/vi/abcde-12345/maxresdefault.jpg');
    });

    test.each(notUrls)('rejeita a URL %j', (url) => {
        expect(() => new YoutubeVideo(url as string)).toThrow();
    });

    test('o ID vem da query mesmo com outros parâmetros', () => {
        const video = new YoutubeVideo('https://www.youtube.com/watch?v=jD-tRU_qvUs&pp=ugUHEgVwdC1CUg%3D%3D');
        expect(video.id).toBe('jD-tRU_qvUs');
        expect(video.url).toBe('https://www.youtube.com/watch?v=jD-tRU_qvUs');
    });

    test('é imutável', () => {
        const video = new YoutubeVideo('https://youtu.be/abcde-12345');
        expect(Object.isFrozen(video)).toBe(true);
        expect(() => { (video as any).id = 'outro'; }).toThrow(TypeError);
    });
});
