/** Some mail apps and browsers cut off longer links, so the form stops here. */
export const MAX_URL = 1900;

export interface Message {
  subject: string;
  body: string;
}

export function buildMessage(form: { name: string; subject: string; message: string }): Message {
  const name = form.name.trim();
  return {
    subject: form.subject.trim() || `Message from ${name}`,
    body: `${form.message.trim()}\n\n${name}`.replace(/\r?\n/g, '\r\n'),
  };
}

export function mailtoUrl(to: string, { subject, body }: Message): string {
  return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function gmailUrl(to: string, { subject, body }: Message): string {
  const e = encodeURIComponent;
  return `https://mail.google.com/mail/?view=cm&fs=1&to=${e(to)}&su=${e(subject)}&body=${e(body)}`;
}
