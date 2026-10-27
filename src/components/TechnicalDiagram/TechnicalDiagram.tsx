import styles from './TechnicalDiagram.module.css'

type Id =
  | 'fiscal-problem-space'
  | 'zivvvo-layers'
  | 'clubstack-architecture'
  | 'crazy-eights-architecture'
  | 'stacked-architecture'
  | 'speed-roulette-architecture'

function Box({ x, y, w, h, title, sub, strong }: { x: number; y: number; w: number; h: number; title: string; sub?: string; strong?: boolean }) {
  return (
    <g className={strong ? 'd-box d-box--strong' : 'd-box'}>
      <rect x={x} y={y} width={w} height={h} />
      <text x={x + 10} y={y + 21} className="d-title">
        {title}
      </text>
      {sub && (
        <text x={x + 10} y={y + 38} className="d-sub">
          {sub}
        </text>
      )}
    </g>
  )
}

function Arrow({ d, dashed }: { d: string; dashed?: boolean }) {
  return <path d={d} className={dashed ? 'd-arrow d-arrow--dashed' : 'd-arrow'} markerEnd="url(#d-head)" />
}

const Head = () => (
  <defs>
    <marker id="d-head" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 0 L 10 5 L 0 10 z" className="d-head" />
    </marker>
  </defs>
)

/**
 * Original technical diagrams, drawn in blue pencil. Each carries a plain-text
 * description for screen readers and for anyone who prefers words.
 */
