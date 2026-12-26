import type { JobEntry } from '../jobs';
import { vars } from '../lib/dom';
import { Demo } from './Demo';

export function Job({ job }: { job: JobEntry }) {
  const points = <ul>{job.points.map((point) => <li key={point}>{point}</li>)}</ul>;
  const intro = (
    <>
      <h3>{job.title}</h3>
      <p className="role"><b>{job.role}</b><br />{job.when}</p>
      <p className="tech"><span className="sr">Built with </span>{job.tech}</p>
      {job.story.map((text) => <p key={text}>{text}</p>)}
    </>
  );
  return (
    <section className="job" id={job.id} style={vars({ '--s': job.from, '--e': job.to })}>
      <div className="when" aria-hidden="true"><i /></div>
      <div className={job.wide ? 'job-in' : 'job-in split'}>
        {job.wide
          ? <div className="copy wide"><div>{intro}</div>{points}</div>
          : <div className="copy">{intro}{points}</div>}
        <Demo id={`demo-${job.id}`} caption={job.caption}><job.Demo /></Demo>
      </div>
    </section>
  );
}
