import { compose, email, EMAIL, NEEDS, TIMES, whatsapp } from './message';

const views = [
  { id: 'write', label: 'Write', src: '/freelance/cvperch-write.webp', alt: 'CVPerch with sample data: a form on the left, and the CV it fills in on the right' },
  { id: 'design', label: 'Design', src: '/freelance/cvperch-design.webp', alt: 'CVPerch showing the same CV in six designs, with a row of colours to choose from' },
  { id: 'improve', label: 'Improve', src: '/freelance/cvperch-improve.webp', alt: 'CVPerch giving a CV 86 points out of 100, with three things to improve and a button to fix each one' },
];

const builds = [
  { title: 'Web apps and dashboards', text: 'Customer accounts, admin panels and live data. I built account features for a UK pensions website and scheduling dashboards for aviation.', link: ['/#wipro', 'Try the pensions demo'] },
  { title: 'Online stores and booking sites', text: 'Search, filters, stock and orders, with payment and shipping services connected. I built several in React and Next.js.', link: ['/#techmodulus', 'Try the trip search'] },
  { title: 'Schedules and calendars', text: 'Boards where people drag work into place and see clashes at once. I built a Gantt-chart library for flight and crew scheduling.', link: ['/#laminaar', 'Try the flight board'] },
  { title: 'Faster React and Next.js sites', text: 'I cut load times by about 30% on a lending platform, with server-side rendering and by sending less code to the browser.', link: ['/#neosoft', 'Try the loan calculator'] },
  { title: 'APIs and sign-in', text: 'Node.js and Express APIs, GraphQL, sign-in and multi-factor checks, with PostgreSQL or MongoDB behind them.' },
  { title: 'Fixes in code you already have', text: 'Bugs, slow pages, missing tests and upgrades. You keep your code, and I explain what I changed.' },
];

const fixes = [
  { project: 'NestJS Swagger', text: 'API docs no longer list a parameter on addresses that don\'t have it.', url: 'https://github.com/nestjs/swagger/pull/4421' },
  { project: 'TanStack AI', text: 'Pressing Stop now cancels the AI model\'s request on Cloudflare.', url: 'https://github.com/TanStack/ai/pull/2689' },
  { project: 'FastMCP', text: 'Tools for AI assistants can reach their database and storage on Cloudflare.', url: 'https://github.com/punkpeye/fastmcp/pull/756' },
];

const steps = [
  { title: 'You send a message', text: 'Tell me what you need and by when. A link or a sketch helps.' },
  { title: 'We agree on it in writing', text: 'I ask questions, then write down what\'s included, the price and the dates. Nothing starts before you say yes.' },
  { title: 'You see it as it grows', text: 'You get a link to a working version early, so you can change your mind while changes are still small.' },
  { title: 'It\'s yours', text: 'The code goes into your own account, with notes on how to run it and change it.' },
];

