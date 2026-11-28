import { hostsOf } from './lib/rules';
import { SocialAccount } from './lib/social-account';

/**
 * Regras:
 * - 1 a 15 caracteres: letras, números e sublinhado
 */
export class X extends SocialAccount {
  static readonly slug = 'x' as const;
  static readonly displayName = 'X';
  static readonly description = 'Perfil do X (antigo Twitter)';
  static readonly prefix = 'https://x.com/';
  static readonly maxLength = 15;
  static readonly placeholder = 'seu_usuario';
  static readonly allowedHosts = hostsOf(['x.com', 'twitter.com'], ['m', 'mobile']);
  static readonly urlPath = '/';

  static isUsername(username: string): boolean {
    return /^[a-zA-Z0-9_]{1,15}$/.test(username);
  }
}

Object.freeze(X);
