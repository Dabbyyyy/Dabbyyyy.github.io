import Diagram, { Arrow, Box, Key } from '../../../components/Diagram/Diagram'

export function SystemDiagram() {
  return (
    <Diagram
      label="MapSelectionDisplay leads to MapSelectionActions, which starts the game. In the game, PauseInputComponent opens PauseMenuDisplay, which opens the settings screen."
      wide={{
        width: 500,
        height: 412,
        drawing: (
          <>
            <Box x={4} y={4} width={230} height={64} title="MapSelectionDisplay" lines={['maps, previews, buttons']} tone="mine" />
            <Arrow points={[[234, 36], [264, 36]]} />
            <Box x={266} y={4} width={230} height={64} title="MapSelectionActions" lines={['starts the chosen map']} tone="mine" />
            <Arrow points={[[381, 68], [381, 100]]} />
            <Box x={4} y={102} width={492} height={64} title="The game" lines={['towers, enemies, heroes, waves']} tone="others" />
            <Arrow points={[[119, 166], [119, 198]]} />
            <Box x={4} y={200} width={230} height={86} title="PauseInputComponent" lines={['listens for Escape,', 'stops and restarts time']} tone="mine" />
            <Arrow points={[[234, 243], [264, 243]]} />
            <Box x={266} y={200} width={230} height={86} title="PauseMenuDisplay" lines={['dark layer, panel', 'and buttons']} tone="mine" />
            <Arrow points={[[381, 286], [381, 318]]} />
            <Box x={266} y={320} width={230} height={86} title="Settings screen" lines={['built with teammates,', 'I made the in-game version']} tone="shared" />
            <Key x={14} y={318} tone="mine">I made this</Key>
            <Key x={14} y={348} tone="shared">Shared with teammates</Key>
            <Key x={14} y={378} tone="others">Made by others</Key>
          </>
        ),
      }}
      phone={{
        width: 330,
        height: 664,
        drawing: (
          <>
            <Box x={2} y={2} width={326} height={64} title="MapSelectionDisplay" lines={['maps, previews, buttons']} tone="mine" />
            <Arrow points={[[165, 66], [165, 92]]} />
            <Box x={2} y={94} width={326} height={64} title="MapSelectionActions" lines={['starts the chosen map']} tone="mine" />
            <Arrow points={[[165, 158], [165, 184]]} />
            <Box x={2} y={186} width={326} height={64} title="The game" lines={['towers, enemies, heroes, waves']} tone="others" />
            <Arrow points={[[165, 250], [165, 276]]} />
            <Box x={2} y={278} width={326} height={64} title="PauseInputComponent" lines={['listens for Escape, stops and restarts time']} tone="mine" />
            <Arrow points={[[165, 342], [165, 368]]} />
            <Box x={2} y={370} width={326} height={64} title="PauseMenuDisplay" lines={['dark layer, panel and buttons']} tone="mine" />
            <Arrow points={[[165, 434], [165, 460]]} />
            <Box x={2} y={462} width={326} height={86} title="Settings screen" lines={['built with teammates,', 'I made the in-game version']} tone="shared" />
            <Key x={4} y={570} tone="mine">I made this</Key>
            <Key x={4} y={602} tone="shared">Shared with teammates</Key>
            <Key x={4} y={634} tone="others">Made by others</Key>
          </>
        ),
      }}
    />
  )
}
