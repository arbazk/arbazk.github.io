const skills = {
  Frontend: 'React 19, Next.js, Redux Toolkit, React Query, Material UI, Tailwind CSS, HTML and CSS',
  Backend: 'Node.js, Express, REST APIs, GraphQL, FastAPI (working knowledge)',
  Languages: 'TypeScript, JavaScript, Python, SQL',
  Cloud: 'AWS Lambda, AppSync and CDK, Docker, Bitbucket Pipelines, Azure (working exposure)',
  Data: 'MongoDB, PostgreSQL (working knowledge)',
  Testing: 'Playwright, Jest, React Testing Library',
  Security: 'Okta sign-in and MFA, JWT, Snyk',
  AI: 'RAG, vector search and MCP (applied familiarity), GitHub Copilot. Learning LangChain and LangGraph now.',
};

export function Skills() {
  return (
    <section className="skills" id="skills">
      <h2>What I work with</h2>
      <dl>
        {Object.entries(skills).map(([area, list]) => <div key={area}><dt>{area}</dt><dd>{list}</dd></div>)}
      </dl>
      <div className="also">
        <article>
          <h3>Education</h3>
          <p>B.E. in Computer Engineering, Mumbai University, 2017 to 2020.</p>
        </article>
        <article>
          <h3>Languages</h3>
          <p>English, Hindi and Marathi.</p>
        </article>
      </div>
    </section>
  );
}
