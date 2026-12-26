import poster from '../../assets/images/projects/tower-defense-ui/case-study/clip-poster.jpg'
import firstPause from '../../assets/images/projects/tower-defense-ui/case-study/first-pause.jpg'
import gameplay from '../../assets/images/projects/tower-defense-ui/case-study/gameplay.jpg'
import mapSelection from '../../assets/images/projects/tower-defense-ui/case-study/map-selection.jpg'
import orangeButtons from '../../assets/images/projects/tower-defense-ui/case-study/orange-buttons.jpg'
import pauseMenu from '../../assets/images/projects/tower-defense-ui/case-study/pause-menu.jpg'
import sameLook from '../../assets/images/projects/tower-defense-ui/case-study/same-look.jpg'
import settings from '../../assets/images/projects/tower-defense-ui/case-study/settings-in-game.jpg'
import titleScreen from '../../assets/images/projects/tower-defense-ui/case-study/title-screen.jpg'
import clip from '../../assets/videos/projects/tower-defense-ui/case-study-clip.mp4'
import CaseStudyIntro from '../../components/CaseStudyIntro/CaseStudyIntro'
import CaseStudyLayout from '../../components/CaseStudyLayout/CaseStudyLayout'
import CaseStudySection, {
  PhotoPairs,
  SmallerPhoto,
  TextAndPicture,
} from '../../components/CaseStudySection/CaseStudySection'
import Clip from '../../components/Clip/Clip'
import ExternalLink from '../../components/ExternalLink'
import Photo from '../../components/Photo/Photo'
import ShortVersion from '../../components/ShortVersion/ShortVersion'
import Step from '../../components/Step/Step'
import { SystemDiagram } from './diagrams/TowerDefenceDiagrams'

const codeUrl = 'https://github.com/UQcsse3200/2025-studio-4'

const facts = [
  {
    label: 'Team',
    value:
      '5 people, in a 35-person university studio, The University of Queensland',
  },
  { label: 'Date', value: 'Jul 2025 to Oct 2025' },
  { label: 'Tech stack', value: 'Java, LibGDX, JUnit' },
  {
    label: 'Code',
    value: (
      <ExternalLink href={codeUrl}>see the full game on GitHub</ExternalLink>
    ),
  },
]

