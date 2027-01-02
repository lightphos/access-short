export function apptitle({ txt = 'Access Short', cls = 'auth-eyebrow' } = {}) {
  return `<div${cls ? ` class="${cls}"` : ''}>${txt}</div>`;
}
