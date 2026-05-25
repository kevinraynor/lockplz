import { templates, getTemplate } from './registry.js';
import { attachFullscreen } from './fullscreen.js';
import { randomFrom, loadStylesheet } from './utils.js';

const launcher = document.getElementById('launcher');
const stage = document.getElementById('stage');
const form = document.getElementById('launch-form');
const templateSelect = document.getElementById('template-select');
const toneRow = document.getElementById('tone-row');

const FORM_KEY = 'lockplz:lastForm';

// Populate the template dropdown.
function populateSelect() {
  const random = document.createElement('option');
  random.value = '__random';
  random.textContent = '🎲 Random';
  templateSelect.appendChild(random);

  for (const t of templates) {
    const opt = document.createElement('option');
    opt.value = t.id;
    opt.textContent = t.name;
    templateSelect.appendChild(opt);
  }

  updateToneVisibility();
  templateSelect.addEventListener('change', updateToneVisibility);
}

function updateToneVisibility() {
  const id = templateSelect.value;
  let supports;
  if (id === '__random') {
    supports = templates.some((t) => t.supportsTone);
  } else {
    supports = !!getTemplate(id)?.supportsTone;
  }
  toneRow.hidden = !supports;
}

// Repopulate the form from sessionStorage (used when returning via history.back).
function restoreForm() {
  try {
    const raw = sessionStorage.getItem(FORM_KEY);
    if (!raw) return;
    const saved = JSON.parse(raw);
    if (saved.name) form.elements.name.value = saved.name;
    if (saved.boss) form.elements.boss.value = saved.boss;
    if (saved.template) form.elements.template.value = saved.template;
    if (saved.tone) form.elements.tone.value = saved.tone;
    updateToneVisibility();
  } catch (e) { /* ignore */ }
}

function persistForm() {
  const data = new FormData(form);
  const payload = {
    name: String(data.get('name') || ''),
    boss: String(data.get('boss') || ''),
    template: String(data.get('template') || ''),
    tone: String(data.get('tone') || 'safe'),
  };
  try { sessionStorage.setItem(FORM_KEY, JSON.stringify(payload)); } catch (e) {}
}

// Mount a template into the stage. Hides the launcher.
let activeCleanup = null;
let detachFullscreen = null;
let activeTemplateId = null;

async function mountTemplate({ id, name, boss, tone, resolvedId }) {
  let template = resolvedId
    ? getTemplate(resolvedId)
    : (id === '__random' || !id ? randomFrom(templates) : getTemplate(id));
  if (!template) template = randomFrom(templates);

  // Tear down any previous mount first.
  await unmount();

  await loadStylesheet(`templates/${template.id}/template.css`);

  launcher.hidden = true;
  stage.hidden = false;
  stage.innerHTML = '';
  activeTemplateId = template.id;

  try {
    activeCleanup = await template.render(
      { name: name || 'Anonymous', boss: boss || '', tone: tone || 'safe' },
      stage,
    );
  } catch (err) {
    console.error('Template render failed:', err);
  }

  detachFullscreen = attachFullscreen(stage, () => history.back());
  return template;
}

async function unmount() {
  if (typeof activeCleanup === 'function') {
    try { activeCleanup(); } catch (e) { console.error(e); }
  }
  activeCleanup = null;
  if (typeof detachFullscreen === 'function') detachFullscreen();
  detachFullscreen = null;
  stage.innerHTML = '';
  stage.hidden = true;
  activeTemplateId = null;
}

function showLauncher() {
  unmount();
  launcher.hidden = false;
  if (document.fullscreenElement) {
    (document.exitFullscreen?.() || document.webkitExitFullscreen?.())?.catch?.(() => {});
  }
}

// Launch from the form: pushes a new history entry so browser-back returns here.
async function launchFromForm(formData) {
  persistForm();
  const requestedId = formData.template;
  const template = await mountTemplate({
    id: requestedId,
    name: formData.name,
    boss: formData.boss,
    tone: formData.tone,
  });
  const params = new URLSearchParams();
  params.set('t', template.id);
  if (formData.name) params.set('name', formData.name);
  if (formData.boss) params.set('boss', formData.boss);
  if (formData.tone && template.supportsTone) params.set('tone', formData.tone);
  history.pushState({ launched: true }, '', `?${params.toString()}`);
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(form);
  launchFromForm({
    template: data.get('template'),
    name: String(data.get('name') || '').trim(),
    boss: String(data.get('boss') || '').trim(),
    tone: String(data.get('tone') || 'safe'),
  });
});

// Render whatever the current URL says (or the launcher if nothing).
function renderFromUrl(replace = false) {
  const q = new URLSearchParams(location.search);
  const id = q.get('t');
  const name = q.get('name');
  if (id && name) {
    mountTemplate({
      resolvedId: id,
      id,
      name: name.trim(),
      boss: (q.get('boss') || '').trim(),
      tone: q.get('tone') || 'safe',
    });
  } else {
    showLauncher();
  }
}

// Back/forward navigation.
window.addEventListener('popstate', () => {
  renderFromUrl();
});

populateSelect();
restoreForm();
renderFromUrl(true);
