import Diagram, { Arrow, Box, Key } from '../../../components/Diagram/Diagram'

export function ProblemDiagram() {
  return (
    <Diagram
      label="Questions, applicants and answers come together in one place"
      wide={{
        width: 500,
        height: 246,
        drawing: (
          <>
            <Box x={4} y={4} width={154} height={86} title="Questions" lines={['what to ask, and', 'how hard']} tone="plain" />
            <Box x={173} y={4} width={154} height={86} title="Applicants" lines={['names, emails', 'and links']} tone="plain" />
            <Box x={342} y={4} width={154} height={86} title="Answers" lines={['one for every', 'question']} tone="plain" />
            <Arrow points={[[81, 90], [81, 122], [170, 174]]} />
            <Arrow points={[[250, 90], [250, 174]]} />
            <Arrow points={[[419, 90], [419, 122], [330, 174]]} />
            <Box x={100} y={176} width={300} height={64} title="One place" lines={['everything sits under its interview']} tone="good" />
          </>
        ),
      }}
      phone={{
        width: 330,
        height: 344,
        drawing: (
          <>
            <Box x={2} y={2} width={270} height={64} title="Questions" lines={['what to ask, and how hard']} tone="plain" />
            <Box x={2} y={78} width={270} height={64} title="Applicants" lines={['names, emails and links']} tone="plain" />
            <Box x={2} y={154} width={270} height={64} title="Answers" lines={['one for every question']} tone="plain" />
            <Arrow points={[[272, 34], [304, 34], [304, 276]]} />
            <Arrow points={[[272, 110], [304, 110], [304, 276]]} />
            <Arrow points={[[272, 186], [304, 186], [304, 276]]} />
            <Box x={2} y={278} width={326} height={64} title="One place" lines={['everything sits under its interview']} tone="good" />
          </>
        ),
      }}
    />
  )
}

export function SystemDiagram() {
  return (
    <Diagram
      label="The OpenHire pages use data code that saves to Supabase, and AI code that asks OpenRouter for questions"
      wide={{
        width: 500,
        height: 324,
        drawing: (
          <>
            <Box x={4} y={4} width={492} height={64} title="OpenHire" lines={['the React pages you see in the browser']} tone="mine" />
            <Arrow points={[[119, 68], [119, 98]]} />
            <Arrow points={[[381, 68], [381, 98]]} />
            <Box x={4} y={100} width={230} height={86} title="Data code" lines={['loads and saves', 'everything']} tone="mine" />
            <Box x={266} y={100} width={230} height={86} title="AI code" lines={['asks for questions and', 'tidies the reply']} tone="mine" />
            <Arrow points={[[119, 186], [119, 216]]} />
            <Arrow points={[[381, 186], [381, 216]]} />
            <Box x={4} y={218} width={230} height={64} title="Supabase" lines={['the online database']} tone="others" />
            <Box x={266} y={218} width={230} height={64} title="OpenRouter" lines={['the AI models']} tone="others" />
            <Key x={4} y={300} tone="mine">I made this</Key>
            <Key x={190} y={300} tone="others">Other services</Key>
          </>
        ),
      }}
      phone={{
        width: 330,
        height: 356,
        drawing: (
          <>
            <Box x={2} y={2} width={326} height={64} title="OpenHire" lines={['the React pages you see in the browser']} tone="mine" />
            <Arrow points={[[80, 66], [80, 92]]} />
            <Arrow points={[[250, 66], [250, 92]]} />
            <Box x={2} y={94} width={157} height={86} title="Data code" lines={['loads and saves', 'everything']} tone="mine" />
            <Box x={171} y={94} width={157} height={86} title="AI code" lines={['asks for questions', 'and tidies the reply']} tone="mine" />
            <Arrow points={[[80, 180], [80, 206]]} />
            <Arrow points={[[250, 180], [250, 206]]} />
            <Box x={2} y={208} width={157} height={64} title="Supabase" lines={['the online database']} tone="others" />
            <Box x={171} y={208} width={157} height={64} title="OpenRouter" lines={['the AI models']} tone="others" />
            <Key x={4} y={294} tone="mine">I made this</Key>
            <Key x={4} y={326} tone="others">Other services</Key>
          </>
        ),
      }}
    />
  )
}