function TowerDefenseUi() {
  return (
    <CaseStudyLayout slug="tower-defence">
      <CaseStudyIntro
        tagline="Designed and built menus and screens for a 2D tower defence game"
        facts={facts}
      >
        <Clip
          video={clip}
          poster={{ src: poster, width: 1600, height: 900 }}
          label="Opening and closing the pause menu while enemies walk along the path"
          caption="Pausing and resuming in the middle of a wave (no sound)"
        />
      </CaseStudyIntro>

      <ShortVersion
        problem="Players need to stop a busy game safely, and choose where to play."
        myPart="I designed, built and tested the pause menu and map selection screen on my own, gave the menus one shared look, and worked on settings with teammates."
        result="Both screens are in the final game."
      />

      <CaseStudySection title="The game">
        <p>
          AI machines have taken over the Earth, and you lead the fight back.
          Enemies walk along a path in waves, and you place towers and use a
          hero to stop them before they reach your base. There are two maps,
          Icebox and Ascent.
        </p>
        <PhotoPairs>
          <Photo
            picture={{ src: titleScreen, width: 1280, height: 720 }}
            alt="Tower Defense title screen with New Game, Continue and Exit buttons"
            caption="The title screen, with the menu I restyled"
          />
          <Photo
            picture={{ src: gameplay, width: 1280, height: 720 }}
            alt="Enemies on a path across an icy map, with a list of towers on the left"
            caption="A wave of enemies on the Icebox map"
          />
        </PhotoPairs>
      </CaseStudySection>

      <CaseStudySection title="The problem">
        <TextAndPicture>
          <div>
            <p>The enemies keep moving while you think.</p>
            <p>
              So when you pause, everything has to stop, and no click should
              reach the game behind the menu. The menu also has to be easy to
              read, and feel like part of the game.
            </p>
            <p>
              The first pause menu stopped the game, but the white text on light
              green was hard to read, and the game’s menus did not share one
              look yet.
            </p>
          </div>
          <Photo
            picture={{ src: firstPause, width: 1120, height: 652 }}
            alt="Pause menu with white text on light green buttons"
            caption="The first pause menu, September 2025"
          />
        </TextAndPicture>
      </CaseStudySection>

      <CaseStudySection title="My part">
        <p>
          This was a team of 5 looking after the interface, inside a studio of
          35.
        </p>
        <p>
          <strong>On my own:</strong> I designed, built and tested the pause
          menu and the map selection screen. I also restyled the main menu, made
          an orange button style that the save menu and leaderboard use, and
          wrote wiki pages and diagrams for my work.
        </p>
        <p>
          <strong>With teammates:</strong> I worked on the settings screen. They
          built most of the options. I made it open over a paused game, improved
          its layout, colours and text, and helped make changes apply while you
          play. I also fitted their difficulty choice into my map screen.
        </p>
        <p>
          <strong>Made by others:</strong> the background, panel and button art,
          saving and loading, the extra maps, heroes and cutscenes.
        </p>
        <SmallerPhoto>
          <Photo
            picture={{ src: orangeButtons, width: 1816, height: 620 }}
            alt="Save menu and leaderboard with orange buttons"
            caption="My orange button style in the save menu and leaderboard. Others made the menus around them."
          />
        </SmallerPhoto>
      </CaseStudySection>

      <CaseStudySection title="How it works">
        <p>
          You press New Game on the main menu, and the map selection screen
          opens.
        </p>
        <Step
          text={
            <p>
              You flip through the maps with the arrows. Each one shows a
              preview and its name. You pick a difficulty, choose a hero if you
              want to, and press Play.
            </p>
          }
          noteTitle="Why name each map?"
          note="My first version listed every map file it found. Naming them gave each map its own preview. The cost is that a new map needs a code change."
        >
          <Photo
            picture={{ src: mapSelection, width: 1600, height: 807 }}
            alt="Map selection screen with a map preview, arrows and a Play button"
          />
        </Step>
        <Step
          flip
          text={
            <p>
              During a wave, you press Escape. The enemies stop, the game goes
              dark, and the pause menu opens on top. From here you can save, or
              quit to the main menu.
            </p>
          }
          noteTitle="Why on top?"
          note="A separate screen would take you out of your game. The cost was handling the layers and clicks myself."
        >
          <Photo
            picture={{ src: pauseMenu, width: 860, height: 660 }}
            alt="Pause menu with orange buttons over the darkened game"
          />
        </Step>
        <Step
          text={
            <p>
              Settings opens over the paused game. You can change the volume,
              the size of the interface or the resolution. Back takes you to the
              pause menu again. This picture is from 23 October 2025, just
              before the final build.
            </p>
          }
          noteTitle="Why inside the game?"
          note="You can change something without losing your place. Teammates built most of the options, and I made it work in the game."
        >
          <Photo
            picture={{ src: settings, width: 860, height: 660 }}
            alt="Settings screen open over the game, with Back and Apply buttons"
          />
        </Step>
        <Step
          flip
          text={
            <p>
              The main menu, map selection and pause menu share the same panel,
              buttons and colours, so moving between them feels like one game.
            </p>
          }
          noteTitle="Why one look?"
          note="It is easier to read. Button text contrast went from about 1.7 to 1 in my first menu to about 15 to 1. The usual minimum is 4.5 to 1."
        >
          <Photo
            picture={{ src: sameLook, width: 1216, height: 620 }}
            alt="Main menu and map selection side by side, with matching panels and buttons"
          />
        </Step>
        <p>
          Press Escape again, and the enemies carry on from where they stopped.
        </p>
      </CaseStudySection>

      <CaseStudySection title="How I built it">
        <TextAndPicture pictureOnLeft>
          <div>
            <p>
              When you press Escape, <strong>PauseInputComponent</strong> stops
              the game’s clock and sends out an event.{' '}
              <strong>PauseMenuDisplay</strong> hears it and shows the menu.
            </p>
            <p>
              The hardest part was the layers. At times the menu showed up
              behind other things, or let clicks through. I added a dark layer
              that catches every click, and the menu now moves to the front each
              time it opens.
            </p>
            <p>
              I chose events over linking the parts directly, because other
              menus could then follow the same pattern.
            </p>
            <p>
              Want the full code?{' '}
              <ExternalLink href={codeUrl}>
                See the whole game on GitHub
              </ExternalLink>
            </p>
          </div>
          <SystemDiagram />
        </TextAndPicture>
      </CaseStudySection>

      <CaseStudySection title="What I made">
        <p>
          A pause menu and a map selection screen, both in the final game, with
          automated tests that run without opening it. When another version of
          map selection became unstable, the team switched to mine, which was
          tested and working. My part of the settings screen is in the final
          game too.
        </p>
      </CaseStudySection>

      <CaseStudySection title="What I learned">
        <p>
          I learned that a menu is a design problem and an engineering problem
          at the same time. Small changes to colour, alignment and input made a
          big difference to how the game felt. I also became more confident with
          event-driven code and LibGDX, and with writing tests that do not need
          the whole game running.
        </p>
      </CaseStudySection>
    </CaseStudyLayout>
  )
}

export default TowerDefenseUi
