import { Social } from './social';

/**
 * Regras:
 * - entre 4 e 25 caracteres
 * - somente letras, números e sublinhado
 * - começa com letra ou número (não pode começar com `_`)
 */
export class Twitch extends Social {
  static readonly placeholder = 'seu_canal';
  static readonly description = 'Canal do Twitch';

  protected _usernameRegex: RegExp = /^[a-zA-Z0-9][a-zA-Z0-9_]{3,24}$/;
  protected _urlRegex: RegExp = /^https:\/\/(www\.)?twitch\.tv\/([a-zA-Z0-9][a-zA-Z0-9_]{3,24})\/?$/;
  protected _urlBase: string = 'https://twitch.tv/';

  constructor(input: string) {
    super(input);
    this.parseUsername();
  }
}
