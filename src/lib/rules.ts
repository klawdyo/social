/**
 * Lista fechada de hostnames: cada domínio, o seu `www.` e os subdomínios informados.
 * Nada é aceito por sufixo ou padrão.
 */
export function hostsOf(domains: readonly string[], subdomains: readonly string[] = []): readonly string[] {
  return Object.freeze(
    domains.flatMap((domain) => [domain, ...['www', ...subdomains].map((sub) => `${sub}.${domain}`)]),
  );
}

/** Sem ponto no início ou no fim e sem pontos seguidos. */
export function hasValidDots(username: string): boolean {
  return !username.startsWith('.') && !username.endsWith('.') && !username.includes('..');
}