export function TechnicalDiagram({ id }: { id: Id }) {
  if (id === 'fiscal-problem-space') {
    return (
      <figure className={styles.fig}>
        <div className={styles.stamp}>The general problem</div>
        <div className={styles.scroll} tabIndex={0} role="region" aria-label="Diagram, scrollable on narrow screens">
          <svg viewBox="0 0 800 360" className={styles.svg} role="img" aria-labelledby="dg1-t dg1-d">
            <title id="dg1-t">Offline sales and fiscalisation: the problem space</title>
            <desc id="dg1-d">
              A sale is recorded locally first, then placed in an outbound queue. When a connection is available the queued
              transaction is submitted for fiscalisation and the acknowledgement is stored. Without a connection it stays
              queued and is retried. Each transaction carries one key so a retry cannot submit it twice. Local records are
              reconciled against acknowledgements.
            </desc>
            <Head />
            <Box x={10} y={40} w={140} h={52} title="Sale at the till" sub="basket, payment" />
            <Box x={190} y={40} w={150} h={52} title="Local record" sub="written first" strong />
            <Box x={380} y={40} w={140} h={52} title="Outbound queue" sub="one key per sale" />
            <Box x={560} y={40} w={150} h={52} title="Fiscal submission" sub="ZIMRA" />
            <Box x={560} y={170} w={150} h={52} title="Acknowledgement" sub="stored with the sale" />
            <Box x={190} y={270} w={330} h={52} title="Reconciliation" sub="local records against acknowledgements" strong />

            <Arrow d="M 150 66 H 188" />
            <Arrow d="M 340 66 H 378" />
            <Arrow d="M 520 66 H 558" />
            <Arrow d="M 635 92 V 168" />
            <Arrow d="M 450 92 C 450 150, 380 150, 380 118 C 380 104, 392 98, 404 94" dashed />
            <text x={300} y={150} className="d-note">
              no connection: stays queued, retried
            </text>
            <Arrow d="M 265 92 V 268" />
            <Arrow d="M 635 222 V 296 H 522" />
            <text x={645} y={124} className="d-note">
              same key,
            </text>
            <text x={645} y={139} className="d-note">
              submitted once
            </text>
            <text x={10} y={20} className="d-label">
              Fig. 2. Why offline business software is harder than it looks.
            </text>
          </svg>
        </div>
        <figcaption className={styles.caption}>
          Fig. 2. The general shape of the problem FiscalStack&rsquo;s products deal with: sales that must become
          valid fiscal documents even when the network is down. Each product sheet describes how that product
          answers it.
        </figcaption>
      </figure>
    )
  }

  if (id !== 'zivvvo-layers') {
    const diagram = {
      'clubstack-architecture': {
        title: 'ClubStack: one local club system, modular inside',
        description:
          'A terminal front end sends club operations to a modular .NET API, which uses PostgreSQL. Hardware is reached through adapters. The installation is on the club network and does not depend on a cloud service for core operation.',
        caption:
          'Fig. 4. ClubStack keeps business modules in one application and puts device-specific behaviour behind adapters. The boundary around the system is the club network, not a cloud dependency.',
        boxes: [
          { x: 16, y: 70, w: 205, h: 72, title: 'Terminal', sub: 'React · TypeScript · WebView2' },
          { x: 298, y: 70, w: 205, h: 72, title: 'Modular API', sub: '.NET 10 · shared transactions' },
          { x: 580, y: 70, w: 205, h: 72, title: 'Club database', sub: 'PostgreSQL · EF Core' },
          { x: 298, y: 164, w: 205, h: 54, title: 'Device adapters', sub: 'printer · drawer · scanner' },
        ],
        arrows: ['M 221 106 H 296', 'M 503 106 H 578', 'M 400 142 V 162'],
        note: 'One club network · core workflows local-first',
      },
      'crazy-eights-architecture': {
        title: 'Crazy Eights: private table, server-owned state',
        description:
          'The browser can play locally against AI. Online players use signed sessions to call a Node API, which checks turns and permissions, filters private hands, and stores shared game state in PostgreSQL.',
        caption:
          'Fig. 5. Solo play stays on the device. At an online table, the API is the authority: it validates actions and returns each player only their own hand.',
        boxes: [
          { x: 16, y: 76, w: 220, h: 76, title: 'Browser client', sub: 'local AI or online table' },
          { x: 290, y: 76, w: 220, h: 76, title: 'Game API', sub: 'session · rules · turn checks' },
          { x: 564, y: 76, w: 220, h: 76, title: 'PostgreSQL', sub: 'games · turns · private hands' },
        ],
        arrows: ['M 236 114 H 288', 'M 510 114 H 562', 'M 400 156 C 400 210, 126 210, 126 156'],
        note: 'Signed session + CSRF check · no browser database credentials',
      },
      'stacked-architecture': {
        title: 'STACKED: local play, server-backed shared records',
        description:
          'The browser runs the game and sends shared-score and wallet actions to a Node API. The API reads and writes a dedicated PostgreSQL database. A separate Paynow path is present but disabled until merchant credentials are configured.',
        caption:
          'Fig. 6. The game loop does not wait for the network. Scores, daily entries and wallet operations use the STACKED service; payment initiation is deliberately gated.',
        boxes: [
          { x: 16, y: 76, w: 220, h: 76, title: 'Browser game', sub: 'play · local progress' },
          { x: 290, y: 76, w: 220, h: 76, title: 'STACKED API', sub: 'scores · daily · wallet' },
          { x: 564, y: 76, w: 220, h: 76, title: 'PostgreSQL', sub: 'isolated game database' },
          { x: 310, y: 166, w: 180, h: 48, title: 'Paynow', sub: 'disabled until configured' },
        ],
        arrows: ['M 236 114 H 288', 'M 510 114 H 562', 'M 400 156 V 164'],
        note: 'Payment requests remain unavailable until merchant credentials are installed',
      },
      'speed-roulette-architecture': {
        title: 'Speed Roulette: timed play and shared records',
        description:
          'The browser measures reaction rounds and sends leaderboard, race, chat and room requests to a Node API. Shared records are stored in the dedicated Speed Roulette PostgreSQL database.',
        caption:
          'Fig. 7. Timing remains in the browser; the API handles shared game features and persists their records separately from the other game databases.',
        boxes: [
          { x: 16, y: 76, w: 220, h: 76, title: 'Browser games', sub: 'reaction · TypeRace' },
          { x: 290, y: 76, w: 220, h: 76, title: 'Speed API', sub: 'scores · rooms · chat' },
          { x: 564, y: 76, w: 220, h: 76, title: 'PostgreSQL', sub: 'separate game database' },
        ],
        arrows: ['M 236 114 H 288', 'M 510 114 H 562'],
        note: 'One game service and database · isolated from STACKED and Crazy Eights',
      },
    }[id]

    return (
      <figure className={styles.fig}>
        <div className={styles.stamp}>System drawing</div>
        <div className={styles.scroll} tabIndex={0} role="region" aria-label="System diagram, scrollable on narrow screens">
          <svg viewBox="0 0 800 260" className={styles.svg} role="img" aria-labelledby={`${id}-title ${id}-description`}>
            <title id={`${id}-title`}>{diagram.title}</title>
            <desc id={`${id}-description`}>{diagram.description}</desc>
            <Head />
            {diagram.boxes.map(({ x, y, w, h, title, sub }) => (
              <Box key={title} x={x} y={y} w={w} h={h} title={title} sub={sub} strong={title.includes('API')} />
            ))}
            {diagram.arrows.map((d) => (
              <Arrow key={d} d={d} dashed={d.includes('C 400 210')} />
            ))}
            <path d="M 14 226 H 786" className="d-zone" />
            <text x={20} y={248} className="d-note">
              {diagram.note}
            </text>
            <text x={14} y={34} className="d-label">
              {diagram.title}
            </text>
          </svg>
        </div>
        <figcaption className={styles.caption}>{diagram.caption}</figcaption>
      </figure>
    )
  }

  return (
    <figure className={styles.fig}>
      <div className={styles.stamp}>Where the parts run</div>
      <div className={styles.scroll} tabIndex={0} role="region" aria-label="Diagram, scrollable on narrow screens">
        <svg viewBox="0 0 800 300" className={styles.svg} role="img" aria-labelledby="dg2-t dg2-d">
          <title id="dg2-t">Zivvvo: where the parts run</title>
          <desc id="dg2-d">
            On the phone: the interface built with React and Tailwind CSS, application state in Zustand, and a local store
            in IndexedDB through Dexie, so practice works offline. On the server side: Supabase for authentication or
            synchronisation, and the AI tutor, which calls a language model from the server rather than from the browser.
          </desc>
          <Head />
          <rect x={10} y={30} width={430} height={250} className="d-zone" />
          <text x={22} y={52} className="d-label">
            On the phone (PWA)
          </text>
          <rect x={480} y={30} width={310} height={250} className="d-zone" />
          <text x={492} y={52} className="d-label">
            Server side
          </text>
          <Box x={30} y={70} w={390} h={52} title="Interface" sub="React, Tailwind CSS" />
          <Box x={30} y={140} w={180} h={52} title="State" sub="Zustand" />
          <Box x={240} y={140} w={180} h={52} title="Local store" sub="IndexedDB via Dexie" strong />
          <text x={30} y={226} className="d-note">
            Practice, progress and mistakes kept on the device,
          </text>
          <text x={30} y={242} className="d-note">
            so the study loop survives a lost connection.
          </text>
          <Box x={500} y={70} w={270} h={52} title="Supabase" sub="authentication / sync" />
          <Box x={500} y={160} w={270} h={52} title="AI tutor" sub="model called from the server" />
          <Arrow d="M 420 96 H 498" dashed />
          <Arrow d="M 420 120 C 460 140, 460 180, 498 186" dashed />
          <text x={442} y={88} className="d-note">
            online
          </text>
        </svg>
      </div>
      <figcaption className={styles.caption}>
        Fig. 3. Zivvvo&rsquo;s components, grouped by where they run. Arrows are dashed because they cross the
        network, which is exactly the part a learner on mobile data cannot count on.
      </figcaption>
    </figure>
  )
}