export function Freelance() {
  const text = compose([]);
  return (
    <>
      <a className="skip" href="#build">Skip to what I build</a>
      <nav className="nav" aria-label="Main">
        <a className="nav-name" href="/">Arbaz Khan</a>
        <a className="wide-only" href="#build">What I build</a>
        <a className="wide-only" href="#proof">Proof</a>
        <a className="wide-only" href="#steps">How it works</a>
        <a className="nav-btn" href="#message-me">Message me</a>
      </nav>
      <main className="freelance">
        <section className="open" id="top">
          <div className="open-text">
            <h1>Freelance React and Next.js developer</h1>
            <p className="lead">I build web apps, online stores and booking sites, from the screens to the API behind them.</p>
            <p className="actions">
              <a className="btn go" href={whatsapp(text)}>Message me on WhatsApp</a>
              <a className="link" href={email(text)}>Email me</a>
            </p>
            <ul className="facts">
              <li><b>6+ years</b> in React, Node.js and TypeScript</li>
              <li><b>Remote</b>, on Gulf time (GMT+4)</li>
              <li><b>No agency in between</b>, you talk to me</li>
            </ul>
          </div>
          <figure className="product">
            <fieldset className="window">
              <legend className="sr">See CVPerch, a CV builder I made</legend>
              {views.map(({ id, label }, i) => (
                <label key={id} className="tab">
                  <input type="radio" name="view" value={id} defaultChecked={i === 0} />{label}
                </label>
              ))}
              <a className="visit" href="https://cvperch.com/"><span className="wide-only">Open </span>cvperch.com</a>
              <div className="views">
                {views.map(({ id, src, alt }, i) => (
                  <img key={id} className={id} src={src} width="1411" height="722" alt={alt} {...(i === 0 ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })} />
                ))}
              </div>
            </fieldset>
            <figcaption>CVPerch, my own CV builder, live and free to use. Press a tab to look around.</figcaption>
          </figure>
        </section>

        <section className="block" id="build">
          <h2>What I build</h2>
          <div className="grid">
            {builds.map(({ title, text: about, link }) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{about}</p>
                {link && <p><a className="link" href={link[0]}>{link[1]}</a></p>}
              </article>
            ))}
          </div>
          <p className="fit">I'm a good fit if you're a founder who needs a first version, a small business that has outgrown its spreadsheets, or a team that needs one more developer.</p>
        </section>

        <section className="block" id="proof">
          <h2>Check my work first</h2>
          <div className="grid two">
            <article>
              <h3>A product you can use today</h3>
              <p>CVPerch is live, and you can make a CV without an account. It has fourteen designs, a live preview, a CV score, and PDF and Word downloads. It's my own full-stack project in TypeScript, React, Node.js, Express and MongoDB.</p>
              <p><a className="link" href="https://cvperch.com/">Open CVPerch</a></p>
            </article>
            <article>
              <h3>Work for well-known names</h3>
              <p>In my full-time jobs I worked on software for Moneycontrol, Saudi Aramco's A'amer platform and the UK pensions group Phoenix. Each one has a small demo you can play with.</p>
              <p><a className="link" href="/#work">See the jobs and demos</a></p>
            </article>
          </div>
          <h3 className="sub">Code that other teams reviewed and accepted</h3>
          <ul className="fixes">
            {fixes.map(({ project, text: about, url }) => (
              <li key={project}><b>{project}</b><span>{about}</span><a className="link" href={url}>See the change<span className="sr"> in {project}</span></a></li>
            ))}
          </ul>
        </section>

        <section className="block" id="steps">
          <h2>How it works</h2>
          <ol className="steps">
            {steps.map(({ title, text: about }) => <li key={title}><h3>{title}</h3><p>{about}</p></li>)}
          </ol>
        </section>

        <section className="block ask" id="message-me">
          <div className="panel">
            <form id="picks">
              <h2>What do you need?</h2>
              <fieldset>
                <legend>Pick any that fit</legend>
                {NEEDS.map((need) => <label key={need} className="pick"><input type="checkbox" name="need" value={need} />{need}</label>)}
              </fieldset>
              <fieldset>
                <legend>When?</legend>
                {TIMES.map((time) => <label key={time} className="pick"><input type="radio" name="time" value={time} />{time}</label>)}
              </fieldset>
            </form>
            <div className="note-out">
              <p className="hint">Your message, ready to finish and send:</p>
              <p id="message" role="status">{text.trim()}</p>
              <p className="actions">
                <a className="btn go" id="send-whatsapp" href={whatsapp(text)}>Open it in WhatsApp</a>
                <a className="link" id="send-email" href={email(text)}>Send it by email</a>
              </p>
              <p className="hint">Or write to <a className="link" href={`mailto:${EMAIL}`}>{EMAIL}</a>. I'll give you a price once I know what you need.</p>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <p>Arbaz Khan</p>
        <p><a href="/">See my full portfolio</a></p>
      </footer>
    </>
  );
}
