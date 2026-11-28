import { Facebook } from './facebook';
import { Instagram } from './instagram';
import type { SocialAccount, SocialAccountRules } from './lib/social-account';
import { SocialError } from './lib/social-error';
import type { SocialNetworkDefinition, SocialSlug } from './lib/types';
import { LinkedIn } from './linkedin';
import { Telegram } from './telegram';
import { Threads } from './threads';
import { TikTok } from './tiktok';
import { WhatsAppUsername } from './whatsapp-username';
import { X } from './x';
import { YoutubeChannel } from './youtube-channel';

type SocialAccountClass<T extends SocialAccount> = SocialAccountRules & {
  new (value: string): T;
  validate(value: unknown): boolean;
};

function defineNetwork<T extends SocialAccount>(vo: SocialAccountClass<T>): SocialNetworkDefinition<T> {
  return Object.freeze({
    slug: vo.slug,
    name: vo.displayName,
    description: vo.description,
    prefix: vo.prefix,
    maxLength: vo.maxLength,
    placeholder: vo.placeholder,
    vo,
    validate: (value: unknown) => vo.validate(value),
  });
}

/** Catálogo central das redes sociais: registra os Value Objects e delega a eles. */
export class Social {
  static readonly FACEBOOK = defineNetwork(Facebook);
  static readonly INSTAGRAM = defineNetwork(Instagram);
  static readonly LINKEDIN = defineNetwork(LinkedIn);
  static readonly TIKTOK = defineNetwork(TikTok);
  static readonly TELEGRAM = defineNetwork(Telegram);
  static readonly THREADS = defineNetwork(Threads);
  static readonly X = defineNetwork(X);
  static readonly YOUTUBE_CHANNEL = defineNetwork(YoutubeChannel);
  static readonly WHATSAPP_USERNAME = defineNetwork(WhatsAppUsername);

  /* v8 ignore next -- @preserve: existe só para impedir `new Social()` */
  private constructor() {}

  static all(): readonly SocialNetworkDefinition[] {
    return NETWORKS;
  }

  static slugs(): readonly SocialSlug[] {
    return SLUGS;
  }

  static fromSlug(slug: string): SocialNetworkDefinition | undefined {
    return BY_SLUG.get(slug);
  }

  static isValidSlug(slug: unknown): slug is SocialSlug {
    return typeof slug === 'string' && BY_SLUG.has(slug);
  }

  /** Aceita `Social.INSTAGRAM` ou `'instagram'`. Nunca lança exceção; fail-closed. */
  static validate(value: unknown, network: SocialNetworkDefinition | string): boolean {
    return resolve(network)?.validate(value) ?? false;
  }

  /** Retorna o Value Object validado e imutável, ou lança `SocialError`. */
  static create<T extends SocialAccount = SocialAccount>(
    value: string,
    network: SocialNetworkDefinition<T> | string,
  ): T {
    const definition = resolve(network);
    if (!definition) {
      throw new SocialError('Rede social desconhecida', typeof network === 'string' ? network : undefined);
    }
    return new definition.vo(value) as T;
  }
}

const NETWORKS: readonly SocialNetworkDefinition[] = Object.freeze([
  Social.FACEBOOK,
  Social.INSTAGRAM,
  Social.LINKEDIN,
  Social.TIKTOK,
  Social.TELEGRAM,
  Social.THREADS,
  Social.X,
  Social.YOUTUBE_CHANNEL,
  Social.WHATSAPP_USERNAME,
]);

const SLUGS: readonly SocialSlug[] = Object.freeze(NETWORKS.map((network) => network.slug));

const BY_SLUG: ReadonlyMap<string, SocialNetworkDefinition> = new Map(
  NETWORKS.map((network) => [network.slug, network]),
);

/**
 * Busca sempre a definição do catálogo pelo slug. Um objeto recebido de fora
 * nunca fornece regras, prefixo ou construtor próprios.
 */
function resolve(network: SocialNetworkDefinition<SocialAccount> | string): SocialNetworkDefinition | undefined {
  const slug: unknown = typeof network === 'string' ? network : network?.slug;
  return typeof slug === 'string' ? BY_SLUG.get(slug) : undefined;
}

Object.freeze(Social);
