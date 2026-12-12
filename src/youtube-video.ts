import { Social } from './social';
import { SocialError } from './social-error';

/**
 * Regras:
 * - 11 caracteres: letras, números, sublinhado e hífen (o ID do vídeo)
 *
 * A URL é analisada por uma única regex que captura o ID; o ID é validado e a
 * URL é normalizada para `https://www.youtube.com/watch?v=ID`.
 *
 * Fonte: https://regexr.com/5o3cm
 */
export class YoutubeVideo extends Social {
  static readonly placeholder = 'ID-do-video';
  static readonly description = 'Vídeo do YouTube identificado por ID';

  protected _usernameRegex: RegExp = /^[A-Za-z0-9_-]{11}$/;
  protected _urlRegex: RegExp =
    /^((?:https?:)?\/\/)?((?:www|m)\.)?((?:youtube\.com|youtu.be))(\/(?:[\w-]+\?v=|embed\/|v\/)?)(?<id>[\w-]+)(\S+)?$/i;
  protected _urlBase: string = 'https://www.youtube.com/watch?v=';

  get thumb(): string {
    return `https://i.ytimg.com/vi/${this.id}/mqdefault.jpg`;
  }

  get image(): string {
    return `https://i.ytimg.com/vi/${this.id}/maxresdefault.jpg`;
  }

  constructor(input: string) {
    super(input);
    this.parseUsername();
  }

  protected parseUsername(): void {
    const matchUrl = this._input.match(this._urlRegex);
    const id = matchUrl?.groups?.id || this._input;

    if (this._usernameRegex.test(id)) this._value = id;
    else throw new SocialError('Dados inválidos');

    Object.freeze(this);
  }
}
