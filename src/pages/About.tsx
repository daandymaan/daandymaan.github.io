import { PageHeader } from '../Layout.tsx'
import { site } from '../site.ts'
import type { PageProps } from '../types.ts'

const arms = [
  'M49.2 34.0L49.0 33.6L48.9 33.1L49.0 32.5L49.4 31.9L49.9 31.4L50.6 31.0L51.5 30.8L52.5 30.9L53.6 31.3L54.5 31.9L55.4 32.8L56.0 34.0L56.4 35.4L56.4 36.9L56.1 38.5L55.3 40.1L54.2 41.5L52.7 42.6L50.9 43.4L48.8 43.8L46.6 43.7L44.4 43.2L42.4 42.0L40.5 40.4L39.0 38.4L38.0 35.9L37.5 33.2L37.7 30.4L38.5 27.6L39.9 24.9L42.0 22.6L44.6 20.7L47.6 19.5L51.0 18.9L54.5 19.1L57.9 20.0L61.1 21.8L64.0 24.2L66.3 27.4L67.8 31.0L68.6 35.0L68.4 39.1L67.3 43.2L65.3 47.1L62.4 50.4L58.8 53.2L54.6 55.1L50.0 56.0',
  'M69.4 66.3L69.9 66.3L70.4 66.5L70.9 66.9L71.2 67.5L71.4 68.2L71.3 69.1L71.0 69.9L70.5 70.7L69.6 71.5L68.6 72.0L67.4 72.3L66.0 72.2L64.6 71.8L63.3 71.1L62.1 70.0L61.1 68.6L60.5 66.9L60.3 65.0L60.5 63.0L61.1 61.1L62.3 59.2L63.9 57.6L65.9 56.4L68.2 55.6L70.8 55.3L73.4 55.6L76.0 56.6L78.3 58.1L80.4 60.2L81.9 62.8L82.9 65.8L83.2 68.9L82.8 72.2L81.7 75.4L79.8 78.3L77.2 80.8L74.1 82.8L70.5 84.0L66.7 84.4L62.7 83.9L58.9 82.6L55.4 80.4L52.4 77.4L50.1 73.7L48.6 69.6L48.0 65.1L48.5 60.5L50.0 56.0',
  'M31.4 67.7L31.1 68.1L30.7 68.4L30.1 68.6L29.4 68.6L28.7 68.4L28.0 67.9L27.4 67.2L27.0 66.3L26.8 65.3L26.9 64.1L27.2 62.9L27.9 61.8L29.0 60.8L30.3 60.0L31.8 59.5L33.5 59.4L35.3 59.6L37.1 60.4L38.7 61.5L40.1 63.1L41.1 65.0L41.7 67.2L41.7 69.6L41.2 72.0L40.2 74.3L38.6 76.4L36.5 78.2L34.0 79.5L31.2 80.2L28.1 80.3L25.1 79.6L22.2 78.3L19.5 76.3L17.4 73.7L15.8 70.6L14.9 67.1L14.8 63.5L15.5 59.8L17.1 56.2L19.4 53.1L22.5 50.4L26.2 48.5L30.3 47.4L34.6 47.2L39.0 48.0L43.1 49.8L46.9 52.5L50.0 56.0',
]

function TripleSpiral({ lit }: { lit: number }) {
  // The lit arm is drawn last, so that it lies on top where the arms join.
  const ordered = [...arms.filter((_, arm) => arm !== lit), arms[lit]]
  return (
    <svg
      viewBox="0 0 100 100"
      width={96}
      height={96}
      fill="none"
      strokeWidth={3.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ordered.map((d) => (
        <path key={d} d={d} stroke={d === arms[lit] ? '#f2f2f2' : '#4a4a4a'} />
      ))}
    </svg>
  )
}

export function About(_: PageProps<'about'>) {
  return (
    <>
      <PageHeader title="About" turn={1} />
      <article>
        <div className="lead">
          <p className="result">
            I’m an Irish software engineer living in Berlin. I find out what the real problem is, then build something that fixes it.
          </p>
          <img src="/profile.webp" width={340} height={302} alt="Dan Simons, smiling, in a light short-sleeved shirt" />
        </div>
        <h2>Why the three spirals</h2>
        <p>
          The shape carved into the cubes is a triskelion, or triple spiral. The most famous one is at Newgrange, a tomb in Ireland that is older than the pyramids and about a 30-minute drive from my family home. I chose it because I’m Irish, and because its three spirals match the three parts of how I work.
        </p>
        <ol className="spirals">
          <li>
            <TripleSpiral lit={0} />
            <div>
              <h3>Understand the problem</h3>
              <p>I look closely at how things work today and where they go wrong before I suggest anything.</p>
            </div>
          </li>
          <li>
            <TripleSpiral lit={1} />
            <div>
              <h3>Talk it through</h3>
              <p>I go back and forth with the people who have the problem, until we agree on what they really want to solve.</p>
            </div>
          </li>
          <li>
            <TripleSpiral lit={2} />
            <div>
              <h3>Build it</h3>
              <p>Then I write the software, put it live and make sure it does the job.</p>
            </div>
          </li>
        </ol>
        <p>
          The spirals join in the middle because the work does too. Building something usually raises a new question, and that starts the next conversation.
        </p>
        <h2>How I got here</h2>
        <p>
          I started with a software development course at Blackrock Further Education Institute, then studied computer science at TU Dublin. I made games along the way, and one of them won an award at GamesFleadh.
        </p>
        <p>
          I spent six years at Ericsson, working on internal tools, automation and servers that hundreds of engineers relied on. Since then I’ve built systems for small businesses, from pottery studios to a trades contractor.
        </p>
        <h2>The short version</h2>
        <dl>
          <dt>Based in</dt>
          <dd>{site.location}</dd>
          <dt>Languages</dt>
          <dd>English (native), German (learning)</dd>
          <dt>Education</dt>
          <dd>
            BSc (Hons) Computer Science, TU Dublin, 2021
            <br />
            Software Development, Blackrock Further Education Institute, 2017
          </dd>
          <dt>Certification</dt>
          <dd>CompTIA CySA+, 2026</dd>
          <dt>Awards</dt>
          <dd>
            Project with Most Commercial Potential, TU Dublin Hothouse, 2021
            <br />
            Best Final Year Project Using Emerging Technology, Fidelity Investments, 2021
            <br />
            Best Visual Engineering, GamesFleadh, 2019
          </dd>
        </dl>
      </article>
    </>
  )
}
