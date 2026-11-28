import { asUrl, extractFromUrl, sanitizeInput, type UrlRules } from './input';
import { SocialError } from './social-error';
import type { SocialSlug } from './types';

/** Metadados e regras que cada Value Object declara como membros estáticos. */
export interface SocialAccountRules extends UrlRules {
  readonly slug: SocialSlug;
  readonly displayName: string;
  readonly description: string;
  readonly prefix: string;
  readonly maxLength: number;
  readonly placeholder?: string;
  /** Regra do username já extraído. O tamanho máximo é conferido antes. */
  isUsername(username: string): boolean;
}

function extractAndValidate(value: unknown, rules: SocialAccountRules): string | undefined {
  const input = sanitizeInput(value);
  if (input === undefined) return undefined;

  const url = asUrl(input, rules);
  const username = url ? extractFromUrl(url, rules) : input.replace(/^@/, '');

  if (!username || username.length > rules.maxLength) return undefined;
  return rules.isUsername(username) ? username : undefined;
}

/**
 * Value Object de uma conta em rede social: imutável, validado no construtor e
 * com identidade por valor. A proteção contra ReDoS e URL spoofing fica aqui.
 */
export abstract class SocialAccount {
  readonly username: string;
  readonly url: string;

  constructor(rawValue: string) {
    const rules = new.target as unknown as SocialAccountRules;
    const username = extractAndValidate(rawValue, rules);
    if (username === undefined) throw new SocialError('Dados inválidos', rules.slug);

    this.username = username;
    this.url = `${rules.prefix}${username}`;
    Object.freeze(this);
  }

  /** Nunca lança exceção; fail-closed. */
  static validate(this: SocialAccountRules, value: unknown): boolean {
    return extractAndValidate(value, this) !== undefined;
  }

  private get rules(): SocialAccountRules {
    return this.constructor as unknown as SocialAccountRules;
  }

  get slug(): SocialSlug {
    return this.rules.slug;
  }

  get prefix(): string {
    return this.rules.prefix;
  }

  /** Mantido por compatibilidade com a versão `0.x`; equivale a `url`. */
  getUrl(): string {
    return this.url;
  }

  toString(): string {
    return this.username;
  }

  equals(other: unknown): boolean {
    return other instanceof SocialAccount && other.slug === this.slug && other.username === this.username;
  }

  toJSON() {
    return { slug: this.slug, username: this.username, url: this.url };
  }
}
