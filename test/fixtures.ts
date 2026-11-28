import type { SocialSlug } from '../src/main';

export interface Fixture {
    slug: SocialSlug;
    prefix: string;
    maxLength: number;
    /** Hosts que precisam ser aceitos em URLs. */
    hosts: string[];
    path: string;
    valid: string[];
    invalid: string[];
}

export const fixtures: Fixture[] = [
    {
        slug: 'facebook', prefix: 'https://facebook.com/', maxLength: 30,
        hosts: ['facebook.com', 'www.facebook.com', 'm.facebook.com', 'web.facebook.com', 'pt-br.facebook.com', 'fb.com', 'www.fb.com'], path: '/',
        valid: ['klawdyo', 'valid.user_name', 'a'], invalid: ['.abc', 'abc.', 'a..b', 'a-b', 'profile.php'],
    },
    {
        slug: 'instagram', prefix: 'https://instagram.com/', maxLength: 30,
        hosts: ['instagram.com', 'www.instagram.com', 'm.instagram.com', 'instagr.am', 'www.instagr.am'], path: '/',
        valid: ['klawdyo', 'valid.user_name', '_a_'], invalid: ['.abc', 'abc.', 'a..b', 'a-b'],
    },
    {
        slug: 'linkedin', prefix: 'https://linkedin.com/in/', maxLength: 100,
        hosts: ['linkedin.com', 'www.linkedin.com', 'br.linkedin.com', 'pt.linkedin.com', 'uk.linkedin.com'], path: '/in/',
        valid: ['klawdyo', 'claudio-medeiros-123'], invalid: ['ab', 'a_b', 'a.b'],
    },
    {
        slug: 'tiktok', prefix: 'https://tiktok.com/@', maxLength: 24,
        hosts: ['tiktok.com', 'www.tiktok.com', 'm.tiktok.com'], path: '/@',
        valid: ['klawdyo', 'a.b_c', 'ab'], invalid: ['a', 'a-b'],
    },
    {
        slug: 'telegram', prefix: 'https://t.me/', maxLength: 32,
        hosts: ['t.me', 'www.t.me', 'telegram.me', 'www.telegram.me', 'telegram.dog'], path: '/',
        valid: ['klawdyo', 'valid_user'], invalid: ['abcd', 'valid.user', 'valid-user'],
    },
    {
        slug: 'threads', prefix: 'https://threads.net/@', maxLength: 30,
        hosts: ['threads.net', 'www.threads.net', 'threads.com', 'www.threads.com'], path: '/@',
        valid: ['klawdyo', 'a.b_c', 'a'], invalid: ['a-b', 'a$b'],
    },
    {
        slug: 'x', prefix: 'https://x.com/', maxLength: 15,
        hosts: ['x.com', 'www.x.com', 'm.x.com', 'mobile.x.com', 'twitter.com', 'www.twitter.com', 'm.twitter.com', 'mobile.twitter.com'], path: '/',
        valid: ['klawdyo', '_a_', '0'], invalid: ['a.b', 'a-b'],
    },
    {
        slug: 'youtube-channel', prefix: 'https://youtube.com/@', maxLength: 30,
        hosts: ['youtube.com', 'www.youtube.com', 'm.youtube.com'], path: '/@',
        valid: ['klawdyo', 'valid.user-name_', 'abc'], invalid: ['ab', '_abc', '-abc', 'abc.', 'abc-'],
    },
    {
        slug: 'whatsapp-username', prefix: 'https://wa.me/@', maxLength: 30,
        hosts: ['wa.me', 'www.wa.me'], path: '/@',
        valid: ['klawdyo', 'a.b_c', 'abc', '123a', '___a'],
        invalid: ['ab', '12345', '___', '.abc', 'abc.', 'a..b', 'Abc', 'a-bc', '@@abc', '@'],
    },
];
