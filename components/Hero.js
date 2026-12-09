import Image from 'next/image';
import { site, heroWords, award } from '@/data/site';
import { ArrowIcon, Laurel } from './Icons';
import WordRotator from './WordRotator';

// The portrait is the hero's backdrop: anchored to the right edge and fading into the photo's own
// near-black on the left, where the intro text sits. On small screens it moves below the text.
export default function Hero() {
  return (
    <section className="hero" aria-label="Introduction">
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-line" style={{ left: '-10%', top: '6%', background: 'rgba(200,215,255,0.16)' }} aria-hidden="true" />
      <div className="hero-line" style={{ left: '-10%', top: '30%' }} aria-hidden="true" />

      {site.heroPortrait && (
        <div className="hero-bg">
          <Image src={site.heroPortrait} alt={site.name} fill sizes="(max-width: 900px) 100vw, 64vw" priority />
        </div>
      )}

      <div className="hero-inner">
        <div className="hero-content">
          <p className="hero-eyebrow mono fu"><span className="hero-dot" aria-hidden="true" />Based in {site.location}</p>

          <h1 className="hero-title">
            <span className="hero-l1 fu d1">
              Hi, I’m Vishnu.
              <svg className="hero-ring" width="52" height="52" viewBox="0 0 52 52" aria-hidden="true">
                <circle cx="26" cy="26" r="17" fill="none" stroke="#a8aeb9" strokeWidth="10" strokeDasharray="7.5 3.2" />
              </svg>
            </span>
            <span className="hero-l2 fu d1">
              I build
              <WordRotator words={heroWords} />
              <span className="sr-only">{heroWords.join(', ').replace(/\./g, '')}.</span>
            </span>
          </h1>

          <p className="hero-copy fu d2">
            Full stack engineer turning company data into{' '}<br />
            <strong>secure, clear answers — powered by AI.</strong>
          </p>
          <div className="hero-ctas fu d3">
            <a href="/#projects" className="pill pill--white cta-main" data-track="cta_click" data-track-label="view_my_work">
              View my work
              <span className="arrow"><ArrowIcon /></span>
            </a>
            <a href="/blog" className="pill pill--outline cta-alt" data-track="cta_click" data-track-label="read_the_blog">Read the blog</a>
          </div>
          <p className="hero-tagline fu d4">AI backend engineer at Bharat Smart Services.</p>
        </div>
      </div>

      <div className="award fu d5">
        <span className="award-year">{award.year}</span>
        <div className="award-row">
          <Laurel />
          <span className="award-title">
            {award.title.map((t, i) => <span key={t}>{t}{i < award.title.length - 1 && <br />}</span>)}
          </span>
          <Laurel flip />
        </div>
        <span className="award-sub">{award.line1}<br /><strong>{award.line2}</strong></span>
      </div>
    </section>
  );
}
