import type { Project } from '../../data/types'
import styles from './ProjectArtwork.module.css'

type Props = {
  project: Pick<Project, 'slug' | 'name' | 'item' | 'accent'>
  variant?: 'mark' | 'plate'
}

export function EditorialGlyph({ kind }: { kind: 'essay' | 'technical' | 'research-summary' | 'site-note' }) {
  return (
    <span className={styles.editorial} aria-hidden="true" data-kind={kind}>
      <svg viewBox="0 0 64 64" focusable="false">
        <rect x="4" y="4" width="56" height="56" />
        {kind === 'essay' && <path d="M32 17c-8-5-15-5-22-2v29c7-3 14-3 22 2 8-5 15-5 22-2V15c-7-3-14-3-22 2Zm0 0v29M16 23h10m-10 7h10m12-7h10m-10 7h10" />}
        {kind === 'technical' && <path d="M14 18h36v28H14zM21 25h8v8h-8zm14 0h8v8h-8zm-8 7 8 8m4-8-8 8m-14 3h28" />}
        {kind === 'research-summary' && <path d="M14 48h36M19 44V32h8v12m5 0V22h8v22m5 0V15h5v29M16 24l12-8 10 5 13-9" />}
        {kind === 'site-note' && <path d="M17 13h22l9 9v29H17zM39 13v10h9M23 32h19m-19 7h19m-19 7h12" />}
      </svg>
    </span>
  )
}

