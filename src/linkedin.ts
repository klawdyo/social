import { Social } from './social';

/**
 * Regras:
 * - entre 3 e 100 caracteres
 * - aceita letras, números e hífen
 */
export class LinkedIn extends Social {
  static readonly placeholder = 'seu-usuario';
  static readonly description = 'Perfil pessoal do LinkedIn';

  protected _usernameRegex: RegExp = /^[a-zA-Z0-9-]{3,100}$/;
  protected _urlRegex: RegExp = /^https:\/\/(www\.)?linkedin\.com\/in\/(.*)\/?$/;
  protected _urlBase: string = 'https://linkedin.com/in/';

  constructor(input: string) {
    super(input);
    this.parseUsername();
  }
}
