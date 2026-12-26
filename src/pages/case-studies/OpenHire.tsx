import aiPhone from '../../assets/images/projects/openhire/case-study/ai-phone.jpg'
import aiTickPhone from '../../assets/images/projects/openhire/case-study/ai-tick-phone.jpg'
import ai from '../../assets/images/projects/openhire/case-study/ai.jpg'
import answer from '../../assets/images/projects/openhire/case-study/answer.jpg'
import applicants from '../../assets/images/projects/openhire/case-study/applicants.jpg'
import poster from '../../assets/images/projects/openhire/case-study/clip-poster.jpg'
import createPhone from '../../assets/images/projects/openhire/case-study/create-phone.jpg'
import create from '../../assets/images/projects/openhire/case-study/create.jpg'
import interviewsPhone from '../../assets/images/projects/openhire/case-study/interviews-phone.jpg'
import interviews from '../../assets/images/projects/openhire/case-study/interviews.jpg'
import clip from '../../assets/videos/projects/openhire/case-study-clip.mp4'
import CaseStudyIntro from '../../components/CaseStudyIntro/CaseStudyIntro'
import CaseStudyLayout from '../../components/CaseStudyLayout/CaseStudyLayout'
import CaseStudySection, {
  TextAndPicture,
} from '../../components/CaseStudySection/CaseStudySection'
import Clip from '../../components/Clip/Clip'
import ExternalLink from '../../components/ExternalLink'
import Photo from '../../components/Photo/Photo'
import ShortVersion from '../../components/ShortVersion/ShortVersion'
import Step from '../../components/Step/Step'
import { ProblemDiagram, SystemDiagram } from './diagrams/OpenHireDiagrams'

const codeUrl = 'https://github.com/Dabbyyyy/openhire-interview-manager'

const facts = [
  { label: 'Date', value: 'Dec 2025 to Jul 2026' },
  { label: 'Tech stack', value: 'React, Supabase, Bootstrap, OpenRouter' },
  {
    label: 'Code',
    value: <ExternalLink href={codeUrl}>see the full app on GitHub</ExternalLink>,
  },
  {
    label: 'Demo',
    value: (
      <ExternalLink href="https://openhire-interview-manager.vercel.app/">
        try the live app
      </ExternalLink>
    ),
  },
]

