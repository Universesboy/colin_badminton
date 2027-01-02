import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import { usePageMeta } from '../PageHeader';
import LoopVideo from '../LoopVideo';
import { FormatPicker, ProblemPicker, Proof } from './LessonSections';
import Icon from '../Icon';
import { buildLessonMessage, mailLink, whatsappLink } from '../lessonRequest.mjs';
import { contact } from '../../data/site';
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
              onKeyDown={(e) => {
                if (e.key !== ' ' || multiple || value !== o.id) return;
                e.preventDefault(); // browsers ignore Space on a selected radio
                onChange('');
              }}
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

function LessonPlanner({ form, answers, set }) {
  const [copied, setCopied] = useState({ text: '', state: '' });
  const messageRef = useRef(null);
  const field = (key) => ({ name: key, value: answers[key], onChange: (e) => set(key)(e.target.value) });

  const text = buildLessonMessage(form, answers);
  const { preview } = form;

  // Only true of the message as it was copied
  const copyState = copied.text === text ? copied.state : '';

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied({ text, state: 'copied' });
    } catch {
      // Some in-app browsers block the clipboard: select the text instead
      window.getSelection()?.selectAllChildren(messageRef.current);
      setCopied({ text, state: 'copyFailed' });
    }
  };

  return (
    <div className="planner">
      <form className="planner__form" onSubmit={(e) => e.preventDefault()}>
        <ChoiceGroup name="player" group={form.player} value={answers.player} onChange={set('player')} />
        <ChoiceGroup name="level" group={form.level} value={answers.level} onChange={set('level')} />
        <ChoiceGroup name="format" group={form.format} value={answers.format} onChange={set('format')} />
        <ChoiceGroup name="focus" group={form.focus} multiple value={answers.focus} onChange={set('focus')} />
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
    </div>
  );
}

function PrivateLessons({ lang = 'en' }) {
  const copy = lessons[lang];
  const { header, facts, problems, formats, proof, form, steps, bring, faq, other } = copy;
  usePageMeta(copy.meta.title, copy.meta.description);

  const [answers, setAnswers] = useState(draft);
  const set = (key) => (value) => setAnswers((a) => ({ ...a, [key]: value }));
  useEffect(() => {
    draft = answers;
  }, [answers]);

  // Screen readers and browser translation follow the document language
  useEffect(() => {
    document.documentElement.lang = copy.lang;
    return () => {
      document.documentElement.lang = 'en'; // every other page is in English
    };
  }, [copy.lang]);

  return (
    <div className={`lessons lessons--${lang}`}>
      <section className="lesson-hero section--stage" aria-labelledby="lessons-title">
        <LoopVideo name="court" labels={copy.loop} className="lesson-hero__video" />
        <div className="container lesson-hero__copy">
          <h1 id="lessons-title">{header.title}</h1>
          <p className="lead">{header.lead}</p>
          <div className="lessons__actions">
            <a href="#request" className="btn">
              {header.cta}
            </a>
            <a href={whatsappLink(contact.phoneDisplay, buildLessonMessage(form, answers))} className="btn btn--ghost" target="_blank" rel="noopener noreferrer">
              <Icon name="whatsapp" /> WhatsApp
            </a>
          </div>
          <Link to={other.path} className="lesson-hero__lang" lang={other.lang} hrefLang={other.lang}>
            {other.label}
          </Link>
        </div>
      </section>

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

      <section className="section" aria-labelledby="problems-title">
        <div className="container">
          <div className="section-head">
            <h2 id="problems-title" className="h2">
              {problems.title}
            </h2>
            <p className="lead">{problems.lead}</p>
          </div>
          <ProblemPicker copy={problems} loopLabels={copy.loop} focus={answers.focus} onFocus={set('focus')} />
        </div>
      </section>

      <section className="section section--stage" aria-labelledby="proof-title">
        <Proof copy={proof} />
      </section>

      <section className="section section--sunken" aria-labelledby="formats-title">
        <div className="container">
          <div className="section-head">
            <h2 id="formats-title" className="h2">
              {formats.title}
            </h2>
            <p className="lead">{formats.price}</p>
          </div>
          <FormatPicker copy={formats} options={form.format.options} value={answers.format} onChange={set('format')} />
        </div>
      </section>

      <section id="request" className="section" aria-labelledby="request-title">
        <div className="container">
          <div className="section-head">
            <h2 id="request-title" className="h2">
              {form.title}
            </h2>
            <p className="lead">{form.lead}</p>
          </div>
          <LessonPlanner form={form} answers={answers} set={set} />
        </div>
      </section>

      <section className="section section--brand" aria-labelledby="steps-title">
        <div className="container">
          <h2 id="steps-title" className="h2">
            {steps.title}
          </h2>
          <ol className="lessons__steps">
            {steps.items.map((s, i) => (
              <li key={s.title}>
                <span aria-hidden="true">{i + 1}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="container lessons__info">
          <div>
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
