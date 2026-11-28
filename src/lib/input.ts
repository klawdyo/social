/** Limite aplicado antes de qualquer RegExp ou `new URL()`. */
export const MAX_INPUT_LENGTH = 200;

/** Devolve a entrada sem espaços nas pontas, ou `undefined` se ela for inaceitável. */
export function sanitizeInput(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;

  const trimmed = value.trim();
  if (!trimmed || trimmed.length > MAX_INPUT_LENGTH) return undefined;

  for (let i = 0; i < trimmed.length; i++) {
    const code = trimmed.charCodeAt(i);
    if (code < 32 || code === 127) return undefined;
  }

  return /\s/.test(trimmed) ? undefined : trimmed;
}

/**
 * Devolve a entrada como URL completa, ou `undefined` se ela for um username.
 * Nenhum username tem `/`, então uma entrada com `/` é tratada como URL sem protocolo.
 */
export function asUrl(input: string, { usernameSubdomain }: UrlRules): string | undefined {
  if (input.includes('://') || /^https?:/i.test(input)) return input;

  // `usuario.t.me` não tem `/`, mas é um link.
  const isSubdomainLink =
    usernameSubdomain !== undefined && input.toLowerCase().endsWith(`.${usernameSubdomain.domain}`);
  if (!input.includes('/') && !isSubdomainLink) return undefined;
  // `https:////host` seria aceito por `new URL()`: recusamos o que começa com `/`.
  return input.startsWith('/') ? input : `https://${input}`;
}

export interface UrlRules {
  /** Lista fechada de hostnames em que o username vem depois de `urlPath`. */
  readonly allowedHosts: readonly string[];
  /** Trecho do caminho que antecede o username, como `/in/` ou `/@`. */
  readonly urlPath: string;
  /** Hostnames de links curtos cujo caminho é diferente de `urlPath`. */
  readonly shortLinks?: Readonly<Record<string, string>>;
  /** Formato em que o username é o subdomínio, como `usuario.t.me`. */
  readonly usernameSubdomain?: {
    readonly domain: string;
    /** Subdomínios usados pela própria rede, que não são usernames. */
    readonly reserved: readonly string[];
  };
}

/** Um único nível antes do domínio e nada no caminho. */
function extractFromSubdomain(
  { hostname, pathname }: URL,
  { usernameSubdomain }: UrlRules,
): string | undefined {
  if (!usernameSubdomain || pathname !== '/') return undefined;

  const suffix = `.${usernameSubdomain.domain}`;
  if (!hostname.endsWith(suffix)) return undefined;

  const label = hostname.slice(0, -suffix.length);
  return label.includes('.') || usernameSubdomain.reserved.includes(label) ? undefined : label;
}

/**
 * Extrai do caminho da URL o trecho que deve ser o username.
 * O trecho devolvido ainda precisa passar pela regra de username da rede.
 */
export function extractFromUrl(input: string, rules: UrlRules): string | undefined {
  // `new URL()` corrige `https:host` e converte `\` em `/`; recusamos em vez de reinterpretar.
  if (!/^https?:\/\//i.test(input) || input.includes('\\')) return undefined;

  let url: URL;
  try {
    url = new URL(input);
  } catch {
    return undefined;
  }

  // O protocolo já está restrito a http/https pela conferência acima.
  if (url.username || url.password || url.port) return undefined;

  const { allowedHosts, urlPath, shortLinks = {} } = rules;
  const { hostname, pathname } = url;

  let path: string;
  if (allowedHosts.includes(hostname)) path = urlPath;
  else if (Object.hasOwn(shortLinks, hostname)) path = shortLinks[hostname];
  else return extractFromSubdomain(url, rules);

  if (!pathname.startsWith(path)) return undefined;

  const rest = pathname.slice(path.length);
  return rest.endsWith('/') ? rest.slice(0, -1) : rest;
}
