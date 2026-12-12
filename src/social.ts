import { SocialError } from './social-error';

/**
 * Classe base dos Value Objects de rede social.
 *
 * Cada classe filha declara as regexes e a URL do prefixo; esta base extrai o
 * valor (username/ID) a partir da entrada e expõe `id`, `value`, `url` e
 * `toString()`.
 */
export abstract class Social {
  protected abstract _usernameRegex: RegExp;
  protected abstract _urlRegex: RegExp;
  protected abstract _urlBase: string;

  protected _value?: string;

  constructor(protected _input: string) {}

  get id(): string {
    return this._value!;
  }

  get value(): string {
    return this._value!;
  }

  get url(): string {
    return `${this._urlBase}${this._value}`;
  }

  toString(): string {
    return this._value!;
  }

  protected parseUsername(): void {
    const matchUrl = this._input.match(this._urlRegex);
    const username = matchUrl?.at(2) || this._input;

    if (this._usernameRegex.test(username)) this._value = username;
    else throw new SocialError('Dados inválidos');

    Object.freeze(this);
  }
}
