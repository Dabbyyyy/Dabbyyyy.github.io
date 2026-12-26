import Diagram, { Arrow, Box } from '../../../components/Diagram/Diagram'
import styles from './VrDiagrams.module.css'

type PlaceProps = { x: number; y: number; turn: number }

/** Where a sound comes from, with waves pointing down before it is turned */
function Sound({ x, y, turn }: PlaceProps) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`} className={styles.sound}>
      <circle r="6" />
      <path d="M-13 6.5A15 15 0 0 0 13 6.5M-23 11.5A26.5 26.5 0 0 0 23 11.5M-33 16.5A38 38 0 0 0 33 16.5" />
    </g>
  )
}

/** A head seen from above. The nose shows which way it faces. */
function Head({ x, y, turn }: PlaceProps) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${turn})`} className={styles.head}>
      <circle r="24" />
      <path d="M-7 -23L0 -35L7 -23" />
    </g>
  )
}

export function SoundDiagram() {
  return (
    <Diagram
      label="Spatial sound stays in its lane when you turn your head. Stereo sound turns with your head."
      wide={{
        width: 480,
        height: 296,
        drawing: (
          <g className={styles.labels}>
            <g className={styles.lanes}>
              <rect x="5" y="5" width="225" height="250" />
              <rect x="250" y="5" width="225" height="250" />
            </g>
            <text x="117" y="34">Spatial</text>
            <Sound x={117} y={72} turn={0} />
            <Head x={117} y={205} turn={45} />
            <text x="362" y="34">Stereo</text>
            <Sound x={307} y={120} turn={-45} />
            <Head x={362} y={175} turn={45} />
            <Sound x={417} y={230} turn={135} />
            <text x="117" y="284">stays in the lane</text>
            <text x="362" y="284">turns with your head</text>
          </g>
        ),
      }}
    />
  )
}

export function LanesDiagram() {
  return (
    <Diagram
      label="Three lanes. A red block is in the middle lane, and you move to the safe lane on the left."
      wide={{
        width: 440,
        height: 240,
        drawing: (
          <g className={styles.labels}>
            <g className={styles.lanes}>
              <rect x="20" y="20" width="120" height="200" />
              <rect x="160" y="20" width="120" height="200" />
              <rect x="300" y="20" width="120" height="200" />
            </g>
            <rect x="190" y="45" width="60" height="50" className={styles.block} />
            <text x="80" y="75">safe</text>
            <text x="360" y="75">safe</text>
            <text x="80" y="160">you</text>
            <circle cx="80" cy="185" r="16" className={styles.you} />
            <circle cx="220" cy="185" r="16" className={styles.before} />
            <path d="M196 185H108M120 176L108 185L120 194" className={styles.move} />
          </g>
        ),
      }}
    />
  )
}

export function SystemDiagram() {
  return (
    <Diagram
      label="Screens start HazardManager, which runs LaneSwitchController, AudioController and CSVLogger. CSVLogger saves a file on the headset."
      wide={{
        width: 620,
        height: 454,
        drawing: (
          <>
            <Box x={200} y={4} width={220} height={64} title="Screens" lines={['start, score, time left']} tone="part" />
            <Arrow points={[[310, 68], [310, 104]]} />
            <Box x={185} y={106} width={250} height={86} title="HazardManager" lines={['countdown, warnings, blocks,', 'hits and score']} tone="part" />
            <Arrow points={[[230, 192], [110, 238]]} />
            <Arrow points={[[310, 192], [310, 238]]} />
            <Arrow points={[[390, 192], [510, 238]]} />
            <Box x={4} y={240} width={198} height={86} title="LaneSwitchController" lines={['reads the thumbstick,', 'times your choice']} tone="part" />
            <Box x={213} y={240} width={194} height={86} title="AudioController" lines={['noise and chirp,', 'spatial or stereo']} tone="part" />
            <Box x={418} y={240} width={198} height={86} title="CSVLogger" lines={['one row for', 'every block']} tone="part" />
            <Arrow points={[[517, 326], [517, 380]]} />
            <Box x={418} y={382} width={198} height={64} title="File on the headset" lines={['finished runs only']} tone="part" />
          </>
        ),
      }}
      phone={{
        width: 330,
        height: 536,
        drawing: (
          <>
            <Box x={12} y={4} width={306} height={64} title="Screens" lines={['start, score, time left']} tone="part" />
            <Arrow points={[[165, 68], [165, 94]]} />
            <Box x={12} y={96} width={306} height={86} title="HazardManager" lines={['countdown, warnings, blocks,', 'hits and score']} tone="part" />
            <Arrow points={[[165, 182], [165, 208]]} />
            <rect x="2" y="210" width="326" height="230" className={styles.group} />
            <Box x={12} y={220} width={306} height={64} title="LaneSwitchController" lines={['reads the thumbstick, times your choice']} tone="part" />
            <Box x={12} y={293} width={306} height={64} title="AudioController" lines={['noise and chirp, spatial or stereo']} tone="part" />
            <Box x={12} y={366} width={306} height={64} title="CSVLogger" lines={['one row for every block']} tone="part" />
            <Arrow points={[[165, 440], [165, 466]]} />
            <Box x={12} y={468} width={306} height={64} title="File on the headset" lines={['finished runs only']} tone="part" />
          </>
        ),
      }}
    />
  )
}
