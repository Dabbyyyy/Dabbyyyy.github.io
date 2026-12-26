import poster from '../../assets/images/projects/ticket-tailor/case-study/clip-poster.jpg'
import clubs from '../../assets/images/projects/ticket-tailor/case-study/clubs.jpg'
import confirm from '../../assets/images/projects/ticket-tailor/case-study/confirm.jpg'
import createClub from '../../assets/images/projects/ticket-tailor/case-study/create-club.jpg'
import eventMap from '../../assets/images/projects/ticket-tailor/case-study/event-map.jpg'
import interests from '../../assets/images/projects/ticket-tailor/case-study/interests.jpg'
import manageEvents from '../../assets/images/projects/ticket-tailor/case-study/manage-events.jpg'
import prototypeRole from '../../assets/images/projects/ticket-tailor/case-study/prototype-role.jpg'
import prototypeSignIn from '../../assets/images/projects/ticket-tailor/case-study/prototype-sign-in.jpg'
import prototypeSignUp from '../../assets/images/projects/ticket-tailor/case-study/prototype-sign-up.jpg'
import prototypeTopics from '../../assets/images/projects/ticket-tailor/case-study/prototype-topics.jpg'
import rsvp from '../../assets/images/projects/ticket-tailor/case-study/rsvp.jpg'
import signUp from '../../assets/images/projects/ticket-tailor/case-study/sign-up.jpg'
import topics from '../../assets/images/projects/ticket-tailor/case-study/topics.jpg'
import clip from '../../assets/videos/projects/ticket-tailor/case-study-clip.mp4'
import CaseStudyIntro from '../../components/CaseStudyIntro/CaseStudyIntro'
import CaseStudyLayout from '../../components/CaseStudyLayout/CaseStudyLayout'
import CaseStudySection, {
  PhotoPairs,
  TextAndPicture,
} from '../../components/CaseStudySection/CaseStudySection'
import Clip from '../../components/Clip/Clip'
import ExternalLink from '../../components/ExternalLink'
import Photo from '../../components/Photo/Photo'
import ShortVersion from '../../components/ShortVersion/ShortVersion'
import Step from '../../components/Step/Step'
import { ProblemDiagram, SystemDiagram } from './diagrams/TicketTailorDiagrams'

const codeUrl = 'https://github.com/CSSE6400/2026-Prac3-TicketTailor'

const facts = [
  {
    label: 'Team',
    value: '6 software engineers, The University of Queensland',
  },
  { label: 'Date', value: 'Apr 2026 to Jun 2026' },
  {
    label: 'Tech stack',
    value: 'React, TypeScript, Tailwind CSS, AWS Cognito',
  },
  {
    label: 'Code',
    value: <ExternalLink href={codeUrl}>see the full app on GitHub</ExternalLink>,
  },
  {
    label: 'Demo',
    value: (
      <ExternalLink href="https://www.youtube.com/watch?v=EuzgOqQheBc">
        watch the team’s demo video
      </ExternalLink>
    ),
  },
]

