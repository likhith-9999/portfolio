import type { ReactNode } from "react";
import { ArrowUpRight, Trophy } from "lucide-react";
import { Header } from "@/components/header";
import {
  role,
  intro,
  jobs,
  writing,
  technologies,
  email,
  socials,
} from "@/content";

function Section({
  title,
  children,
  id = title.toLowerCase(),
}: {
  title: string;
  children: ReactNode;
  id?: string;
}) {
  return (
    <section id={id} aria-labelledby={id + "-heading"}>
      <h2 id={id + "-heading"}>{title}</h2>
      <div>{children}</div>
    </section>
  );
}
function Action({
  href,
  children,
  primary = false,
}: {
  href: string;
  children: ReactNode;
  primary?: boolean;
}) {
  const blank = href.startsWith("https:") || href.endsWith(".pdf");
  return (
    <a
      className={primary ? "action primary" : "action"}
      href={href}
      target={blank ? "_blank" : undefined}
      rel={blank ? "noopener noreferrer" : undefined}
    >
      {children}
      <ArrowUpRight aria-hidden size={18} />
    </a>
  );
}

export default function Home() {
  return (
    <div id="top">
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Header />
      <main id="main" className="wrap">
        <div className="hero">
          <h1>
            Likhith Reddy
            <br />
            Chennareddy.
          </h1>
          <p className="role">{role}</p>
          <p>Hyderabad, India</p>
          <p className="intro">{intro}</p>
          <div className="actions">
            <Action primary href="/likhith-reddy-chennareddy.pdf">
              View résumé
            </Action>
            <Action href="#contact">Get in touch</Action>
          </div>
        </div>
        <Section title="Experience">
          {jobs.map((job) => (
            <article key={job.title}>
              <div className="entry">
                <h3>{job.title}</h3>
                <span>WaveMaker Inc.</span>
                <span className="date">{job.dates}</span>
              </div>
              <p>{job.description}</p>
              {job.results && (
                <ul className="metrics">
                  {job.results.map(([value, caption]) => (
                    <li key={value}>
                      <strong>{value}</strong> {caption}
                    </li>
                  ))}
                </ul>
              )}
            </article>
          ))}
        </Section>
        <Section title="Recognition">
          <div className="pair">
            <Trophy aria-hidden size={34} strokeWidth={1.35} />
            <div>
              <h3>First prize · WaveMaker Hackathon</h3>
              <p>
                I built an AI assistant that finds relevant application logs and
                uses them to help developers diagnose errors.
              </p>
            </div>
          </div>
        </Section>
        <Section title="Writing">
          <ol>
            {writing.map(([title, summary], index) => (
              <li key={title} className="pair">
                <span aria-hidden className="number">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3>{title}</h3>
                  <p>{summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </Section>
        <Section title="About">
          <p>
            I studied mechanical engineering at NIT Andhra Pradesh and chose a
            career in software. I like tracing what happens after a click, from
            the interface to the server and back.
          </p>
          <p>
            These days, I’m exploring system design and how AI can help
            developers investigate problems in their apps.
          </p>
          <div className="entry education">
            <h3>B.Tech in Mechanical Engineering</h3>
            <span>NIT Andhra Pradesh</span>
            <span className="date">2019 – 2023</span>
          </div>
        </Section>
        <Section title="Technologies">
          <dl>
            {Object.entries(technologies).map(([group, list]) => (
              <div key={group}>
                <dt>{group}</dt>
                <dd>{list}</dd>
              </div>
            ))}
          </dl>
        </Section>
        <Section id="contact" title="Get in touch">
          <Action href={"mailto:" + email}>{email}</Action>
          <div className="actions">
            {Object.entries(socials).map(([label, url]) => (
              <Action key={url} href={url}>
                {label}
              </Action>
            ))}
          </div>
        </Section>
      </main>
    </div>
  );
}