function OpenHire() {
  return (
    <CaseStudyLayout slug="openhire">
      <CaseStudyIntro
        tagline="An app for setting up interviews, writing questions with AI and collecting answers"
        facts={facts}
      >
        <Clip
          video={clip}
          poster={{ src: poster, width: 1820, height: 1415 }}
          label="Making an interview in OpenHire, adding AI questions and answering them"
          caption="From a new interview to a finished one (17 seconds, no sound, demo data)"
        />
      </CaseStudyIntro>

      <ShortVersion
        problem="The questions, the applicants and their answers can easily end up in different places."
        myPart="I designed and built the app on my own, from the screens to the database."
        result="The app is live. You can set up an interview, send a link and have the answers saved in one place."
      />

      <CaseStudySection title="What is OpenHire?">
        <p>
          OpenHire is a web app for running written interviews. A recruiter sets
          up an interview, writes the questions or asks AI for ideas, and sends
          each applicant a link. The applicant answers in the browser, in their
          own time.
        </p>
        <Photo
          picture={{ src: interviews, width: 2300, height: 510 }}
          phonePictures={[{ src: interviewsPhone, width: 1270, height: 510 }]}
          alt="List of interviews with their job role and number of questions"
          caption="Every interview is in one list."
        />
        <p>
          All the pictures here show demo data. The applicants are made up, and
          the questions are samples, not real AI replies.
        </p>
      </CaseStudySection>

      <CaseStudySection title="The problem">
        <TextAndPicture>
          <div>
            <p>
              Even a short interview has a lot to keep track of. You need good
              questions, a list of applicants, and a way to match each answer to
              the right person.
            </p>
            <p>
              Writing the questions takes time too, and it is easy to end up
              with ones that are too general.
            </p>
            <p>
              Applicants have their own needs. They should be able to open the
              interview and start, without learning a new tool first.
            </p>
          </div>
          <ProblemDiagram />
        </TextAndPicture>
        <p>
          I built OpenHire to practise making a whole app by myself, from the
          first screen to the live site. I chose interviews because they have
          two very different users. The recruiter has a lot to manage, and the
          applicant just wants to answer well.
        </p>
        <p>
          I also wanted to use AI for something practical. I had small teams in
          mind, who run their own interviews and often start with a blank page.
          OpenHire gives them a first set of questions to choose from.
        </p>
      </CaseStudySection>

      <CaseStudySection title="My part">
        <p>
          This was a solo project. I designed the screens, built the pages, set
          up the database and put the app online.
        </p>
        <p>
          The buttons, forms and tables use Bootstrap, a free set of ready-made
          page parts.
        </p>
      </CaseStudySection>

      <CaseStudySection title="How it works">
        <p>
          The app opens on the list of interviews. You press New interview to
          start.
        </p>
        <Step
          text={
            <p>
              You give the interview a title, a job role and a short
              description, then save it.
            </p>
          }
          noteTitle="Why a description?"
          note="The AI page fills itself in from the role and description, so you do not type them twice. The cost is one more box to fill in at the start."
        >
          <Photo
            picture={{ src: create, width: 1460, height: 1000 }}
            phonePictures={[{ src: createPhone, width: 935, height: 1000 }]}
            alt="Form for a new interview"
          />
        </Step>
        <Step
          flip
          text={
            <>
              <p>
                Next, you add questions. You can write your own, or ask AI for
                up to 10. You choose how hard they are, or ask for a mix.
              </p>
              <p className="only-on-phone">
                The suggestions appear below the form, each with a tick box.
              </p>
            </>
          }
          noteTitle="Why a preview?"
          note="AI can get it wrong. You see the suggestions first, untick the weak ones and add the rest. The cost is one extra step."
        >
          <Photo
            picture={{ src: ai, width: 1770, height: 625 }}
            phonePictures={[
              { src: aiPhone, width: 867, height: 620 },
              { src: aiTickPhone, width: 867, height: 188 },
            ]}
            alt="AI suggestions with tick boxes and difficulty labels"
          />
        </Step>
        <Step
          text={
            <p>
              Then you add your applicants. Each one gets their own link, which
              you copy and send.
            </p>
          }
          noteTitle="Why a link?"
          note="Applicants do not need an account or a password. The cost is that anyone with the link can open that interview."
        >
          <Photo
            picture={{ src: applicants, width: 980, height: 430 }}
            alt="Status of two made-up applicants, each with a Copy link button"
          />
        </Step>
        <Step
          flip
          text={
            <p>
              The applicant sees one question at a time. They can type, or
              record and get a rough written version to fix before they move on.
            </p>
          }
          noteTitle="Why only text?"
          note="The app saves the written answer, not the voice. Text is quicker to read, but you lose how it was said."
        >
          <Photo
            picture={{ src: answer, width: 1450, height: 880 }}
            alt="An applicant answering question 1 of 5"
          />
        </Step>
        <p>
          After the last question, the applicant sees a thank you page. If the
          microphone is blocked, the app tells them to type instead.
        </p>
      </CaseStudySection>

      <CaseStudySection title="How I built it">
        <TextAndPicture pictureOnLeft>
          <div>
            <p>
              The pages are built with <strong>React</strong>, a tool for making
              interactive web pages. <strong>Supabase</strong> is the online
              database. <strong>OpenRouter</strong> is a service that connects
              the app to AI models. The site runs on Vercel.
            </p>
            <p>
              The first version kept its data on a practice server on my own
              computer. Six months later I moved it to Supabase, so that other
              people could use the app. I had to rewrite the code that loads and
              saves everything.
            </p>
            <p>
              The most interesting part is tidying the AI’s reply. AI does not
              always answer in the format you ask for. The app cuts away any
              extra text, removes repeated questions and fixes the difficulty
              labels before you see them.
            </p>
            <p>
              Want the full code?{' '}
              <ExternalLink href={codeUrl}>
                See the whole app on GitHub
              </ExternalLink>
            </p>
          </div>
          <SystemDiagram />
        </TextAndPicture>
      </CaseStudySection>

      <CaseStudySection title="What I made">
        <p>
          A live web app that takes an interview from the first question to the
          last answer. Recruiters can add interviews, questions and applicants,
          and applicants only need a link. The results page still needs work on
          how it shows names, so I have not shown it here.
        </p>
      </CaseStudySection>

      <CaseStudySection title="What I learned">
        <p>
          This was my first time putting an app online by myself. I set up the
          database in Supabase, hosted the site on Vercel and connected a free
          AI service with an API key, a private code that lets one app use
          another.
        </p>
        <p>
          I learned how these parts fit together, and that going live is a
          project of its own.
        </p>
      </CaseStudySection>
    </CaseStudyLayout>
  )
}

export default OpenHire
