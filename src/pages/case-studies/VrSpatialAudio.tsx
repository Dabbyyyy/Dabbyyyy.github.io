import poster from '../../assets/images/projects/vr-spatial-audio/case-study/clip-poster.jpg'
import road from '../../assets/images/projects/vr-spatial-audio/case-study/road.jpg'
import warning from '../../assets/images/projects/vr-spatial-audio/case-study/warn.jpg'
import clip from '../../assets/videos/projects/vr-spatial-audio/case-study-clip.mp4'
import CaseStudyIntro from '../../components/CaseStudyIntro/CaseStudyIntro'
import CaseStudyLayout from '../../components/CaseStudyLayout/CaseStudyLayout'
import CaseStudySection, {
  TextAndPicture,
} from '../../components/CaseStudySection/CaseStudySection'
import Clip from '../../components/Clip/Clip'
import Photo from '../../components/Photo/Photo'
import ShortVersion from '../../components/ShortVersion/ShortVersion'
import Step from '../../components/Step/Step'
import { LanesDiagram, SoundDiagram, SystemDiagram } from './diagrams/VrDiagrams'

const facts = [
  {
    label: 'Supervisors',
    value:
      'Dr Nell Baghaei, Mr Peter Kurucz, Dr Stephen Viller, The University of Queensland',
  },
  { label: 'Date', value: 'Jul 2025 to Jun 2026' },
  { label: 'Tech stack', value: 'Unity, C#, Meta Quest 2' },
]

function VrSpatialAudio() {
  return (
    <CaseStudyLayout slug="vr-and-sound">
      <CaseStudyIntro
        tagline="A VR prototype for comparing warning sounds in a noisy world"
        facts={facts}
      >
        <Clip
          video={clip}
          poster={{ src: poster, width: 848, height: 478 }}
          label="Switching lanes to avoid red blocks on a three-lane VR road"
          caption="An earlier build running on the headset (no sound)"
          fullVideo="https://drive.google.com/file/d/1gM_aA7hNL7t9giGPohKM8BhS5iP2eNMp/view"
        />
      </CaseStudyIntro>

      <ShortVersion
        problem="In a noisy VR world, a warning sound is easy to miss, and hard to place."
        myPart="I designed and built the prototype on my own, from the lane-switching task to the sounds."
        result="A working Meta Quest 2 prototype that plays the same warning in spatial or stereo sound."
      />

      <CaseStudySection title="The problem">
        <TextAndPicture>
          <div>
            <p>
              VR projects often focus on how things look, and sound gets less
              attention. But sound can tell you about things you cannot see,
              which helps when you have to react quickly. Background noise makes
              that harder, because it can hide the warning.
            </p>
            <p>I built a prototype to compare two kinds of warning sound:</p>
            <p>
              <strong>Spatial:</strong> the sound comes from a place in the
              world, and stays there when you turn your head.
            </p>
            <p>
              <strong>Stereo:</strong> the sound moves with your head, so it
              does not point to a lane.
            </p>
          </div>
          <SoundDiagram />
        </TextAndPicture>
      </CaseStudySection>

      <CaseStudySection title="My part">
        <p>
          This was a solo honours project. I designed the task, built the
          prototype in Unity with C#, and chose the sounds.
        </p>
        <p>
          My supervisors gave me feedback and arranged access to UQ’s Mixed
          Reality Lab and the headset. The sounds come from the BBC sound
          archive.
        </p>
      </CaseStudySection>

      <CaseStudySection title="How it works">
        <p>
          You put on the headset, choose spatial or stereo sound, and press
          start. The settings lock, a 3-2-1 countdown runs, and a two-minute run
          begins.
        </p>
        <Step
          text={
            <p>
              You face three lanes. You can look around freely, and you switch
              lanes with the thumbstick. A night-time city recording plays the
              whole time. It has no voices, horns or alarms that could pull your
              attention away.
            </p>
          }
          noteTitle="Why lanes?"
          note="Steering and traffic in a driving sim would make it hard to tell if the sound made the difference. The cost was realism."
        >
          <Photo
            picture={{ src: road, width: 1160, height: 485 }}
            alt="Three-lane road in VR, with a hand controller on each side"
          />
        </Step>
        <Step
          flip
          text={
            <p>
              A CAUTION sign shows at the end of the lane and a chirp plays,
              then one block appears. In spatial mode, the chirp comes from the
              lane the block will be in. In stereo mode, it has no direction.
              The block is usually in your lane, but not always.
            </p>
          }
          noteTitle="Why a chirp?"
          note="This car-alarm chirp lasts about half a second. Its wide range of pitches makes it easier to place than a single tone."
        >
          <Photo
            picture={{ src: warning, width: 650, height: 360 }}
            alt="CAUTION sign and a red block at the end of the middle lane"
          />
        </Step>
        <Step
          text={
            <p>
              If the block is in your lane, you switch before it reaches you.
              Only one lane is ever blocked, so there is always a safe lane next
              to you. The blocks are plain cubes, to keep the focus on the
              sound.
            </p>
          }
          noteTitle="Why time the choice?"
          note="Reaction time runs from the chirp to the moment you commit to a lane. The move itself and the frame rate do not affect it."
        >
          <LanesDiagram />
        </Step>
        <p>
          Your score, collisions and time left stay on screen. When the time
          runs out, the prototype saves a record of every block. Cancelled runs
          are not saved.
        </p>
      </CaseStudySection>

      <CaseStudySection title="How I built it">
        <TextAndPicture pictureOnLeft>
          <div>
            <p>
              One main script, <strong>HazardManager</strong>, runs each round
              from the countdown to the final score. Three smaller scripts
              support it.
            </p>
            <p>
              The <strong>AudioController</strong> switches the chirp between a
              flat 2D sound and a 3D sound placed in the lane. It uses Unity’s
              own audio with the Oculus spatializer plugin.
            </p>
            <p>
              I chose one main script over a more modular setup. The prototype
              is small, and this keeps each run easy to follow.
            </p>
          </div>
          <SystemDiagram />
        </TextAndPicture>
      </CaseStudySection>

      <CaseStudySection title="What I made">
        <p>
          A working VR prototype on the Meta Quest 2. It switches between
          spatial and stereo warnings, keeps everything else the same, and
          records how you respond to every block.
        </p>
      </CaseStudySection>

      <CaseStudySection title="What I learned">
        <p>
          This project was my first proper experience of research. I found that I
          enjoy it, from reading what others had done in the literature review
          to seeing the whole project through. I also picked up two new tools
          along the way: EndNote for referencing, and Unity for VR, having
          previously only worked in 2D and 3D.
        </p>
      </CaseStudySection>
    </CaseStudyLayout>
  )
}

export default VrSpatialAudio
