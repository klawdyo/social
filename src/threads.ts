import { hostsOf } from './lib/rules';
import { SocialAccount } from './lib/social-account';

/**
 * Regras:
 * - 1 a 30 caracteres: letras, números, ponto e sublinhado
 */
export class Threads extends SocialAccount {
  static readonly slug = 'threads' as const;
  static readonly displayName = 'Threads';
  static readonly description = 'Perfil do Threads';
  static readonly prefix = 'https://threads.net/@';
  static readonly maxLength = 30;
  static readonly placeholder = 'seu.usuario';
  static readonly allowedHosts = hostsOf(['threads.net', 'threads.com']);
  static readonly urlPath = '/@';

  static isUsername(username: string): boolean {
    return /^[a-zA-Z0-9._]{1,30}$/.test(username);
  }
}

Object.freeze(Threads);
