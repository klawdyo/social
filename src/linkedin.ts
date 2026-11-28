import { hostsOf } from './lib/rules';
import { SocialAccount } from './lib/social-account';

/** Subdomínios por país do LinkedIn: códigos ISO 3166-1 alfa-2, mais `uk`. */
const COUNTRY_SUBDOMAINS = `
  ad ae af ag ai al am ao aq ar as at au aw ax az ba bb bd be bf bg bh bi
  bj bl bm bn bo bq br bs bt bv bw by bz ca cc cd cf cg ch ci ck cl cm cn
  co cr cu cv cw cx cy cz de dj dk dm do dz ec ee eg eh er es et fi fj fk
  fm fo fr ga gb gd ge gf gg gh gi gl gm gn gp gq gr gs gt gu gw gy hk hm
  hn hr ht hu id ie il im in io iq ir is it je jm jo jp ke kg kh ki km kn
  kp kr kw ky kz la lb lc li lk lr ls lt lu lv ly ma mc md me mf mg mh mk
  ml mm mn mo mp mq mr ms mt mu mv mw mx my mz na nc ne nf ng ni nl no np
  nr nu nz om pa pe pf pg ph pk pl pm pn pr ps pt pw py qa re ro rs ru rw
  sa sb sc sd se sg sh si sj sk sl sm sn so sr ss st sv sx sy sz tc td tf
  tg th tj tk tl tm tn to tr tt tv tw tz ua ug uk um us uy uz va vc ve vg
  vi vn vu wf ws ye yt za zm zw
`.trim().split(/\s+/);

/**
 * Regras:
 * - 3 a 100 caracteres: letras, números e hífen
 */
export class LinkedIn extends SocialAccount {
  static readonly slug = 'linkedin' as const;
  static readonly displayName = 'LinkedIn';
  static readonly description = 'Perfil pessoal do LinkedIn';
  static readonly prefix = 'https://linkedin.com/in/';
  static readonly maxLength = 100;
  static readonly placeholder = 'seu-usuario';
  static readonly allowedHosts = Object.freeze([
    ...hostsOf(['linkedin.com'], COUNTRY_SUBDOMAINS),
    ...hostsOf(['linkedin.com.br']),
  ]);
  static readonly urlPath = '/in/';

  static isUsername(username: string): boolean {
    return /^[a-zA-Z0-9-]{3,100}$/.test(username);
  }
}

Object.freeze(LinkedIn);
