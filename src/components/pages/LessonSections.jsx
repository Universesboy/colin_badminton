import React, { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import Icon from '../Icon';
import LoopVideo from '../LoopVideo';
import { VideoPlayerModal } from '../VideoGallery';
import { highlightVideos, trainingVideos } from '../../data/site';

const videos = [...trainingVideos, ...highlightVideos];

const ZONES = {
  front: <rect x="2" y="2" width="56" height="20" />,
  middle: <rect x="2" y="22" width="56" height="24" />,
  back: <rect x="2" y="46" width="56" height="20" />,
  all: <rect x="2" y="2" width="56" height="64" />,
  corners: (
    <>
      <circle cx="10" cy="10" r="6" />
      <circle cx="50" cy="10" r="6" />
      <circle cx="10" cy="58" r="6" />
      <circle cx="50" cy="58" r="6" />
    </>
  ),
};

// Half court seen from above, net at the top, with the part of the court in question lit
function CourtMap({ zone }) {
  return (
    <svg className="problems__map" viewBox="0 0 60 68" aria-hidden="true" focusable="false">
      <g className="problems__zone">{ZONES[zone]}</g>
      <path d="M2 2h56v64H2zM2 22h56M2 60h56M30 22v44M7 2v64M53 2v64" />
    </svg>
  );
}

// Starts from the player's own complaint and answers with footage of Colin. What they
// add here is the same answer as "What do you want to work on?" in the planner.
export function ProblemPicker({ copy, loopLabels, focus, onFocus }) {
  const [openId, setOpenId] = useState(copy.items[0].id);
  const [playing, setPlaying] = useState(null);
  const tapped = useRef(null);

  // On phones the previous answer closes above the tapped line, which would push it
  // off the screen. Put the line back where the finger was.
  useLayoutEffect(() => {
    if (!tapped.current) return;
    const { button, top } = tapped.current;
    tapped.current = null;
    window.scrollBy({ top: button.getBoundingClientRect().top - top, behavior: 'instant' });
  }, [openId]);

  const open = (id) => (e) => {
    if (id === openId) return;
    tapped.current = { button: e.currentTarget, top: e.currentTarget.getBoundingClientRect().top };
    setOpenId(id);
  };

  return (
    <div className="problems">
      {copy.items.map((p) => {
        const isOpen = p.id === openId;
        const added = focus.includes(p.id);
        return (
          <React.Fragment key={p.id}>
            <button
              type="button"
              className="problems__quote"
              aria-expanded={isOpen}
              aria-controls={`problem-${p.id}`}
              onClick={open(p.id)}
            >
              {p.quote}
              {added && <Icon name="check" size={20} title={copy.added} />}
            </button>
            <div id={`problem-${p.id}`} className="problems__answer" hidden={!isOpen}>
              {isOpen && (
                <>
                  <div className="problems__media">
                    {p.loop ? (
                      <LoopVideo name={p.loop} labels={loopLabels} />
                    ) : (
                      <img src={p.poster} alt="" loading="lazy" decoding="async" />
                    )}
                    <CourtMap zone={p.zone} />
                  </div>
                  <h3>{copy.work}</h3>
                  <p>{p.text}</p>
                  <div className="problems__actions">
                    <button
                      type="button"
                      className={`btn ${added ? 'btn--ghost' : ''}`.trim()}
                      aria-pressed={added}
                      onClick={() => onFocus(added ? focus.filter((f) => f !== p.id) : [...focus, p.id])}
                    >
                      {added && <Icon name="check" />}
                      {added ? copy.added : copy.add}
                    </button>
                    {added && (
                      <a href="#request" className="problems__watch">
                        {copy.next}
                      </a>
                    )}
                    <button type="button" className="problems__watch" onClick={() => setPlaying(videos.find((v) => v.id === p.video))}>
                      <Icon name="play" size={16} /> {copy.watch}
                    </button>
                  </div>
                </>
              )}
            </div>
          </React.Fragment>
        );
      })}
      {playing && <VideoPlayerModal videos={[playing]} active={playing} setActive={setPlaying} />}
    </div>
  );
}

// Where the players stand; Colin feeds from the other side of the net
const SPOTS = { 1: [[60, 104]], 2: [[38, 104], [82, 104]], 3: [[34, 92], [86, 92], [60, 120]] };

export function FormatPicker({ copy, options, value, onChange }) {
  return (
    <div className="formats">
      {copy.items.map((f) => {
        const chosen = value === f.id;
        return (
          <div key={f.id} className={`formats__item ${chosen ? 'is-chosen' : ''}`.trim()}>
            <svg viewBox="0 0 120 140" aria-hidden="true" focusable="false">
              <path d="M4 4h112v132H4zM4 70h112M14 4v132M106 4v132M4 48h112M4 92h112M60 4v44M60 92v44" />
              <circle className="formats__coach" cx="60" cy="38" r="8" />
              {SPOTS[f.players].map(([x, y]) => (
                <circle key={`${x}${y}`} className="formats__player" cx={x} cy={y} r="8" />
              ))}
            </svg>
            <div>
              <h3>{options.find((o) => o.id === f.id).label}</h3>
              <p>{f.text}</p>
              <button type="button" className="btn btn--ghost" aria-pressed={chosen} onClick={() => onChange(chosen ? '' : f.id)}>
                {chosen && <Icon name="check" />}
                {chosen ? copy.chosen : copy.choose}
                <span className="sr-only">: {options.find((o) => o.id === f.id).label}</span>
              </button>
            </div>
          </div>
        );
      })}
      <p className="formats__key">
        <span className="formats__dot formats__dot--coach" /> {copy.coach}
        <span className="formats__dot" /> {copy.player}
      </p>
    </div>
  );
}

export function Proof({ copy }) {
  return (
    <div className="container proof">
      <div className="proof__photos">
        <img src="/media/frontcourt.webp" width="639" height="960" alt={copy.photos.match} loading="lazy" decoding="async" />
        <img src="/media/national-champion.webp" width="933" height="1400" alt={copy.photos.banner} loading="lazy" decoding="async" />
      </div>
      <div className="proof__copy">
        <h2 id="proof-title" className="h2">
          {copy.title}
        </h2>
        <p className="lead">{copy.text}</p>
        <ul>
          {copy.items.map((i) => (
            <li key={i.title}>
              <strong>{i.title}</strong>
              <span>{i.text}</span>
            </li>
          ))}
        </ul>
        <Link to="/highlights" className="btn btn--ghost">
          <Icon name="play" /> {copy.more}
        </Link>
      </div>
    </div>
  );
}
