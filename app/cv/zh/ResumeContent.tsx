import { Fragment } from "react";

type Entry = { heading: string[]; dates: string; lines: string[][] };
export type Profile = {
  name: string;
  target: string;
  availability: string;
  phone: string;
  email: string;
  education: Entry[];
  internships: Entry[];
  awards: [string, string][];
};

export type ResumePaper = {
  title: string;
  authors: string;
  venue: string;
  details: string;
};

export type ResumeBundle = {
  resume: { profile: Profile; portrait: string; papers: ResumePaper[] };
  pdf: string;
};

function Entries({ entries }: { entries: Entry[] }) {
  return (
    <ul>
      {entries.map(({ heading, dates, lines }) => (
        <li key={heading[0]}>
          <div className="degree-line">
            <h3>{heading.map((text) => <span key={text}>{text}</span>)}</h3>
            {dates && <span>{dates}</span>}
          </div>
          {lines.map((line) => (
            <p className="education-facts" key={line[0]}>
              {line.map((fact) => <span key={fact}>{fact}</span>)}
            </p>
          ))}
        </li>
      ))}
    </ul>
  );
}

export function ResumeContent({ resume }: { resume: ResumeBundle["resume"] }) {
  const { profile, portrait, papers } = resume;
  return (
    <>
      <header className="resume-heading">
        <div>
          <h1>{profile.name}</h1>
          <p className="resume-target">
            <span>{profile.target}</span><span>{profile.availability}</span>
          </p>
          <p className="resume-contact">
            <span>{profile.phone}</span><span>{profile.email}</span>
          </p>
        </div>
        {/* The portrait stays in the encrypted file, outside public image paths. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={portrait} alt={profile.name} width="148" height="207" />
      </header>

      <section>
        <h2>教育经历</h2>
        <Entries entries={profile.education} />
      </section>
      <section>
        <h2>实习经历</h2>
        <Entries entries={profile.internships} />
      </section>
      <section>
        <h2>论文</h2>
        <ul className="resume-papers" lang="en">
          {papers.map(({ title, authors, venue, details }) => (
            <li key={title}>
              {authors.split(/(P\. Zhang)/).map((part, i) =>
                part === "P. Zhang" ? <strong key={i}>{part}</strong> : part
              )}{" "}
              <span>{title}</span>.{" "}
              <cite>{venue && <strong>{venue}</strong>}{details}</cite>.
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2>荣誉奖项</h2>
        <dl>
          {profile.awards.map(([label, value]) => (
            <Fragment key={label}><dt>{label}</dt><dd>{value}</dd></Fragment>
          ))}
        </dl>
      </section>
    </>
  );
}
