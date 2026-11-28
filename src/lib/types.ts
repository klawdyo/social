import type { SocialAccount } from './social-account';

export type SocialSlug =
  | 'facebook'
  | 'instagram'
  | 'linkedin'
  | 'tiktok'
  | 'telegram'
  | 'threads'
  | 'x'
  | 'youtube-channel'
  | 'whatsapp-username';

export interface SocialNetworkDefinition<T extends SocialAccount = SocialAccount> {
  readonly slug: SocialSlug;
  readonly name: string;
  readonly description: string;
  readonly prefix: string;
  readonly maxLength: number;
  readonly placeholder?: string;
  /** Construtor do Value Object desta rede. */
  readonly vo: new (value: string) => T;
  readonly validate: (value: unknown) => boolean;
}
