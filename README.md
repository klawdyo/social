# @klawdyo/social

Validação e normalização de usernames e URLs de redes sociais.

- **Zero dependências de produção**
- **Value Objects** imutáveis, validados no construtor e comparados por valor
- **Catálogo central** (`Social`) com metadados para gerar formulários e links
- **Seguro contra ReDoS e URL spoofing**
- ESM e CommonJS, com tipos TypeScript

```bash
npm install @klawdyo/social
```

## Uso

### Value Object

Todas as redes aceitam `usuario`, `@usuario` ou a URL do perfil, com ou sem `https://`.

```ts
import { Instagram } from '@klawdyo/social';

const account = new Instagram('https://instagram.com/klawdyo/');

account.username; // 'klawdyo'
account.url; // 'https://instagram.com/klawdyo'
account.slug; // 'instagram'
account.toString(); // 'klawdyo'
account.equals(new Instagram('klawdyo')); // true
JSON.stringify(account); // '{"slug":"instagram","username":"klawdyo","url":"https://instagram.com/klawdyo"}'

Instagram.validate('klawdyo'); // true, sem lançar exceção
new Instagram('inválido!'); // lança SocialError
```

### Catálogo `Social`

Útil quando a rede só é conhecida em tempo de execução (DTOs, formulários, banco de dados).

```ts
import { Social } from '@klawdyo/social';

Social.validate('klawdyo', Social.INSTAGRAM); // true
Social.validate('https://instagram.com/klawdyo', 'instagram'); // true
Social.validate('https://instagram.com.evil.com/klawdyo', Social.INSTAGRAM); // false
Social.validate('klawdyo', 'rede-desconhecida'); // false

Social.create('klawdyo', Social.INSTAGRAM); // instância de Instagram
Social.create('klawdyo', 'instagram').url; // 'https://instagram.com/klawdyo'
```

| Membro | O que faz |
|---|---|
| `Social.all()` | Todas as definições (lista congelada) |
| `Social.slugs()` | Todos os slugs |
| `Social.fromSlug(slug)` | A definição, ou `undefined` |
| `Social.isValidSlug(slug)` | *Type guard* para `SocialSlug` |
| `Social.validate(value, network)` | `boolean`; nunca lança exceção |
| `Social.create(value, network)` | O Value Object, ou lança `SocialError` |

`network` pode ser a definição (`Social.INSTAGRAM`) ou o slug (`'instagram'`).

Cada definição expõe `slug`, `name`, `description`, `prefix`, `maxLength`, `placeholder`, `vo` (o construtor) e `validate`. O catálogo não traz ícones: associe-os na sua interface pelo `slug`.

```ts
const options = Social.all().map(({ slug, name, placeholder, maxLength }) => ({
  value: slug,
  label: name,
  placeholder,
  maxLength, // tamanho do username; um campo que aceite URL precisa de mais espaço
}));
```

## Redes suportadas

| Classe | Slug | Link gerado | Regra do username |
|---|---|---|---|
| `Facebook` | `facebook` | `https://facebook.com/…` | 1–30: letras, números, `_` e `.`; sem ponto nas pontas ou repetido; não termina em `.php` |
| `Instagram` | `instagram` | `https://instagram.com/…` | 1–30: letras, números, `_` e `.`; sem ponto nas pontas ou repetido |
| `LinkedIn` | `linkedin` | `https://linkedin.com/in/…` | 3–100: letras, números e `-` |
| `TikTok` | `tiktok` | `https://tiktok.com/@…` | 2–24: letras, números, `_` e `.` |
| `Telegram` | `telegram` | `https://t.me/…` | 5–32: letras, números e `_` |
| `Threads` | `threads` | `https://threads.net/@…` | 1–30: letras, números, `_` e `.` |
| `X` | `x` | `https://x.com/…` | 1–15: letras, números e `_` |
| `YoutubeChannel` | `youtube-channel` | `https://youtube.com/@…` | 3–30: letras, números, `_`, `-` e `.`; começa com letra ou número; não termina em `.` ou `-` |
| `WhatsAppUsername` | `whatsapp-username` | `https://wa.me/@…` | 3–30: minúsculas, números, `_` e `.`; ao menos uma letra; sem ponto nas pontas ou repetido |

`LinkedIn` e `TikTok` também são exportados como `Linkedin` e `Tiktok`.

Ressalvas:

- **WhatsApp:** é o nome de usuário, não o telefone (`wa.me/5584…` é recusado). Na URL, o formato é `wa.me/@usuario`. A regra do username é **provisória** até a Meta fechar a especificação.
- **YouTube:** apenas canais no formato `/@handle`. O endereço antigo `/user/nome` não é suportado.