function Drawing({ slug }: { slug: string }) {
  switch (slug) {
    case 'fiscalstack':
    case 'fiscalstack-engine':
    case 'fiscalstack-integrations':
      return (
        <g className={styles.ink}>
          <path d="M75 132h72m58 0h70m58 0h72M176 93v-25m0 103v30m52-69v-28m54 28v28m52-28v-28" />
          <rect x="36" y="106" width="70" height="52" rx="2" />
          <rect x="147" y="106" width="58" height="52" rx="2" />
          <rect x="263" y="106" width="58" height="52" rx="2" />
          <rect x="374" y="106" width="70" height="52" rx="2" />
          <path d="M47 120h48m-48 12h35m-35 12h42m112-30h-29m29 12h-29m29 12h-29m128-24h-29m29 12h-29m29 12h-29m122-24h-46m46 12h-36m-240-67h66m-33 0v24m0 109v26m-32 0h64m52-69h54m-27-27v54m27 0h54" />
          <circle cx="176" cy="68" r="7" />
          <circle cx="176" cy="191" r="7" />
          <circle cx="228" cy="132" r="5" />
          <circle cx="282" cy="132" r="5" />
          <circle cx="336" cy="132" r="5" />
        </g>
      )
    case 'fiscalstack-retail':
    case 'fiscalstack-fieldpos':
    case 'fiscalstack-web':
      return (
        <g className={styles.ink}>
          <path d="M99 62h218v119H99z" />
          <path d="M120 82h175v72H120zM167 181v20m80-20v20m-104 0h128" />
          <rect x="134" y="96" width="54" height="43" />
          <path d="M143 127h35m-35-9h35m-35-9h22m62 30 18-21 17 13 24-28" />
          <path d="M341 86h55v103h-55z" />
          <path d="M350 102h37m-37 12h37m-37 12h25m-25 34h37m-27 17h17" />
          <circle cx="368" cy="176" r="2" />
        </g>
      )
    case 'fiscalstack-restaurant':
      return (
        <g className={styles.ink}>
          <circle cx="239" cy="129" r="77" />
          <circle cx="239" cy="129" r="58" />
          <path d="M100 61v63m-17-63v36c0 14 9 23 17 23s17-9 17-23V61m-17 63v78m241-141v79m-13-79c-10 15-15 33-15 49 0 17 9 29 28 30V61" />
          <path d="M206 129h66m-33-33v66" />
        </g>
      )
    case 'fiscalstack-lesotho':
      return (
        <g className={styles.ink}>
          <path d="m49 178 98-88 58 51 77-69 145 106H49Z" />
          <path d="m89 178 58-52 34 31 52-47 93 68m-248 21h304" />
          <path d="M199 77h80v112h-80zM214 94h50m-50 13h50m-50 13h33m-33 34h50m-38 17h26" />
          <circle cx="239" cy="142" r="9" />
        </g>
      )
    case 'zivvvo':
      return (
        <g className={styles.ink}>
          <path d="M84 178h313M114 178l22-78 22 78m-28-38h12m83 38V97a58 58 0 0 1 116 0v81" />
          <path d="M270 96h55m-50 15h45m-40 15h35M194 158l30-44 30 44h-60Z" />
          <circle cx="273" cy="164" r="20" />
          <path d="M273 148v20m0 8v1m-15-13h30" />
        </g>
      )
    case 'clubstack':
      return (
        <g className={styles.ink}>
          <path d="M101 68h247l34 34v118H101z" />
          <path d="M348 68v37h34M119 91h112v76H119zM246 93h112m-112 17h92m-92 17h105m-105 17h72m-241 47h228" />
          <circle cx="144" cy="129" r="17" />
          <path d="M133 133h22m-18-8h14" />
          <circle cx="276" cy="194" r="5" />
          <circle cx="295" cy="194" r="5" />
          <circle cx="314" cy="194" r="5" />
        </g>
      )
    case 'edustack':
      return (
        <g className={styles.ink}>
          <path d="M71 83c54-21 111-17 168 12v112c-57-29-114-33-168-12V83Zm338 0c-54-21-111-17-170 12v112c59-29 116-33 170-12V83Z" />
          <path d="M239 95v112M94 111c40-10 78-7 116 9m-116 14c40-10 78-7 116 9m-116 14c40-10 78-7 116 9m114-46c40-16 78-19 116-9m-116 32c40-16 78-19 116-9m-116 32c40-16 78-19 116-9" />
          <path d="m329 49 13 7-46 83-16 8 3-18 46-80Z" />
        </g>
      )
    case 'supporta':
      return (
        <g className={styles.ink}>
          <path d="M240 198s-86-49-86-103c0-25 18-43 42-43 20 0 35 12 44 29 9-17 24-29 44-29 24 0 42 18 42 43 0 54-86 103-86 103Z" />
          <path d="M79 188h67m188 0h67M112 167v40m256-40v40M125 188l27-23m204 0 27 23" />
          <circle cx="240" cy="130" r="14" />
          <path d="M240 117v26m-13-13h26" />
        </g>
      )
    case 'chaos-verify':
      return (
        <g className={styles.ink}>
          <path d="m240 44 111 42v73c0 51-47 88-111 115-64-27-111-64-111-115V86l111-42Z" />
          <path d="m183 139 39 38 76-82" />
          <path d="M152 90h-28m232 0h-28M240 44V24" />
          <circle cx="124" cy="90" r="5" />
          <circle cx="356" cy="90" r="5" />
        </g>
      )
    case 'cricket-odi-prediction':
      return (
        <g className={styles.ink}>
          <circle cx="240" cy="130" r="83" />
          <path d="M184 66c42 38 70 82 112 128m-128-99c44 38 74 84 119 130m-91-174c41 39 70 82 111 123" />
          <path d="m222 49 11 8m-31 6 11 8m48 5 11 8m-31 6 11 8m48 5 11 8m-31 6 11 8m-31 6 11 8m-31 6 11 8m-31 6 11 8m-31 6 11 8" />
          <path d="M73 198h75m184 0h75" />
        </g>
      )
    case 'stacked':
      return (
        <g className={styles.ink}>
          <path d="m111 181 35-20 89 13-34 22-90-15Zm69-43 35-20 91 14-35 22-91-16Zm65-42 35-20 89 14-34 22-90-16Z" />
          <path d="m146 161 2-49m87 62 2-48m-57 12 2-48m91 15 1-49m-56 58 2-49m88 62 1-48" />
          <path d="m121 186 79 14 34-22m-14-26 80 13 34-22m-77-64 78 13 34-22" />
        </g>
      )
    case 'speed-roulette':
      return (
        <g className={styles.ink}>
          <circle cx="240" cy="128" r="92" />
          <circle cx="240" cy="128" r="69" />
          <circle cx="240" cy="128" r="17" />
          <path d="M240 36v75m65-65-47 63m81 19h-82m48 65-48-47m-17 74v-83m-65 56 48-47m-74-18h74m-48-65 48 63" />
          <path d="m330 57 19-17m-4 32 22-2" />
          <circle cx="349" cy="42" r="8" />
        </g>
      )
    case 'typerace':
      return (
        <g className={styles.ink}>
          <path d="M74 81h292v117H74z" />
          <path d="M91 98h34v25H91zm47 0h34v25h-34zm47 0h34v25h-34zm47 0h34v25h-34zm47 0h34v25h-34zm47 0h24v25h-24zM91 135h34v25H91zm47 0h34v25h-34zm47 0h34v25h-34zm47 0h34v25h-34zm47 0h34v25h-34zm47 0h24v25h-24z" />
          <path d="M156 181h130m-130 0 22-22h77l31 22m-111 0-13 13h113l-10-13m-83-22h52" />
          <circle cx="184" cy="194" r="8" />
          <circle cx="266" cy="194" r="8" />
          <path d="M180 169v-13h38v13" />
        </g>
      )
    case 'brain-bunchy':
      return (
        <g className={styles.ink}>
          <path d="M236 62c-34-36-80-9-75 24-34-4-54 32-35 58-23 27-4 66 28 66 8 35 51 45 76 17m10-165c34-36 80-9 75 24 34-4 54 32 35 58 23 27 4 66-28 66-8 35-51 45-76 17V62Z" />
          <path d="M181 84c28 4 36 21 29 42m-76 18c26-3 42 7 45 28m-25 36c21-10 39-5 50 12m76-136c-28 4-36 21-29 42m76 18c-26-3-42 7-45 28m25 36c-21-10-39-5-50 12m-12-132v144" />
        </g>
      )
    case 'chaos-cup':
      return (
        <g className={styles.ink}>
          <path d="M166 56h148l-13 73c-8 43-34 63-61 63s-53-20-61-63l-13-73Z" />
          <path d="M166 76h-38v20c0 33 18 49 47 51m139-71h38v20c0 33-18 49-47 51m-68 45v34m-48 0h96m-78-63 30 14 30-14" />
          <path d="m240 83 7 18 19 1-15 12 5 18-16-10-16 10 5-18-15-12 19-1 7-18Z" />
        </g>
      )
    case 'the-interrogation':
      return (
        <g className={styles.ink}>
          <path d="M106 68h145l24 24h99v128H106z" />
          <path d="M129 111h219m-219 20h182m-182 20h197m-197 20h145m-145 20h93" />
          <circle cx="319" cy="111" r="18" />
          <path d="M306 111h26m-13-13v26" />
          <path d="m154 83 8-8 8 8-8 8-8-8Zm254 36h16v16h-16Zm-9 44h25v25h-25Z" />
        </g>
      )
    case 'tee-and-co':
      return (
        <g className={styles.ink}>
          <path d="m160 69 45-20c7 17 20 27 35 27s28-10 35-27l45 20 42 42-37 31-23-23v93H178v-93l-23 23-37-31 42-42Z" />
          <path d="M203 53c7 20 19 30 37 30s30-10 37-30m-83 66v76h92v-76m-55 14h18m-9-9v18" />
        </g>
      )
    case 'crazy-eights':
      return (
        <g className={styles.ink}>
          <path d="m113 83 120-28 38 164-120 28-38-164Zm91-25 121-10 15 167-121 10-15-167Zm91 20 85 40-57 151-85-40 57-151Z" />
          <path d="M190 121c-25-24 18-47 31-19 14-29 57-6 31 19 26 23-17 48-31 20-13 28-56 3-31-20Zm104-1h78m-39-39v78m-157 16h31" />
          <path d="m171 98 18-4m-13 18 17-4m-7 19 17-4" />
        </g>
      )
    case 'kombi-empire':
      return (
        <g className={styles.ink}>
          <path d="M96 172V98c0-12 8-20 20-20h196c14 0 24 6 32 18l26 40c5 7 6 12 6 20v16h-22m-52 0H190m-52 0H96" />
          <path d="M112 94h52v38h-52zM176 94h52v38h-52zM240 94h52v38h-52zM304 94h12c8 0 12 3 16 9l18 29h-46zM96 150h278" />
          <path d="M138 78V62h132v16M160 62v16m44-16v16m44-16v16M60 206h360M92 220h40m52 0h40m52 0h40" />
          <circle cx="164" cy="174" r="24" />
          <circle cx="164" cy="174" r="8" />
          <circle cx="328" cy="174" r="24" />
          <circle cx="328" cy="174" r="8" />
        </g>
      )
    case 'cmd-security-checkout':
      return (
        <g className={styles.ink}>
          <path d="M92 48h108v152l-14-10-13 10-14-10-13 10-14-10-13 10-14-10-13 10zM110 72h50m-50 20h72m-72 18h72m-72 18h72" />
          <path d="M112 150v22m8-22v22m10-22v22m6-22v22m10-22v22m8-22v22m10-22v22m8-22v22" />
          <path d="M282 208V52h104v156M258 208h152M300 208V70h68v138M214 124h48m-14-14 14 14-14 14" />
          <path d="m314 132 14 14 28-32" />
          <circle cx="358" cy="164" r="4" />
        </g>
      )
    case 'butchery-pos':
      return (
        <g className={styles.ink}>
          <path d="M88 112c0-34 38-54 82-48 40 6 66 30 62 62-4 30-30 32-52 40-24 10-36 28-60 22-26-8-32-46-32-76Z" />
          <path d="M108 114c0-22 28-36 60-32 28 4 46 20 44 42-2 20-22 22-42 30-20 8-28 20-42 16-16-6-20-34-20-56Z" />
          <circle cx="146" cy="116" r="13" />
          <path d="M288 58h84l-8 142h-68zM292 112h76M260 214h140M318 78v18m24-22v18M306 136h48m-46 22h44m-42 22h40" />
        </g>
      )
    case 'fiscalstack-online-store':
      return (
        <g className={styles.ink}>
          <path d="M100 106v98h280v-98M84 106l24-52h264l24 52zM156 54l-14 52m66-52-6 52m76-52 6 52m46-52 14 52" />
          <path d="M84 106c0 20 58 20 58 0 0 20 60 20 60 0 0 20 82 20 82 0 0 20 54 20 54 0 0 20 58 20 58 0" />
          <path d="M126 142h92v62h-92zM256 138h22l12 36h54l12-26h-72" />
          <circle cx="296" cy="188" r="6" />
          <circle cx="338" cy="188" r="6" />
        </g>
      )
    case 'paynow-storefronts':
      return (
        <g className={styles.ink}>
          <path d="M64 100v98h118v-98M54 100l14-34h110l14 34zM298 100v98h118v-98M288 66h138v34H288z" />
          <path d="M84 122h34v32H84zM134 122h30v76h-30zM316 122h82v36h-82zM344 198v-24h26v24" />
          <path d="M206 92h68v112h-68zM206 110h68m-68 74h68M182 148h24m68 0h24" />
          <path d="m226 148 10 10 20-22" />
        </g>
      )
    case 'server-operations':
      return (
        <g className={styles.ink}>
          <path d="M144 46h192v44H144zM144 104h192v44H144zM144 162h192v44H144z" />
          <path d="M204 62h72m-72 12h72m-72 46h72m-72 12h72m-72 46h72m-72 12h72M240 206v18M84 224h312M96 126h48m192 0h48M96 126v-34m288 34v34" />
          <circle cx="164" cy="68" r="6" />
          <circle cx="164" cy="126" r="6" />
          <circle cx="164" cy="184" r="6" />
          <circle cx="314" cy="68" r="6" />
          <circle cx="314" cy="126" r="6" />
          <circle cx="314" cy="184" r="6" />
          <circle cx="96" cy="84" r="8" />
          <circle cx="384" cy="168" r="8" />
        </g>
      )
    default:
      return (
        <g className={styles.ink}>
          <path d="M110 65h260v136H110zM132 88h216v90H132z" />
          <path d="m155 153 38-42 37 29 48-39 49 52m-172 35h190" />
          <circle cx="166" cy="104" r="8" />
        </g>
      )
  }
}

export function ProjectArtwork({ project, variant = 'plate' }: Props) {
  const number = String(project.item).padStart(2, '0')
  const label = `${project.name} study illustration`
  return (
    <figure className={styles.artwork} data-variant={variant} data-accent={project.accent}>
      <svg viewBox="0 0 480 260" role="img" aria-label={label} focusable="false">
        <rect className={styles.ground} x="0" y="0" width="480" height="260" />
        <path className={styles.grid} d="M0 65h480M0 130h480M0 195h480M80 0v260M160 0v260M240 0v260M320 0v260M400 0v260" />
        <path className={styles.rule} d="M16 20h448M16 239h448" />
        <Drawing slug={project.slug} />
        <path className={styles.rule} d="M25 29h10m410 201h10" />
        <text className={styles.index} x="22" y="251">TM / {number}</text>
        <text className={styles.caption} x="458" y="251" textAnchor="end">FIELD DRAWING · NOT A SCREENSHOT</text>
      </svg>
    </figure>
  )
}
