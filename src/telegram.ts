import { Social } from './social';

/**
 * Regras:
 * - entre 5 e 32 caracteres
 * - somente letras, números e sublinhado
 */
export class Telegram extends Social {
  static readonly placeholder = 'seu_usuario';
  static readonly description = 'Usuário, grupo ou canal público do Telegram';

  protected _usernameRegex: RegExp = /^[a-zA-Z0-9_]{5,32}$/;
  protected _urlRegex: RegExp = /^https:\/\/(www\.)?t\.me\/([a-zA-Z0-9_]{5,32})\/?$/;
  protected _urlBase: string = 'https://t.me/';

  constructor(input: string) {
    super(input);
    this.parseUsername();
  }
}
