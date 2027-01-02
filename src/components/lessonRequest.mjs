// Turns the choices on the private lessons page into a message Colin can answer,
// and builds the links that open it in the visitor's own app. The site has no
// backend: nothing typed here is stored or sent anywhere by the site itself.

// wa.me wants digits only, in international format
export const whatsappLink = (phone, text) => `https://wa.me/${phone.replace(/\D/g, '')}?text=${encodeURIComponent(text)}`;

// Mail apps expect CRLF line breaks in a mailto body (RFC 6068)
export const mailLink = (email, subject, body) =>
  `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.replace(/\r?\n/g, '\r\n'))}`;

// Every answer is optional; unanswered questions are left out of the message.
// `form` is the form section of the copy in data/lessons.mjs.
export function buildLessonMessage(form, answers) {
  const { message } = form;
  const pick = (group, ids) =>
    form[group].options
      .filter((o) => [].concat(ids ?? []).includes(o.id))
      .map((o) => o.label)
      .join(message.listSeparator);

  const rows = [
    [message.name, answers.name?.trim()],
    [message.player, pick('player', answers.player)],
    [message.age, answers.age?.trim()],
    [message.level, pick('level', answers.level)],
    [message.format, pick('format', answers.format)],
    [message.focus, pick('focus', answers.focus)],
    [message.times, pick('times', answers.times)],
    [message.notes, answers.notes?.trim()],
  ].filter(([, value]) => value);

  return [message.intro, ...(rows.length ? ['', ...rows.map(([label, value]) => `${label}${message.colon}${value}`)] : []), '', message.outro].join(
    '\n'
  );
}
