import { Social } from './social';

/**
 * Username do WhatsApp (não é o número de telefone).
 *
 * Regra provisória e conservadora:
 * - entre 3 e 30 caracteres: letras minúsculas, números, ponto e sublinhado
 * - pelo menos uma letra
 * - ponto não pode abrir, fechar nem se repetir em sequência
 */
export class WhatsAppUsername extends Social {
  static readonly placeholder = 'seu.usuario';
  static readonly description = 'Nome de usuário do WhatsApp, sem número de telefone';

  protected _usernameRegex: RegExp = /^(?=.*[a-z])(?!.*\.\.)(?!.*\.$)[a-z0-9_][a-z0-9._]{2,29}$/;
  protected _urlRegex: RegExp = /^https:\/\/(www\.)?wa\.me\/@(.*)\/?$/;
  protected _urlBase: string = 'https://wa.me/@';

  constructor(input: string) {
    super(input);
    this.parseUsername();
  }
}
