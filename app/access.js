import { api, elem, listen } from './short.js';
import { getUser, saveUser } from './auth.js';

if (getUser()) {
  window.location.replace('./home.html');
}

const API_BASE = (
  document.querySelector('meta[name="access-api-base"]')?.content ||
  'http://127.0.0.1:8777'
).replace(/\/+$/, '');

const STATUS_CLASSES = [
  'auth-status--error',
  'auth-status--success',
  'auth-status--info',
  'short-alert-error',
  'short-alert-success',
  'short-alert-info',
];

function setStatus(id, message, kind = 'info') {
  const status = elem(id);
  if (!status) return;

  status.classList.remove(...STATUS_CLASSES);
  status.textContent = message;

  if (!message) {
    status.classList.add('hidden');
    return;
  }

  status.classList.add(`auth-status--${kind}`, `short-alert-${kind}`);
  status.setAttribute('role', kind === 'error' ? 'alert' : 'status');
  status.setAttribute('aria-live', kind === 'error' ? 'assertive' : 'polite');
  status.classList.remove('hidden');
}

function clearStatus(id) {
  setStatus(id, '', 'info');
}

function showPanel(name) {
  const marker = document.querySelector('[data-panel-toggle]');
  const toggleProp = marker?.getAttribute('data-panel-toggle');
  const signin = elem('signin-panel');
  const signup = elem('signup-panel');

  if (toggleProp && toggleProp in window) {
    window[toggleProp] = name === 'signup';
  } else if (signin && signup) {
    signin.classList.toggle('hidden', name !== 'signin');
    signup.classList.toggle('hidden', name !== 'signup');
  }

  const field =
    name === 'signup' ? elem('signup-username') : elem('signin-username');
  if (field) field.focus();
}

function setBusy(form, busy, busyLabel) {
  const submit = form.querySelector('button[type="submit"]');
  if (!submit) return;

  if (!submit.dataset.label) submit.dataset.label = submit.textContent.trim();
  submit.disabled = busy;
  submit.textContent = busy ? busyLabel : submit.dataset.label;

  form.dataset.busy = busy ? 'true' : 'false';
  form.setAttribute('aria-busy', busy ? 'true' : 'false');
}

function errorMessage(error) {
  if (
    error &&
    error.data &&
    typeof error.data.message === 'string' &&
    error.data.message.trim()
  ) {
    return error.data.message;
  }
  if (error instanceof TypeError) {
    return 'Could not reach the API. Make sure the backend is running.';
  }
  if (error && typeof error.message === 'string' && error.message.trim()) {
    return error.message;
  }
  return 'Something went wrong. Please try again.';
}

function validate(credentials, mode) {
  const { username, password } = credentials;

  if (!username) {
    return mode === 'signup' ? 'Choose a username.' : 'Enter your username.';
  }

  if (mode === 'signup') {
    if (username.length < 3 || username.length > 32) {
      return 'Username must be between 3 and 32 characters.';
    }
    if (/\s/.test(username)) {
      return 'Username cannot contain whitespace.';
    }
  }

  if (!password) {
    return mode === 'signup' ? 'Create a password.' : 'Enter your password.';
  }

  if (mode === 'signup' && password.length < 6) {
    return 'Password must be at least 6 characters.';
  }

  if (password.length > 128) {
    return 'Password must be at most 128 characters.';
  }

  return '';
}

async function submitAuth({ form, mode, endpoint, statusId, busyLabel }) {
  if (!form || form.dataset.busy === 'true') return null;

  const values = new FormData(form);
  const credentials = {
    username: String(values.get('username') || '').trim(),
    password: String(values.get('password') || ''),
  };

  const validationError = validate(credentials, mode);
  if (validationError) {
    setStatus(statusId, validationError, 'error');
    return null;
  }

  setBusy(form, true, busyLabel);
  setStatus(
    statusId,
    mode === 'signup' ? 'Creating account…' : 'Signing in…',
    'info',
  );

  try {
    const data = await api.post(`${API_BASE}${endpoint}`, credentials);
    if (!data || !data.ok) {
      throw new Error(data?.message || 'Request failed.');
    }
    return { data, credentials };
  } catch (error) {
    setStatus(statusId, errorMessage(error), 'error');
    return null;
  } finally {
    setBusy(form, false, busyLabel);
  }
}

const signinForm = elem('signin-form');
const signupForm = elem('signup-form');

if (signinForm) {
  listen('signin-form', 'submit', async (event, form) => {
    event.preventDefault();
    const result = await submitAuth({
      form,
      mode: 'signin',
      endpoint: '/api/signin',
      statusId: 'signin-status',
      busyLabel: 'Signing in…',
    });
    if (!result) return;

    const user = result.data.user || { username: result.credentials.username };
    saveUser(user);
    const password = form.elements.password;
    if (password) password.value = '';
    setStatus('signin-status', `Signed in as ${user.username}.`, 'success');
    window.location.assign('./home.html');
  });
}

if (signupForm) {
  listen('signup-form', 'submit', async (event, form) => {
    event.preventDefault();
    const result = await submitAuth({
      form,
      mode: 'signup',
      endpoint: '/api/signup',
      statusId: 'signup-status',
      busyLabel: 'Creating account…',
    });
    if (!result) return;

    const username = result.data.user?.username || result.credentials.username;
    form.reset();
    clearStatus('signup-status');

    const signinUsername = elem('signin-username');
    if (signinUsername) signinUsername.value = username;

    showPanel('signin');
    setStatus(
      'signin-status',
      'Account created. Sign in to continue.',
      'success',
    );

    const signinPassword = elem('signin-password');
    if (signinPassword) signinPassword.focus();
  });
}

listen('show-signup', 'click', (event) => {
  event.preventDefault();
  clearStatus('signin-status');
  showPanel('signup');
});

listen('show-signin', 'click', (event) => {
  event.preventDefault();
  clearStatus('signup-status');
  showPanel('signin');
});
