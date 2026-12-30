import cvPerch from '../assets/cvperch.webp';

export function Projects() {
  return (
    <section className="projects" id="projects">
      <h2>Projects</h2>
      <div className="feature">
        <div className="copy">
          <h3>CVPerch</h3>
          <p>A free CV builder, live at cvperch.com. You see the finished page as you type, and you can download your CV without an account. It's my own full-stack project in TypeScript, React, Node.js, Express and MongoDB.</p>
          <ul>
            <li>There are fourteen designs, and the text moves with you when you switch.</li>
            <li>Job match shows which skills in an ad the CV mentions, and which it doesn't.</li>
            <li>The PDF keeps real text, so hiring software can read it.</li>
            <li>A share link opens the CV without the phone number or address, and can be turned off at any time.</li>
          </ul>
          <p className="actions"><a className="btn" href="https://cvperch.com/">Open CVPerch</a></p>
        </div>
        <div className="shot">
          <img src={cvPerch} width="1404" height="838" loading="lazy" alt="CVPerch's home page with sample data: the form on the left, and the CV it fills in on the right" />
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
          <h3>Optional route parameters in NestJS</h3>
          <p>Three ways to write them, what each one does to your Swagger docs, and the bug I fixed in NestJS Swagger along the way.</p>
          <p><a className="link" href="/writing/nestjs-optional-route-parameter-swagger/">Read the article</a></p>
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
