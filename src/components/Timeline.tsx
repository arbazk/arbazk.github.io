import { useState } from 'react';
import { FIRST_YEAR, jobs, LAST_YEAR, SKILLS, type Skill } from '../jobs';
import { vars } from '../lib/dom';

const years = Array.from({ length: LAST_YEAR - FIRST_YEAR }, (_, i) => FIRST_YEAR + i);
const oldestFirst = jobs.toReversed();

export function Timeline() {
  const [picked, setPicked] = useState<Skill | null>(null);
  const used = oldestFirst.filter((job) => !picked || job.skills.includes(picked));

  return (
    <section className="career" id="career">
      <h2>Six years on one timeline</h2>
      <div className="gantt" id="gantt">
        <div className="axis" aria-hidden="true">
          {years.map((year) => (
            <span key={year} style={vars({ '--y': year })}>
              <b className="long">{year}</b>
              <b className="short">{`’${year % 100}`}</b>
            </span>
          ))}
        </div>
        {oldestFirst.map((job) => (
          <a
            key={job.id}
            className={['row', job.label, !used.includes(job) && 'off'].filter(Boolean).join(' ')}
            href={`#${job.id}`}
            style={vars({ '--s': job.from, '--e': job.to })}
          >
            <span className="bar" />
            <span className="who"><b>{job.short}</b> <span>{job.about}</span></span>
          </a>
        ))}
      </div>
      <div className="used">
        <p id="used-label">Pick a skill to see where I used it</p>
        <div className="chips" role="group" aria-labelledby="used-label">
          {SKILLS.map((skill) => (
            <button key={skill} type="button" aria-pressed={skill === picked} onClick={() => setPicked(skill === picked ? null : skill)}>
              {skill}
            </button>
          ))}
        </div>
        <p className="sr" role="status">{picked && `${picked}: ${used.map((job) => job.short).join(', ')}`}</p>
      </div>
    </section>
  );
}
