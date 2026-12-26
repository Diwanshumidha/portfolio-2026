import Image from "next/image";
import { links, projects } from "@/lib/content";
import { ProjectVideo } from "./ProjectVideo";
import { WorkTabs } from "./WorkTabs";

export function Work() {
  return (
    <section id="work" style={{ paddingTop: 0 }}>
      <div className="wrap">
        <div className="work-head">
          <p className="eyebrow">Selected work</p>
          <WorkTabs items={projects.map((p) => ({ id: p.id, label: p.name }))} />
          <a className="all" href={links.github}>
            All on GitHub ↗
          </a>
        </div>
        {projects.map((p) => (
          <article key={p.id} className="proj" id={`p-${p.id}`}>
            <div className="thumb" style={{ background: p.tone }}>
              {p.video ? (
                <ProjectVideo src={p.video.src} poster={p.video.poster} label={`${p.name} demo video`} />
              ) : (
                <Image src={p.image} alt={p.alt} fill sizes="(max-width: 900px) 100vw, 50vw" />
              )}
            </div>
            <div className="info">
              <small>{p.meta}</small>
              <h3>{p.name}</h3>
              <p>{p.summary}</p>
              <ul>
                {p.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
              <div className="tags">
                {p.tags.map((t) => (
                  <span key={t} className="tag">
                    {t}
                  </span>
                ))}
                {p.links.map((l) => (
                  <a key={l.href} className="src" href={l.href}>
                    {l.label} ↗
                  </a>
                ))}
                {p.links.length === 0 && <span className="src private">Private repo</span>}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
