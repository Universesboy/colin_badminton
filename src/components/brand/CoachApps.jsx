import React from 'react';
import AnimatedSection from '../AnimatedSection';
import Icon from '../Icon';
import { apps } from '../../data/site';
import './CoachApps.css';

// Lessons counted in chalk: ten credits, seven used
function TallyArt() {
  const strokes = [0, 1, 2, 3].map((i) => 34 + i * 26);
  return (
    <svg viewBox="0 0 360 120" aria-hidden="true" focusable="false">
      <g className="app-art__on">
        {strokes.map((x) => (
          <path key={x} d={`M${x} 26l-4 68`} />
        ))}
        <path d="M14 82L130 38" />
        <path d="M194 26l-4 68M220 26l-4 68" />
      </g>
      <g className="app-art__off">
        <path d="M246 26l-4 68M272 26l-4 68" />
        <path d="M174 82L290 38" />
      </g>
    </svg>
  );
}

// A match video's timeline with its key moments marked
function TimelineArt() {
  return (
    <svg viewBox="0 0 360 120" aria-hidden="true" focusable="false">
      <path className="app-art__off" d="M14 84H346" />
      <path className="app-art__on" d="M14 84H214" />
      <g className="app-art__on">
        <path d="M74 84V56M142 84V40M214 84V24" />
      </g>
      <path className="app-art__off" d="M286 84V48" />
      <g className="app-art__dot">
        <circle cx="74" cy="50" r="7" />
        <circle cx="142" cy="34" r="7" />
        <circle cx="214" cy="18" r="7" />
      </g>
    </svg>
  );
}

const ART = { coachchalk: TallyArt, performance: TimelineArt };

function CoachApps() {
  return (
    <section id="apps" className="section section--sunken" aria-labelledby="apps-title">
      <div className="container">
        <div className="section-head section-head--split">
          <AnimatedSection>
            <p className="eyebrow">For coaches</p>
            <h2 id="apps-title" className="h2" tabIndex="-1">
              Two apps Colin built for <span className="mark">coaches</span>
            </h2>
          </AnimatedSection>
          <AnimatedSection as="p" className="lead" delay={100}>
            One takes care of lessons and money. The other keeps every athlete's development on record. Use either one,
            or both together, in English or Chinese.
          </AnimatedSection>
        </div>

        <ul className="apps">
          {apps.map((a, i) => {
            const Art = ART[a.id];
            return (
              <AnimatedSection as="li" key={a.id} className="app-card section--brand" delay={i * 90}>
                <div className="app-card__art">
                  <Art />
                </div>
                <p className="app-card__name">{a.name}</p>
                <h3>{a.title}</h3>
                <ul className="app-card__points">
                  {a.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div className="app-card__foot">
                  {/* noopener without noreferrer: coachchalk.com may see where the visit came from */}
                  <a href={a.link('home')} className="btn" target="_blank" rel="noopener">
                    {a.cta} <Icon name="arrow" />
                  </a>
                  <span className="app-card__status">{a.status}</span>
                </div>
              </AnimatedSection>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export default CoachApps;
