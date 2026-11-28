import { hasValidDots, hostsOf } from './lib/rules';
import { SocialAccount } from './lib/social-account';

/**
 * Regras:
 * - 1 a 30 caracteres: letras, números, sublinhado e ponto
 * - Ponto não pode abrir, fechar nem se repetir em sequência
 * - `*.php` é recusado: `profile.php?id=…` não é um username
 */
export class Facebook extends SocialAccount {
  static readonly slug = 'facebook' as const;
  static readonly displayName = 'Facebook';
  static readonly description = 'Perfil ou página do Facebook';
  static readonly prefix = 'https://facebook.com/';
  static readonly maxLength = 30;
  static readonly placeholder = 'seu.usuario';
  static readonly allowedHosts = Object.freeze([
    ...hostsOf(
      ['facebook.com'],
      [
        'm', 'web', 'mbasic', 'touch', 'mobile',
        'pt-br', 'pt-pt', 'es-la', 'es-es', 'en-gb', 'fr-fr', 'fr-ca', 'de-de', 'it-it', 'nl-nl',
        'ru-ru', 'tr-tr', 'pl-pl', 'id-id', 'ja-jp', 'ko-kr', 'zh-cn', 'zh-tw', 'zh-hk', 'ar-ar',
      ],
    ),
    ...hostsOf(['fb.com', 'facebook.com.br']),
    'fb.me', // link curto de perfil
    'm.me', // Messenger
  ]);
  static readonly urlPath = '/';

  static isUsername(username: string): boolean {
    return hasValidDots(username) && /^[\w.]+$/.test(username) && !username.toLowerCase().endsWith('.php');
  }
}

Object.freeze(Facebook);
