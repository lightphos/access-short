import { elem, listen } from './short.js';
import { clearUser, getUser } from './auth.js';

const user = getUser();

if (!user) {
  window.location.replace('./access.html');
} else {
  const username = elem('home-username');
  if (username) username.textContent = user.username;

  const avatar = elem('home-avatar');
  if (avatar) {
    avatar.textContent = user.username.trim().charAt(0).toUpperCase() || '?';
  }

  const userId = elem('home-user-id');
  if (userId) {
    userId.textContent =
      user.id !== null && user.id !== undefined ? `User ID: ${user.id}` : '';
  }

  const panel = elem('home-panel');
  if (panel) panel.classList.remove('hidden');

  listen('signout-btn', 'click', () => {
    clearUser();
    window.location.replace('./access.html');
  });
}
