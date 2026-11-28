import { hasValidDots, hostsOf } from './lib/rules';
import { SocialAccount } from './lib/social-account';

/**
 * Username do WhatsApp (não é o número de telefone).
 *
 * Regra provisória e conservadora: a Meta ainda não fechou a especificação.
 * Ela fica isolada neste arquivo.
 *
 * - 3 a 30 caracteres: letras minúsculas, números, ponto e sublinhado
 * - Pelo menos uma letra
 * - Ponto não pode abrir, fechar nem se repetir em sequência
 */
export class WhatsAppUsername extends SocialAccount {
  static readonly slug = 'whatsapp-username' as const;
  static readonly displayName = 'WhatsApp (usuário)';
  static readonly description = 'Nome de usuário do WhatsApp, sem número de telefone';
  /** Formato de link do WhatsApp para usernames. */
  static readonly prefix = 'https://wa.me/@';
  static readonly maxLength = 30;
  static readonly placeholder = 'seu.usuario';
  static readonly allowedHosts = hostsOf(['wa.me']);
  static readonly urlPath = '/@';

  static isUsername(username: string): boolean {
    return hasValidDots(username) && /^[a-z0-9._]{3,30}$/.test(username) && /[a-z]/.test(username);
  }
}

Object.freeze(WhatsAppUsername);
