// My posts (UC-005, UC-006, UC-011).
import { items } from '../api/endpoints.js';
import { itemCard } from '../components/itemCard.js';

export async function render(container) {
  container.innerHTML = `
    <h1>My Posts</h1>
    <p class="list-status" role="status">Loading...</p>
    <div id="my-posts-list"></div>
  `;

  const list = container.querySelector('#my-posts-list');
  const status = container.querySelector('.list-status');

  try {
    const posts = await items.listMine();

    if (posts.length === 0) {
      status.textContent = 'You have not published any posts yet.';
      return;
    }

    status.textContent = '';
    list.innerHTML = posts.map(itemCard).join('');
  } catch (error) {
    console.error('Failed to load own posts:', error);
    status.textContent = 'Could not load your posts. Please try again.';
  }
}