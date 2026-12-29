'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';

// A section counts as being read once its heading is this close to the top. Must stay above where an
// anchor link stops: 96px html scroll-padding + 100px heading scroll-margin (globals.css).
const READ_LINE = 220;

// Large-screen sidebar on the project page: links to the write-up's sections (the one being read is
// highlighted) and to other projects. Hidden on smaller screens, where the write-up fills the width.
export default function ProjectNav({ sections = [], projects = [] }) {
  const [active, setActive] = useState('');

  useEffect(() => {
    const update = () => {
      let current = '';
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= READ_LINE) current = s.id;
      }
      setActive(current);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update); };
  }, [sections]);

  if (sections.length === 0 && projects.length === 0) return null;
  return (
    <aside className="project-nav">
      <div className="project-nav-inner">
      {sections.length > 0 && (
        <nav aria-label="On this page">
          <span className="project-nav-title mono">ON THIS PAGE</span>
          <ul className="project-nav-toc">
            {sections.map((s) => (
              <li key={s.id}><a href={`#${s.id}`} className={s.level > 2 ? 'is-sub' : undefined} aria-current={active === s.id ? 'location' : undefined}>{s.text}</a></li>
            ))}
          </ul>
        </nav>
      )}
      {projects.length > 0 && (
        <nav aria-label="Other projects">
          <span className="project-nav-title mono">OTHER PROJECTS</span>
          <ul className="project-nav-list">
            {projects.map((p) => (
              <li key={p.slug}><Link href={`/projects/${p.slug}`}><strong>{p.name}</strong><span>{p.cat}</span></Link></li>
            ))}
          </ul>
          <Link href="/#projects" className="project-nav-all">All projects →</Link>
        </nav>
      )}
      </div>
    </aside>
  );
}