function TicketTailor() {
  return (
    <CaseStudyLayout slug="ticket-tailor">
      <CaseStudyIntro
        tagline="Sign-up and account pages for a campus events app"
        facts={facts}
      >
        <Clip
          video={clip}
          poster={{ src: poster, width: 1116, height: 762 }}
          label="Signing up, confirming an email, signing in and picking topics"
          caption="From sign up to picking topics, in our demo video (15 seconds, no sound)"
        />
      </CaseStudyIntro>

      <ShortVersion
        problem="You need an account before you can see any events, and it is easy to get stuck between signing up and signing in."
        myPart="I designed and built the sign-up, email confirmation, sign-in and topics pages on my own, and worked on account settings, clubs and notifications with teammates."
        result="The full path from a new account to the first sign-in works, and it is in the team’s final app."
      />

      <CaseStudySection title="What is Ticket Tailor?">
        <p>
          Ticket Tailor is a web app that helps university students find club
          events. Clubs create and manage their events in it. Students find them
          on a map, say if they are going or interested, and save them to their
          own calendar.
        </p>
        <Photo
          picture={{ src: eventMap, width: 1896, height: 822 }}
          alt="Map of Brisbane with event pins and a panel to filter them"
          caption="Students find events on a map."
        />
        <PhotoPairs>
          <Photo
            picture={{ src: rsvp, width: 1748, height: 758 }}
            alt="Window for replying to an event invitation, set to Going"
            caption="They say if they are going."
          />
          <Photo
            picture={{ src: manageEvents, width: 1896, height: 822 }}
            alt="Page for editing an event, with a list of who is coming"
            caption="Clubs edit their events and see who is coming."
          />
        </PhotoPairs>
        <p>
          My teammates built these three pages. All the pictures here are from
          our demo video.
        </p>
      </CaseStudySection>

      <CaseStudySection title="The problem">
        <TextAndPicture>
          <div>
            <p>
              You cannot see the events, the map or your clubs until you have an
              account.
            </p>
            <p>
              Getting one takes a few steps. You fill in a form, wait for an
              email, type in a code, and then sign in. If you close the page
              halfway, you can end up with an account that you cannot use.
            </p>
            <p>
              So the pages had to be clear, and they had to help people who left
              partway through.
            </p>
          </div>
          <ProblemDiagram />
        </TextAndPicture>
      </CaseStudySection>

      <CaseStudySection title="My part">
        <p>This was a team of 6.</p>
        <p>
          <strong>On my own:</strong> I designed and built the sign-up, email
          confirmation, sign-in and topics pages, and the form parts they share.
          I also connected them to AWS Cognito, Amazon’s service for user
          accounts.
        </p>
        <p>
          <strong>With teammates:</strong> I built the first versions of the
          account settings, create a club and notifications pages, and teammates
          added to them. I also added the notifications you get when you RSVP.
          We shared the code that connects accounts, clubs, events and RSVPs to
          the backend.
        </p>
        <p>
          <strong>Made by teammates:</strong> the backend and cloud setup, the
          map, the home and explore pages, and the event management tools.
        </p>
        <PhotoPairs>
          <Photo
            picture={{ src: clubs, width: 1893, height: 640 }}
            alt="Account settings with a list of clubs and two privacy choices"
            caption="Your clubs and privacy choices in account settings. I built the first version, and teammates added the roles and member list."
          />
          <Photo
            picture={{ src: createClub, width: 1210, height: 732 }}
            alt="Form with a club name, description and category"
            caption="The create a club form. I built it, with small changes from teammates."
          />
        </PhotoPairs>
      </CaseStudySection>

      <CaseStudySection title="My prototypes">
        <p>
          I designed the pages as prototypes in Figma before I built them.
        </p>
        <PhotoPairs>
          <Photo
            picture={{ src: prototypeSignIn, width: 1400, height: 830 }}
            alt="Prototype of the sign-in page"
            caption="1. Sign in"
          />
          <Photo
            picture={{ src: prototypeSignUp, width: 1400, height: 830 }}
            alt="Prototype of the sign-up page"
            caption="2. Sign up"
          />
          <Photo
            picture={{ src: prototypeRole, width: 1400, height: 830 }}
            alt="Prototype page for choosing between User and Committee"
            caption="3. Pick your role"
          />
          <Photo
            picture={{ src: prototypeTopics, width: 1400, height: 830 }}
            alt="Prototype page for choosing topics you are interested in"
            caption="4. Pick your topics"
          />
        </PhotoPairs>
        <p>
          The final pages keep the same layout, with two main changes. I added a
          page to confirm your email. I also dropped the role page. We first
          planned roles that control who can make events. Later, we changed it
          so that the person who creates a club can make events for it.
        </p>
      </CaseStudySection>

      <CaseStudySection title="How it works">
        <p>
          The app opens on the sign-in page. If you are new, you press Sign up.
        </p>
        <Step
          text={
            <p>
              You enter your email, a display name and a password. If the two
              passwords do not match, the page tells you before anything is
              sent.
            </p>
          }
          noteTitle="Why our own form?"
          note="Our own pages match the rest of the app. The cost was building every form, error and loading message myself."
        >
          <Photo
            picture={{ src: signUp, width: 778, height: 822 }}
            alt="Sign-up form with email, display name and two password boxes"
          />
        </Step>
        <Step
          flip
          text={
            <p>
              Cognito emails you a code, and you type it in here. If it does not
              arrive, you can ask for a new one. Then you sign in.
            </p>
          }
          noteTitle="What if you leave?"
          note="Sign in too early, and the app sends a new code and opens this page with your email filled in. You do not start again."
        >
          <Photo
            picture={{ src: confirm, width: 778, height: 822 }}
            alt="Confirm email page with a code box and a Resend code button"
          />
        </Step>
        <Step
          text={
            <p>
              The first time you sign in, you pick at least one topic you like.
              You can change your topics later.
            </p>
          }
          noteTitle="Why ask for topics?"
          note="The plan was to suggest events you would like. The app saves your topics, but does not make suggestions from them yet."
        >
          <Photo
            picture={{ src: topics, width: 1600, height: 782 }}
            alt="Topics page with some topics picked"
          />
        </Step>
        <Step
          flip
          text={
            <p>
              Account settings shows your details, topics and clubs in one
              place. I built the first version, and teammates added to it.
            </p>
          }
          noteTitle="Why reuse a page?"
          note="Edit interests opens the same topics page, then brings you back here. One page does both jobs."
        >
          <Photo
            picture={{ src: interests, width: 930, height: 462 }}
            alt="Interests in account settings, with an Edit interests button"
          />
        </Step>
        <p>Once you have picked your topics, the rest of the app opens.</p>
      </CaseStudySection>

      <CaseStudySection title="How I built it">
        <TextAndPicture pictureOnLeft>
          <div>
            <p>
              <strong>authService</strong> looks after your account, and{' '}
              <strong>cognitoService</strong> is the only file that talks to
              Cognito. A page guard checks each visit, and sends you to sign in,
              confirm your email or pick topics if you still need to.
            </p>
            <p>
              The most interesting part is signing in too early. Cognito
              refuses, because the email is not confirmed. Instead of only
              showing an error, the page asks for a new code and takes you to
              the right place.
            </p>
            <p>
              I chose to keep Cognito in one file over calling it from every
              page, because the app can then also run with a pretend sign-in for
              testing.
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
          Four pages that take a student from a new account to their first
          sign-in, all in the team’s final app. The first versions of account
          settings, create a club and notifications are mine too, and teammates
          built on them.
        </p>
      </CaseStudySection>

      <CaseStudySection title="What I learned">
        <p>
          I learned that signing up is more than a form. A lot of the work was
          in what happens when someone makes a mistake, leaves or comes back
          later.
        </p>
        <p>
          This was my first time using AWS Cognito. I learned how accounts,
          email codes and sign-in fit together, and why it helps to keep that
          code in one place.
        </p>
        <p>
          I also learned how much the front end and backend depend on each
          other. I had to rework the code that connects them, so next time I
          would agree on how they connect earlier.
        </p>
      </CaseStudySection>
    </CaseStudyLayout>
  )
}

export default TicketTailor
