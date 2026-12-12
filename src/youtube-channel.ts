import { Social } from './social';

/**
 * Regras:
 * - entre 3 e 30 caracteres: letras, números, sublinhado, hífen e ponto
 * - começa com letra ou número
 * - não termina com ponto ou hífen
 * - não começa com sublinhado
 */
export class YoutubeChannel extends Social {
  static readonly placeholder = 'seu.canal';
  static readonly description = 'Canal do YouTube identificado por @handle';

  protected _usernameRegex: RegExp = /^[a-zA-Z0-9][a-zA-Z0-9._-]{1,28}[a-zA-Z0-9_]$/;
  protected _urlRegex: RegExp = /^https:\/\/(www\.)?youtube\.com\/@(.*)\/?$/;
  protected _urlBase: string = 'https://youtube.com/@';

  constructor(input: string) {
    super(input);
    this.parseUsername();
  }
}