Telefone e e-mail estão fora do escopo deste pacote; use o [`validation-br`](https://www.npmjs.com/package/validation-br).

## URLs aceitas e link padrão

A entrada é ampla, mas o link gerado (`url` e `getUrl()`) tem um formato só, montado com o prefixo da tabela acima.

```ts
new X('@klawdyo').url; // 'https://x.com/klawdyo'
new X('https://www.twitter.com/klawdyo?s=20').url; // 'https://x.com/klawdyo'
new Facebook('fb.me/klawdyo').url; // 'https://facebook.com/klawdyo'
new LinkedIn('br.linkedin.com/in/klawdyo/').url; // 'https://linkedin.com/in/klawdyo'
new WhatsAppUsername('wa.me/@klawdyo').url; // 'https://wa.me/@klawdyo'
```

Uma entrada com `/` é lida como URL; sem `/`, como username. Por isso `instagram.com` sozinho é um username. A exceção é o Telegram, em que `usuario.t.me` é um link.

Além do domínio principal e do `www.`:

| Rede | Também aceita |
|---|---|
| Facebook | `m.`, `web.`, `mbasic.`, `touch.`, `mobile.` e subdomínios de idioma (como `pt-br.`) em `facebook.com`; `fb.com`, `facebook.com.br`, `fb.me` e `m.me` (Messenger) |
| Instagram | `m.instagram.com`, `instagram.com.br`, `instagr.am` e `ig.me/m/usuario` |
| LinkedIn | subdomínios de país (como `br.` e `pt.`) e `linkedin.com.br` |
| TikTok | `m.tiktok.com` |
| Telegram | `telegram.me`, `telegram.dog` e `usuario.t.me` |
| Threads | `threads.com` |
| X | `twitter.com`; `m.` e `mobile.` nos dois domínios |
| YouTube | `m.`, `music.` e `gaming.youtube.com`; `youtube.com.br`; `youtu.be/@canal` |
| WhatsApp | apenas `wa.me` |

Cada VO expõe a lista em `allowedHosts`, por exemplo `X.allowedHosts`.

Cuidados:

- **`youtu.be`:** o próprio YouTube usa esse domínio para vídeos e não abre canais por ele. Com `/@`, a intenção é clara, e o link gerado aponta para `youtube.com`. Links de vídeo são recusados.
- **`fb.me`:** o Facebook também pode usar o domínio em links curtos de outros conteúdos. O pacote não tem como diferenciá-los de um nome de perfil, porque não acessa a rede.
- **`usuario.t.me`:** vale um único subdomínio, sem nada no caminho. Os subdomínios que o Telegram [reserva para funções](https://core.telegram.org/api/links), como `joinchat` e `share`, são recusados. O username sai em minúsculas, porque domínios não diferenciam maiúsculas.
- **Encurtadores por código**, como `lnkd.in`, `t.co` e `vm.tiktok.com`, são recusados: o código não revela o usuário.

## Segurança

Toda entrada passa pelas mesmas conferências, e qualquer dúvida resulta em recusa:

1. Precisa ser uma `string`. Depois do `trim()`, não pode estar vazia nem passar de 200 caracteres (`MAX_INPUT_LENGTH`). Isso é verificado **antes** de qualquer expressão regular ou `new URL()`.
2. Caracteres de controle e espaços internos são recusados.
3. URLs são lidas com `new URL()`. Só valem `http` e `https`; sem protocolo, assume-se `https://`.
4. O hostname precisa estar na lista fechada da rede. Nada é aceito por sufixo ou padrão: `evil.facebook.com` e `instagram.com.evil.com` são recusados. A única exceção é `usuario.t.me`, em que o subdomínio é o próprio username e passa pela mesma validação.
5. Credenciais, porta explícita, `\` e segmentos extras no caminho são recusados. *Query string* e fragmento são descartados.
6. O link é sempre remontado a partir do prefixo fixo e do username validado; a URL recebida nunca é repassada.

## Erros

```ts
import { Social, SocialError } from '@klawdyo/social';

try {
  Social.create('a b', 'instagram');
} catch (error) {
  if (error instanceof SocialError) {
    error.message; // 'Dados inválidos'
    error.slug; // 'instagram'
  }
}
```

## Exemplo com `class-validator` (NestJS)

O pacote não depende do `class-validator`; o decorator fica na sua aplicação.

```ts
import { ValidateBy, ValidationOptions } from 'class-validator';
import { Social, SocialSlug } from '@klawdyo/social';

export function IsSocial(network: SocialSlug, options?: ValidationOptions): PropertyDecorator {
  return ValidateBy(
    {
      name: 'isSocial',
      validator: {
        validate: (value) => Social.validate(value, network),
        defaultMessage: () => `$property não é uma conta válida de ${network}`,
      },
    },
    options,
  );
}
```

## Migrando da versão `0.x`

- `new Instagram(…)`, `toString()` e `getUrl()` continuam funcionando (`url` é a forma preferida).
- Os erros agora são `SocialError`, que estende `Error`.
- As instâncias são congeladas.
- A antiga classe base `Social` foi substituída por `SocialAccount`; `Social` agora é o catálogo.
- A validação de URL ficou mais rígida em alguns pontos e passou a aceitar `http://`, *query string* e `/` no final.

## Desenvolvimento

Requer Node.js 22.18+ ou 24.11+.

```bash
npm install
npm test          # Vitest com cobertura (mínimo de 100%)
npm run typecheck # TypeScript
npm run test:smoke # instala o pacote gerado e compara require e import (exige o dist/)
npm run build     # tipos, testes, empacotamento com tsdown e teste de fumaça
```

A cada push ou pull request para a `main`, o GitHub Actions roda `npm run build` no Linux e no Windows, com Node.js 22, 24 e 26.

O `tsdown` gera o `dist/` e mantém `main`, `module`, `types` e `exports` no `package.json`. O build falha se o `publint` ou o `attw` apontarem erro no pacote.

## Licença

[0BSD](LICENSE): use, copie, modifique e distribua para qualquer fim, sem precisar dar crédito.
