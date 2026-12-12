# @klawdyo/social

Validação e normalização de usernames e URLs de redes sociais.

- **Zero dependências de produção**
- **Value Objects** validados no construtor e imutáveis
- **Seguro e simples**: cada rede declara uma regex, e a base extrai e valida o valor
- ESM e CommonJS, com tipos TypeScript

```bash
npm install @klawdyo/social
```

## Uso

Todas as redes aceitam `usuario` ou a URL do perfil (com `https://`). O valor é extraído,
validado e normalizado:

```ts
import { Facebook } from '@klawdyo/social';

const account = new Facebook('https://www.facebook.com/klawdyo');

account.id;         // 'klawdyo'
account.value;      // 'klawdyo'
account.url;        // 'https://facebook.com/klawdyo'
account.toString(); // 'klawdyo'

new Facebook('inválido!'); // lança SocialError
```

Cada Value Object expõe `id`, `value`, `url` e `toString()`. `id`/`value`/`toString()` são o
identificador (username/ID); apenas `url` retorna a URL normalizada.

## Como funciona

A classe base `Social` faz o trabalho: no construtor, extrai o valor a partir das regexes
declaradas pela classe filha, valida e congela a instância.

```ts
import { Social } from '@klawdyo/social';

export class Instagram extends Social {
  static readonly placeholder = 'seu.usuario';
  static readonly description = 'Perfil do Instagram';

  protected _usernameRegex = /^(?!.*\.\.)(?!.*\.$)[^\W][\w.]{0,29}$/;
  protected _urlRegex = /^https:\/\/(www\.)?instagram\.com\/([^/]+)$/;
  protected _urlBase = 'https://instagram.com/';
}
```

Cada classe filha só declara as regexes, a URL do prefixo, o `placeholder` e a `description`.

## Redes suportadas

| Classe | Link gerado | Regra do username |
|---|---|---|
| `Facebook` | `https://facebook.com/…` | 1–30: letras, números, `_` e `.`; sem ponto nas pontas ou repetido |
| `Instagram` | `https://instagram.com/…` | 1–30: letras, números, `_` e `.`; sem ponto nas pontas ou repetido |
| `LinkedIn` | `https://linkedin.com/in/…` | 3–100: letras, números e `-` |
| `TikTok` | `https://tiktok.com/@…` | 2–24: letras, números, `_` e `.` |
| `Telegram` | `https://t.me/…` | 5–32: letras, números e `_` |
| `Threads` | `https://threads.net/@…` | 1–30: letras, números, `_` e `.` |
| `Twitch` | `https://twitch.tv/…` | 4–25: letras, números e `_`; começa com letra ou número |
| `X` | `https://x.com/…` | 1–15: letras, números e `_` |
| `YoutubeChannel` | `https://youtube.com/@…` | 3–30: letras, números, `_`, `-` e `.`; começa com letra ou número; não termina em `.` ou `-` |
| `WhatsAppUsername` | `https://wa.me/@…` | 3–30: minúsculas, números, `_` e `.`; ao menos uma letra; sem ponto nas pontas ou repetido |

`LinkedIn` e `TikTok` também são exportados como `Linkedin` e `Tiktok`.

Ressalvas:

- **WhatsApp:** é o nome de usuário, não o telefone. Na URL, o formato é `wa.me/@usuario`. A regra é **provisória** até a Meta fechar a especificação.
- **YouTube:** canais no formato `/@handle` (`YoutubeChannel`) e vídeos (`YoutubeVideo`). O endereço antigo `/user/nome` não é suportado.

### Vídeos do YouTube

`YoutubeVideo` valida a URL de um vídeo e a normaliza para `https://www.youtube.com/watch?v=ID`.
Além de `id`, `value`, `url` e `toString()`, expõe `thumb` e `image`.

```ts
import { YoutubeVideo } from '@klawdyo/social';

const video = new YoutubeVideo('https://youtu.be/abcde-12345?t=120');

video.id;    // 'abcde-12345'
video.url;   // 'https://www.youtube.com/watch?v=abcde-12345'
video.thumb; // 'https://i.ytimg.com/vi/abcde-12345/mqdefault.jpg'
video.image; // 'https://i.ytimg.com/vi/abcde-12345/maxresdefault.jpg'

new YoutubeVideo('https://vimeo.com/123'); // lança SocialError
```

Formatos aceitos (com ou sem `http://`/`https://`):

- `youtube.com/watch?v=ID`
- `youtube.com/<canal>?v=ID`
- `youtube.com/v/ID`
- `youtube.com/embed/ID`
- `youtu.be/ID`

## Erros

```ts
import { SocialError } from '@klawdyo/social';

try {
  new Facebook('a b');
} catch (error) {
  if (error instanceof SocialError) {
    error.name; // 'SocialError'
  }
}
```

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

## Licença

[0BSD](LICENSE): use, copie, modifique e distribua para qualquer fim, sem precisar dar crédito.
