import React, { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import './LoopVideo.css';

const wantsStill = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches || Boolean(navigator.connection?.saveData);

// Short silent clip that loops while it is on screen. Starts as a still image, and stays
// one until play is pressed, for visitors who ask for reduced motion or less data.
function LoopVideo({ name, labels, className = '' }) {
  const ref = useRef(null);
  const [wanted, setWanted] = useState(() => !wantsStill());
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!wanted) {
      video.pause();
      return undefined;
    }
    // React doesn't reliably write the muted attribute, and browsers only autoplay muted video
    video.muted = true;
    const observer = new IntersectionObserver(([entry]) => {
      // Rejected when the browser blocks autoplay (e.g. iOS Low Power Mode): the still stays
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [wanted, name]);

  const toggle = () => {
    if (playing) setWanted(false);
    else {
      setWanted(true);
      ref.current.muted = true;
      ref.current.play().catch(() => {});
    }
  };

  return (
    <div className={`loop ${className}`.trim()}>
      <video
        ref={ref}
        src={`/media/loops/${name}.mp4`}
        poster={`/media/loops/${name}.webp`}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <button type="button" className="loop__toggle" onClick={toggle} aria-label={playing ? labels.pause : labels.play}>
        <Icon name={playing ? 'pause' : 'play'} size={18} />
      </button>
    </div>
  );
}

export default LoopVideo;
