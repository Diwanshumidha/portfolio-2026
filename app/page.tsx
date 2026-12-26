import Image from "next/image";
import { Hero } from "@/components/Hero";
import { Chips, Eyebrow, idx, Lines } from "@/components/Motion";
import { Nav } from "@/components/Nav";
import { StructuredData } from "@/components/StructuredData";
import { RevealOnScroll } from "@/components/Reveal";
import { Toolbox } from "@/components/Toolbox";
import { Veil } from "@/components/Veil";
import { Work } from "@/components/Work";
import { experience, facts, fit, links, principles, services, stats } from "@/lib/content";
import portrait from "@/public/img/hero-tall.jpg";

export default function Home() {
  return (
    <>
      <StructuredData />
      <Veil />
      <Nav />
      <Hero />
      <main>
        <section className="welcome" id="welcome">
          <div className="wrap">
            <Eyebrow>Welcome</Eyebrow>
            <Lines
              className="big"
              lines={[
                <>Hi, I&apos;m Diwanshu</>,
                <>
                  I make software <em>easy to use</em>
                </>,
                <>and hard to break</>,
              ]}
            />
            <div className="cols">
              <div>
                <p className="lede reveal">
                  I&apos;ve been shipping web products since 2023: a freelance MERN build, email automation at a SaaS startup, and now
                  backend services in Node.js, Go and PostgreSQL. I like the parts most people avoid: queues that must deliver every email,
                  calendars that must never double-book, books that must always balance.
                </p>
                <p className="lede reveal">Then I make the screen on top feel obvious.</p>
              </div>
              <div className="stat stagger">
                {stats.map((s, i) => (
                  <div key={s.label} style={idx(i)}>
                    <b>{s.value}</b>
                    <span>{s.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="services" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <Eyebrow>What I do</Eyebrow>
            <Lines
              className="big"
              lines={[
                <>
                  Here&apos;s what I <em>actually do</em>
                </>,
                <>all day</>,
              ]}
            />
            <p className="lede reveal" style={{ marginBottom: 70 }}>
              Mostly: take something messy that has to be reliable, and make it boring in the best way.
            </p>
            {services.map((s, i) => (
              <div key={s.title} className={`svc reveal${i % 2 ? " flip" : ""}`}>
                <Lines as="h3" lines={[s.title]} />
                <p>{s.text}</p>
                <Chips items={s.tools} />
              </div>
            ))}
          </div>
        </section>

        <section id="toolbox" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <Eyebrow>Toolbox</Eyebrow>
            <Lines
              className="big"
              lines={[
                <>
                  Every tool, <em>sized by use</em>
                </>,
              ]}
            />
            <p className="lede reveal">Bigger circles are tools I&apos;ve used in more jobs and projects. Hover or tap one to see where.</p>
            <Toolbox />
          </div>
        </section>

        <Work />

        <section id="experience">
          <div className="wrap">
            <Eyebrow>Experience</Eyebrow>
            <Lines
              className="big"
              lines={[
                <>From freelance to</>,
                <>
                  <em>full&#8209;time</em>
                </>,
              ]}
            />
            <p className="lede reveal">Three companies since 2023. The job titles are short; the systems behind them aren&apos;t.</p>
            <div className="xp zoom">
              {experience.map((x, i) => (
                <div key={x.company} className={`xcard ${x.tone}`} style={idx(i)}>
                  <span className="when">{x.when}</span>
                  <span className="co">{x.company}</span>
                  <h3>{x.role}</h3>
                  <p>{x.text}</p>
                  <span className="tiny">{x.note}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="beyond" id="about">
          <div className="wrap">
            <Eyebrow>Nice to meet you</Eyebrow>
            <Lines
              className="big"
              lines={[
                <>
                  Beyond the <em>code</em>
                </>,
              ]}
            />
            <div className="cols">
              <div className="reveal">
                <figure>
                  <Image src={portrait} alt="Diwanshu smiling, black and white" placeholder="blur" sizes="(max-width: 900px) 100vw, 45vw" />
                </figure>
                <p className="lede">
                  Outside work I build open-source tools that let AI assistants do real work on your computer, with a person approving every
                  change.
                </p>
              </div>
              <dl className="facts stagger">
                {facts.map((f, i) => (
                  <div key={f.label} style={idx(i)}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
                <div style={idx(facts.length)}>
                  <dt>Find me on</dt>
                  <dd className="fact-links">
                    <a href={links.github}>GitHub ↗</a>
                    <a href={links.linkedin}>LinkedIn ↗</a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </section>

        <section id="principles" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <Eyebrow>Principles</Eyebrow>
            <Lines
              className="big"
              lines={[
                <>
                  What I <em>build by</em>
                </>,
              ]}
            />
            <p className="lede reveal">The rules I keep coming back to, in code reviews and in my own projects.</p>
            <div className="prin stagger">
              {principles.map((p, i) => {
                const n = String(i + 1).padStart(2, "0");
                return (
                  <div key={p.title} className="pcard" style={idx(i)}>
                    <span className="n">{n}</span>
                    <span className="ghost" aria-hidden="true">
                      {n}
                    </span>
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="fit" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <Eyebrow>What I&apos;m looking for</Eyebrow>
            <Lines
              className="big"
              lines={[
                <>
                  The right <em>fit</em> matters
                </>,
              ]}
            />
            <div className="fit stagger">
              {fit.map((f, i) => (
                <div key={f.title} style={idx(i)}>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="wrap">
            <Eyebrow>Contact</Eyebrow>
            <Lines
              lines={[
                <>Let&apos;s build</>,
                <>
                  <a href={links.linkedin}>something solid.</a>
                </>,
              ]}
            />
            <div className="links reveal">
              <a className="btn pri" href={links.linkedin}>
                Message me on LinkedIn
              </a>
              <a className="btn" href={links.github}>
                See my code on GitHub
              </a>
            </div>
            <footer>
              <span>Diwanshu · 2026</span>
              <a href="#top">Back to top ↑</a>
            </footer>
          </div>
        </section>
      </main>
      <RevealOnScroll />
    </>
  );
}
