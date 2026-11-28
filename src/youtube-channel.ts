import { hostsOf } from './lib/rules';
import { SocialAccount } from './lib/social-account';

/**
 * Regras:
 * - 3 a 30 caracteres: letras, números, sublinhado, hífen e ponto
 * - Começa com letra ou número
 * - Não termina com ponto ou hífen
 * - Aparentemente o YouTube rejeita nomes com cara de domínio: `klawdyo.c` é
 *   aceito, `klawdyo.co` não. Essa regra não é aplicada aqui.
 *
 * Regex: https://regexr.com/869m5
 */
export class YoutubeChannel extends SocialAccount {
  static readonly slug = 'youtube-channel' as const;
  static readonly displayName = 'Canal do YouTube';
  static readonly description = 'Canal do YouTube identificado por @handle';
  static readonly prefix = 'https://youtube.com/@';
  static readonly maxLength = 30;
  static readonly placeholder = 'seu.canal';
  static readonly allowedHosts = Object.freeze([
    ...hostsOf(['youtube.com'], ['m', 'music', 'gaming']),
    ...hostsOf(['youtube.com.br']),
    // O YouTube usa `youtu.be` para vídeos; exigir `/@` impede que um vídeo vire canal.
    'youtu.be',
  ]);
  static readonly urlPath = '/@';

  static isUsername(username: string): boolean {
    return /^[a-zA-Z0-9][a-zA-Z0-9._-]{1,28}[a-zA-Z0-9_]$/.test(username);
  }
}

Object.freeze(YoutubeChannel);
