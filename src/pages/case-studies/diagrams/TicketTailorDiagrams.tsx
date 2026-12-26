import Diagram, { Arrow, Box, Key } from '../../../components/Diagram/Diagram'
import styles from './TicketTailorDiagrams.module.css'

export function ProblemDiagram() {
  return (
    <Diagram
      label="Sign up, check your email, sign in, then see the events. If you close the page while checking your email, the account exists but can't be used yet."
      wide={{
        width: 500,
        height: 336,
        drawing: (
          <>
            <Box x={4} y={4} width={200} height={64} title="Sign up" lines={['fill in a form']} tone="plain" />
            <Arrow points={[[104, 68], [104, 88]]} />
            <Box x={4} y={90} width={200} height={64} title="Check your email" lines={['find the code']} tone="plain" />
            <Arrow points={[[104, 154], [104, 174]]} />
            <Box x={4} y={176} width={200} height={64} title="Sign in" lines={['with your new account']} tone="plain" />
            <Arrow points={[[104, 240], [104, 260]]} />
            <Box x={4} y={262} width={200} height={64} title="See the events" lines={['what you came for']} tone="good" />
            <path d="M212 122H262" className={styles.wayOut} />
            <Box x={264} y={79} width={232} height={86} title="Closed the page here?" lines={['The account exists, but', 'it cannot be used yet']} tone="warning" />
          </>
        ),
      }}
      phone={{
        width: 330,
        height: 344,
        drawing: (
          <>
            <Box x={2} y={2} width={156} height={64} title="Sign up" lines={['fill in a form']} tone="plain" />
            <Arrow points={[[80, 66], [80, 92]]} />
            <Box x={2} y={94} width={156} height={64} title="Check your email" lines={['find the code']} tone="plain" />
            <Arrow points={[[80, 158], [80, 184]]} />
            <Box x={2} y={186} width={156} height={64} title="Sign in" lines={['with your new account']} tone="plain" />
            <Arrow points={[[80, 250], [80, 276]]} />
            <Box x={2} y={278} width={156} height={64} title="See the events" lines={['what you came for']} tone="good" />
            <path d="M158 126H184" className={styles.wayOut} />
            <Box x={184} y={60} width={144} height={132} title={['Closed the', 'page here?']} lines={['The account', 'exists, but it', 'cannot be used yet']} tone="warning" />
          </>
        ),
      }}
    />
  )
}

export function SystemDiagram() {
  return (
    <Diagram
      label="The account pages and the page guard use authService. It uses cognitoService to reach AWS Cognito, and also calls the team's backend."
      wide={{
        width: 500,
        height: 446,
        drawing: (
          <>
            <Box x={4} y={4} width={230} height={86} title="Account pages" lines={['sign up, confirm email,', 'sign in, topics']} tone="mine" />
            <Box x={266} y={4} width={230} height={86} title="Page guard" lines={['checks who you are before', 'a page opens']} tone="mine" />
            <Arrow points={[[119, 90], [119, 122]]} />
            <Arrow points={[[381, 90], [381, 122]]} />
            <Box x={4} y={124} width={492} height={64} title="authService" lines={['signs you in, saves your topics and clubs']} tone="shared" />
            <Arrow points={[[119, 188], [119, 220]]} />
            <Arrow points={[[381, 188], [381, 308]]} />
            <Box x={4} y={222} width={230} height={64} title="cognitoService" lines={['the only file that calls Cognito']} tone="mine" />
            <Arrow points={[[119, 286], [119, 308]]} />
            <Box x={4} y={310} width={230} height={64} title="AWS Cognito" lines={['accounts and email codes']} tone="others" />
            <Box x={266} y={310} width={230} height={64} title="The team’s backend" lines={['users, clubs, events']} tone="others" />
            <Key x={4} y={392} tone="mine">I made this</Key>
            <Key x={164} y={392} tone="shared">Shared with teammates</Key>
            <Key x={4} y={422} tone="others">Made by others</Key>
          </>
        ),
      }}
      phone={{
        width: 330,
        height: 500,
        drawing: (
          <>
            <Box x={2} y={2} width={157} height={86} title="Account pages" lines={['sign up, confirm', 'email, sign in, topics']} tone="mine" />
            <Box x={171} y={2} width={157} height={86} title="Page guard" lines={['checks who you are', 'before a page opens']} tone="mine" />
            <Arrow points={[[80, 88], [80, 114]]} />
            <Arrow points={[[250, 88], [250, 114]]} />
            <Box x={2} y={116} width={326} height={64} title="authService" lines={['signs you in, saves your topics and clubs']} tone="shared" />
            <Arrow points={[[80, 180], [80, 206]]} />
            <Arrow points={[[250, 180], [250, 320]]} />
            <Box x={2} y={208} width={157} height={86} title="cognitoService" lines={['the only file that', 'calls Cognito']} tone="mine" />
            <Arrow points={[[80, 294], [80, 320]]} />
            <Box x={2} y={322} width={157} height={86} title="AWS Cognito" lines={['accounts and', 'email codes']} tone="others" />
            <Box x={168} y={322} width={160} height={86} title="The team’s backend" lines={['users, clubs,', 'events']} tone="others" />
            <Key x={4} y={416} tone="mine">I made this</Key>
            <Key x={4} y={446} tone="shared">Shared with teammates</Key>
            <Key x={4} y={476} tone="others">Made by others</Key>
          </>
        ),
      }}
    />
  )
}
