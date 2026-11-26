// main.js — boots NusaStat: year picker, hash routing, first render.
import { render, state } from './views.js';

const yearSelect = document.getElementById('year-select');

function applyYear() {
  state.year = Number(yearSelect.value);
  render();
}

yearSelect.addEventListener('change', applyYear);
window.addEventListener('hashchange', render);
render();
