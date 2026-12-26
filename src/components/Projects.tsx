import cvBuilder from '../assets/cv-builder.webp';

export function Projects() {
  return (
    <section className="projects" id="projects">
      <h2>Projects</h2>
      <div className="feature">
        <div className="copy">
          <h3>CV Builder</h3>
          <p>Keep a CV for each job, see it live in three designs, match it to a job ad, then download or share it. It's my own full-stack project in TypeScript, React, Node.js, Express and MongoDB.</p>
          <ul>
            <li>Job match shows which skills in an ad the CV mentions, and which it doesn't.</li>
            <li>The PDF looks like the preview and keeps real text, so hiring software can read it.</li>
            <li>A share link opens the CV without the phone number or address, and can be turned off at any time.</li>
            <li>One command starts a demo with sample data, and it needs no database. The same tests check the demo's storage and MongoDB.</li>
            <li>The API takes the owner of a CV from the sign-in token, never from the browser's request, so one user can't change another's CV.</li>
          </ul>
          <p className="actions"><a className="btn" href="https://github.com/arbazk/cv-builder">See it on GitHub</a></p>
        </div>
        <div className="shot">
          <img src={cvBuilder} width="1440" height="860" loading="lazy" alt="CV Builder with sample data: layout choices on the left, and the CV they shape on the right" />
        </div>
      </div>
      <div className="also">
        <article>
          <h3>A fix for the WordPress editor</h3>
          <p>On tablets, the page preview in the Site Editor covers part of the Pages list. I submitted a pull request that makes the two share the space. It is open and waiting for review.</p>
          <p><a className="link" href="https://github.com/WordPress/gutenberg/pull/89105">Pull request 89105 on GitHub</a></p>
        </article>
        <article>
          <h3>Python services</h3>
          <p>Small REST services in FastAPI and PostgreSQL that I built to prototype internal tools, with async endpoints and Pydantic validation.</p>
        </article>
        <article>
          <h3>Drag and drop without a library</h3>
          <p>How to build a small schedule board in React, with snapping, clash checks and keyboard support.</p>
          <p><a className="link" href="/writing/drag-and-drop-schedule-in-react/">Read the article</a></p>
        </article>
      </div>
    </section>
  );
}
