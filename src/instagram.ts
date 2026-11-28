import { hasValidDots, hostsOf } from './lib/rules';
import { SocialAccount } from './lib/social-account';

/**
 * Regras:
 * - 1 a 30 caracteres: letras, números, sublinhado e ponto
 * - Ponto não pode abrir, fechar nem se repetir em sequência
 */
export class Instagram extends SocialAccount {
  static readonly slug = 'instagram' as const;
  static readonly displayName = 'Instagram';
  static readonly description = 'Perfil do Instagram';
  static readonly prefix = 'https://instagram.com/';
  static readonly maxLength = 30;
  static readonly placeholder = 'seu.usuario';
  static readonly allowedHosts = Object.freeze([
    ...hostsOf(['instagram.com'], ['m']),
    ...hostsOf(['instagram.com.br', 'instagr.am']),
  ]);
  static readonly urlPath = '/';
  /** `ig.me` só leva a um usuário no formato `ig.me/m/usuario` (mensagem direta). */
  static readonly shortLinks = Object.freeze({ 'ig.me': '/m/' });

  static isUsername(username: string): boolean {
    return hasValidDots(username) && /^[\w.]+$/.test(username);
  }
}

Object.freeze(Instagram);
