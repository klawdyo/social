export class SocialError extends Error {
  constructor(
    message: string,
    public readonly slug?: string,
  ) {
    super(message);
    this.name = 'SocialError';
  }
}
