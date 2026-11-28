import { hostsOf } from './lib/rules';
import { SocialAccount } from './lib/social-account';

/**
 * Subdomínios de `t.me` que são funções do Telegram.
 * Fonte: https://core.telegram.org/api/links
 */
const RESERVED_SUBDOMAINS: readonly string[] = Object.freeze(
  (
    'addemoji addlist addstickers addstyle addtheme auction auth boost call confirmphone contact ' +
    'giftcode invoice joinchat login m nft proxy setlanguage share socks web www a k z'
  ).split(' '),
);

/**
 * Regras:
 * - 5 a 32 caracteres: letras, números e sublinhado
 * - Aceita também o formato `usuario.t.me`
 */
export class Telegram extends SocialAccount {
  static readonly slug = 'telegram' as const;
  static readonly displayName = 'Telegram';
  static readonly description = 'Usuário, grupo ou canal público do Telegram';
  static readonly prefix = 'https://t.me/';
  static readonly maxLength = 32;
  static readonly placeholder = 'seu_usuario';
  static readonly allowedHosts = Object.freeze([...hostsOf(['t.me', 'telegram.me']), 'telegram.dog']);
  static readonly urlPath = '/';
  static readonly usernameSubdomain = Object.freeze({ domain: 't.me', reserved: RESERVED_SUBDOMAINS });

  static isUsername(username: string): boolean {
    return /^[a-zA-Z0-9_]{5,32}$/.test(username);
  }
}

Object.freeze(Telegram);
