import { Contact } from './components/Contact';
import { Hero } from './components/Hero';
import { Job } from './components/Job';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Timeline } from './components/Timeline';
import { jobs } from './jobs';

export function App() {
  return (
    <>
      <a className="skip" href="#work">Skip to my work</a>
      <nav className="nav" aria-label="Main">
        <a className="nav-name" href="#top">Arbaz Khan</a>
        <a href="#work">Work</a>
        <a className="wide-only" href="#projects">Projects</a>
        <a href="#skills">Skills</a>
        <a className="wide-only" href="/freelance/">Freelance</a>
        <a href="#contact">Contact</a>
      </nav>
      <main>
        <Hero />
        <Timeline />
        <section className="note" id="work">
          <h2>Work</h2>
          <p>Each job has a small demo to try, made for this page with sample data. None of it is client code.</p>
        </section>
        {jobs.map((job) => <Job key={job.id} job={job} />)}
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer>
        <p>Arbaz Khan</p>
        <p><a href="#top">Back to the top</a></p>
      </footer>
    </>
  );
}
