/**
 * Where things live on the internet, in one place.
 *
 * The portfolio now lives at timire.co.zw. STACKED and Reaction Speed Roulette
 * are served from its /stacked and /speed-roulette routes; other experiments
 * remain at their current addresses until they are moved.
 * See docs/DOMAIN_MOVE.md.
 */
export const places = {
  blog: 'https://rumblings-of-a-fool.blogspot.com',
  stacked: 'https://timire.co.zw/stacked',
  speedRoulette: 'https://timire.co.zw/speed-roulette',
  typeRace: 'https://reaction-speed-roulette.vercel.app/race.html',
  crazyEights: 'https://timire.co.zw/crazy-eights',
  // Lower case: the capitalised address falls through to this site.
  kombiEmpire: 'https://timire.co.zw/kombi-empire/',
  portfolio: 'https://timire.co.zw/',
  interrogation: 'https://timiretimzzy.github.io/interrogation/',
  teeCo: 'https://www.teeandco.co.zw/',
  supporta: 'https://supporta.co.zw/',

  // Products and sites that stay on their own domains
  fiscalstackZw: 'https://www.fiscalstack.co.zw/',
  fiscalstackLs: 'https://fiscalstack.co.ls/',
  zivvvo: 'https://zivvvo.co.zw/',
  edustack: 'https://edustack.co.zw/',
  chaosCup: 'https://chaoscup.co.zw/',
} as const
