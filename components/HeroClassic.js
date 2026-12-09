import Image from 'next/image';
import { site, heroWords, award } from '@/data/site';
import { ArrowIcon, Laurel } from './Icons';
import WordRotator from './WordRotator';

function Silhouette() {
  const d = 'M200 20c-74 0-124 56-124 132 0 56 24 104 62 130-84 22-150 82-138 178v60h400v-60c12-96-54-156-138-178 38-26 62-74 62-130 0-76-50-132-124-132z';
  return (
    <svg viewBox="0 0 400 520" aria-hidden="true">
      <path d={d} fill="#03050a" />
      <path d={d} fill="none" stroke="rgba(140,185,255,0.75)" strokeWidth="2.5" />
    </svg>
  );
}

// The original hero (cut-out portrait in the middle, staggered headline). Shown in the light theme only;
// the dark theme uses <Hero /> (full-bleed photo). CSS picks which one is visible (see "Hero (light theme)").
export default function HeroClassic() {
  return (
    <section className="hc" aria-label="Introduction">
      <div className="hero-grid hc-grid" aria-hidden="true" />
      <div className="hc-glow" aria-hidden="true" />
      <div className="hero-line" style={{ left: '-10%', top: '6%', background: 'rgba(200,215,255,0.16)' }} aria-hidden="true" />
      <div className="hero-line" style={{ left: '-10%', top: '30%' }} aria-hidden="true" />
      <div className="hero-line" style={{ left: '20%', top: 0, background: 'rgba(200,215,255,0.08)' }} aria-hidden="true" />

      <div className="hc-portrait">
        {site.heroPortraitLight ? (
          <Image src={site.heroPortraitLight} alt={site.name} width={750} height={870} sizes="(max-width: 900px) 80vw, 38vw" loading="eager" />
        ) : (
          <>
            <Silhouette />
            <span className="hc-portrait-note mono">[your portrait — dark bg, blue rim light]</span>
          </>
        )}
      </div>

      <div className="hc-content">
        <h1 className="hc-title">
          <span className="hc-l1 fu">
            Hi, I’m Vishnu.
            <svg className="hero-ring" width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
              <circle cx="26" cy="26" r="17" fill="none" stroke="#a8aeb9" strokeWidth="10" strokeDasharray="7.5 3.2" />
            </svg>
          </span>
          <span className="hc-l2 fu d1">
            I build
            <WordRotator words={heroWords} />
            <span className="sr-only">{heroWords.join(', ').replace(/\./g, '')}.</span>
          </span>
        </h1>

        <div className="hc-right">
          <p className="hc-copy fu d2">
            Full stack engineer turning company data into<br />
            <strong>secure, clear answers — powered by AI.</strong>
          </p>
          <div className="hc-ctas fu d3">
            <a href="/#projects" className="pill pill--white cta-main" data-track="cta_click" data-track-label="view_my_work">
              View my work
              <span className="arrow"><ArrowIcon /></span>
            </a>
            <a href="/blog" className="pill pill--outline cta-alt" data-track="cta_click" data-track-label="read_the_blog">Read the blog</a>
          </div>
          <p className="hc-tagline fu d4">AI backend engineer at Bharat Smart Services.</p>
        </div>
      </div>

      <div className="hc-award fu d5">
        <span className="hc-award-year">{award.year}</span>
        <div className="hc-award-row">
          <Laurel />
          <span className="hc-award-title">
            {award.title.map((t, i) => <span key={t}>{t}{i < award.title.length - 1 && <br />}</span>)}
          </span>
          <Laurel flip />
        </div>
        <span className="hc-award-sub">{award.line1}<br /><strong>{award.line2}</strong></span>
      </div>
    </section>
  );
}
