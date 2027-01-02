import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import PageHeader, { usePageMeta } from '../PageHeader';
import AnimatedSection from '../AnimatedSection';
import Icon from '../Icon';
import { VideoPlayerModal } from '../VideoGallery';
import { buildLessonMessage, mailLink, whatsappLink } from '../lessonRequest.mjs';
import { contact, teachingLibrary, topicOf } from '../../data/site';
import { lessons } from '../../data/lessons.mjs';
import './PrivateLessons.css';

// One question answered by tapping chips. Native radios and checkboxes, so
// keyboard and screen readers work as in any form.
function ChoiceGroup({ name, group, multiple, value, onChange }) {
  const toggle = (id) => {
    if (!multiple) return onChange(id);
    return onChange(value.includes(id) ? value.filter((v) => v !== id) : [...value, id]);
  };
  return (
    <fieldset className="choice">
      <legend>
        {group.legend}
        {group.hint && <span className="choice__hint"> {group.hint}</span>}
      </legend>
      <div className="chip-row">
        {group.options.map((o) => (
          <label key={o.id} className="choice__chip">
            <input
              type={multiple ? 'checkbox' : 'radio'}
              name={name}
              value={o.id}
              checked={multiple ? value.includes(o.id) : value === o.id}
              onChange={() => toggle(o.id)}
              // A second press clears a single choice, since every question is optional
              onClick={() => !multiple && value === o.id && onChange('')}
            />
            <span>{o.label}</span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}

const EMPTY = { player: '', level: '', format: '', focus: [], times: [], name: '', age: '', notes: '' };

// Kept in memory only, so answers survive a language switch or a look at the QR code
let draft = EMPTY;

function LessonPlanner({ form }) {
  const [answers, setAnswers] = useState(draft);
  const [copyState, setCopyState] = useState('');
  const [playing, setPlaying] = useState(null);
  const messageRef = useRef(null);

  useEffect(() => {
    draft = answers;
  }, [answers]);

  const set = (key) => (value) => {
    setAnswers((a) => ({ ...a, [key]: value }));
    setCopyState('');
  };
  const field = (key) => ({ name: key, value: answers[key], onChange: (e) => set(key)(e.target.value) });

  const text = buildLessonMessage(form, answers);
  const { preview } = form;

  // The newest pick that has a teaching video
  const video = [...answers.focus].reverse().reduce((found, id) => found || teachingLibrary.find((v) => topicOf(v) === id), null);
  const videoTopic = video && form.focus.options.find((o) => o.id === topicOf(video)).label;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopyState('copied');
    } catch {
      // Some in-app browsers block the clipboard: select the text instead
      window.getSelection()?.selectAllChildren(messageRef.current);
      setCopyState('copyFailed');
    }
  };

  return (
    <div className="planner">
      <form className="planner__form" onSubmit={(e) => e.preventDefault()}>
        <ChoiceGroup name="player" group={form.player} value={answers.player} onChange={set('player')} />
        <ChoiceGroup name="level" group={form.level} value={answers.level} onChange={set('level')} />
        <ChoiceGroup name="format" group={form.format} value={answers.format} onChange={set('format')} />
        <ChoiceGroup name="focus" group={form.focus} multiple value={answers.focus} onChange={set('focus')} />
        {video && (
          <button type="button" className="planner__video" onClick={() => setPlaying(video)}>
            <img src={video.poster} alt="" decoding="async" />
            <span>
              <small>{form.video.label}</small>
              <strong>{videoTopic}</strong>
              <span className="planner__play">
                <Icon name="play" size={16} /> {form.video.play}
              </span>
            </span>
          </button>
        )}
        <ChoiceGroup name="times" group={form.times} multiple value={answers.times} onChange={set('times')} />
        <div className="planner__row">
          <label className="field">
            <span>{form.name.label}</span>
            <input type="text" autoComplete="name" maxLength={60} {...field('name')} />
          </label>
          <label className="field">
            <span>{form.age.label}</span>
            <input type="text" inputMode="numeric" maxLength={20} {...field('age')} />
          </label>
        </div>
        <label className="field">
          <span>{form.notes.label}</span>
          <textarea rows="3" maxLength={300} placeholder={form.notes.placeholder} {...field('notes')} />
        </label>
      </form>

      <div className="planner__preview section--brand">
        <h3>{preview.title}</h3>
        <p className="planner__message" ref={messageRef}>
          {text}
        </p>
        <div className="planner__send">
          <a className="btn" href={whatsappLink(contact.phoneDisplay, text)} target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" /> {preview.whatsapp}
          </a>
          <button type="button" className="btn btn--ghost" onClick={copy}>
            <Icon name="wechat" /> {preview.copy}
          </button>
          <a className="btn btn--ghost" href={mailLink(contact.email, form.message.subject, text)}>
            <Icon name="mail" /> {preview.email}
          </a>
        </div>
        <p className="planner__status" role="status">
          {copyState && preview[copyState]}
        </p>
        <p className="planner__wechat">
          {preview.wechat}: <strong>{contact.wechatId}</strong> · <Link to="/contact#wechat">{preview.qr}</Link>
        </p>
        <p className="planner__note">{preview.note}</p>
      </div>

      {playing && <VideoPlayerModal videos={[playing]} active={playing} setActive={setPlaying} />}
    </div>
  );
}

function PrivateLessons({ lang = 'en' }) {
  const copy = lessons[lang];
  const { header, facts, form, steps, bring, faq, other } = copy;
  usePageMeta(copy.meta.title, copy.meta.description);

  // Screen readers and browser translation follow the document language
  useEffect(() => {
    document.documentElement.lang = copy.lang;
    return () => {
      document.documentElement.lang = 'en'; // every other page is in English
    };
  }, [copy.lang]);

  return (
    <div className={`lessons lessons--${lang}`}>
      <PageHeader eyebrow={header.eyebrow} title={header.title} lead={header.lead}>
        <div className="lessons__actions">
          <a href="#request" className="btn">
            {header.cta} <Icon name="arrow" />
          </a>
          <a
            href={whatsappLink(contact.phoneDisplay, buildLessonMessage(form, {}))}
            className="btn btn--ghost"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Icon name="whatsapp" /> WhatsApp
          </a>
          <Link to={other.path} className="link-arrow" lang={other.lang} hrefLang={other.lang}>
            {other.label}
          </Link>
        </div>
      </PageHeader>

      <section className="lessons__facts" aria-label={facts.title}>
        <dl className="container">
          {facts.items.map((f) => (
            <div key={f.label}>
              <dt>{f.label}</dt>
              <dd>
                <strong>{f.value}</strong>
                <span>{f.text}</span>
                {f.link && (
                  <a href={f.link.href} target="_blank" rel="noopener noreferrer">
                    {f.link.label}
                  </a>
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="request" className="section" aria-labelledby="request-title">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">{form.eyebrow}</p>
            <h2 id="request-title" className="h2">
              {form.title}
            </h2>
            <p className="lead">{form.lead}</p>
          </div>
          <LessonPlanner form={form} />
        </div>
      </section>

      <section className="section section--sunken" aria-labelledby="steps-title">
        <div className="container">
          <AnimatedSection className="section-head">
            <p className="eyebrow">{steps.eyebrow}</p>
            <h2 id="steps-title" className="h2">
              {steps.title}
            </h2>
          </AnimatedSection>
          <ol className="grid grid--4 lessons__steps">
            {steps.items.map((s, i) => (
              <AnimatedSection as="li" key={s.title} className="step" delay={i * 90}>
                <span className="step__n">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </AnimatedSection>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="container lessons__info">
          <div>
            <p className="eyebrow">{faq.eyebrow}</p>
            <h2 id="faq-title" className="h2">
              {faq.title}
            </h2>
            <div className="lessons__faq">
              {faq.items.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>
                    {f.a} {f.link && <Link to={f.link.to}>{f.link.label}</Link>}
                  </p>
                </details>
              ))}
            </div>
          </div>
          <div>
            <p className="eyebrow">{bring.eyebrow}</p>
            <h2 className="h3 lessons__bring-title">{bring.title}</h2>
            <ul className="lessons__bring">
              {bring.items.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

export default PrivateLessons;
