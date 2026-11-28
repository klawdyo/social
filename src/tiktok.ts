import { hostsOf } from './lib/rules';
import { SocialAccount } from './lib/social-account';

/**
 * Regras:
 * - 2 a 24 caracteres: letras, números, ponto e sublinhado
 */
export class TikTok extends SocialAccount {
  static readonly slug = 'tiktok' as const;
  static readonly displayName = 'TikTok';
  static readonly description = 'Perfil do TikTok';
  static readonly prefix = 'https://tiktok.com/@';
  static readonly maxLength = 24;
  static readonly placeholder = 'seu.usuario';
  static readonly allowedHosts = hostsOf(['tiktok.com'], ['m']);
  static readonly urlPath = '/@';

  static isUsername(username: string): boolean {
    return /^[a-zA-Z0-9._]{2,24}$/.test(username);
  }
}

Object.freeze(TikTok);
