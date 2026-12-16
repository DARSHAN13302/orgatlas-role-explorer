'use strict';

(() => {
  const get = (id) => document.getElementById(id);
  const fields = [
    'Reports to',
    'Power to decide',
    'What they do',
    'How they contribute',
    'Experience',
    'Rough pay',
    'Skills',
    'Tools',
    'Also called in software',
    'In hardware and other industries',
  ];

  let roles = [];

  function isRoleRecord(value) {
    return Array.isArray(value)
      && value.length === 13
      && value.every((field) => typeof field === 'string' && field.length <= 1000);
  }

  function speak(lines) {
    if (!('speechSynthesis' in window) || typeof window.SpeechSynthesisUtterance !== 'function') return;

    const speech = window.speechSynthesis;
    speech.cancel();
    const voice = speech.getVoices().find((candidate) => candidate.lang === 'en-IN');

    for (const line of lines) {
      const utterance = new window.SpeechSynthesisUtterance(line);
      utterance.rate = 0.82;
      utterance.pitch = 1.1;
      utterance.lang = 'en-IN';
      if (voice) utterance.voice = voice;
      speech.speak(utterance);
    }
  }

  function appendDetail(container, label, value) {
    const paragraph = document.createElement('p');
    const heading = document.createElement('strong');
    heading.textContent = `${label}: `;
    paragraph.append(heading, document.createTextNode(value));
    container.appendChild(paragraph);
  }

  function showRole(role) {
    if (!isRoleRecord(role)) return;

    const info = get('info');
    const title = document.createElement('h2');
    title.id = 'role-heading';
    title.textContent = `${role[0]} ${role[1]}`;
    info.replaceChildren(title);

    const spokenLines = [`Hello friend! Let us meet the ${role[1]}.`];
    fields.forEach((field, index) => {
      const value = role[index + 3];
      appendDetail(info, field, value);
      spokenLines.push(`${field}: ${value}.`);
    });

    get('panel').hidden = false;
    speak(spokenLines);
    if (typeof get('panel').scrollIntoView === 'function') {
      get('panel').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }

  function draw(query = '') {
    const grid = get('grid');
    grid.replaceChildren();
    const normalizedQuery = query.trim().toLocaleLowerCase();
    let currentGroup = '';

    const matches = roles.filter((role) => role.join(' ').toLocaleLowerCase().includes(normalizedQuery));

    if (matches.length === 0) {
      grid.textContent = 'No matching roles. Try another search.';
      return;
    }

    for (const role of matches) {
      const group = role[2];
      if (group !== currentGroup) {
        currentGroup = group;
        const heading = document.createElement('h3');
        heading.textContent = group;
        grid.appendChild(heading);
      }

      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'card';
      const icon = document.createElement('span');
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = role[0];
      const name = document.createElement('strong');
      name.textContent = role[1];
      button.append(icon, name);
      button.addEventListener('click', () => showRole(role));
      grid.appendChild(button);
    }
  }

  async function loadRoles() {
    const grid = get('grid');
    try {
      const response = await fetch('/api/roles', {
        method: 'GET',
        credentials: 'same-origin',
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error(`Role API returned ${response.status}`);

      const payload = await response.json();
      if (!Array.isArray(payload) || payload.length > 500 || !payload.every(isRoleRecord)) {
        throw new Error('Role API returned an invalid data format');
      }

      roles = payload;
      draw(get('q').value);
    } catch (_error) {
      grid.textContent = 'Could not load roles. Please refresh and try again.';
    }
  }

  get('q').addEventListener('input', (event) => draw(event.target.value));
  get('play').addEventListener('click', () => {
    const info = get('info');
    const lines = Array.from(info.querySelectorAll('p'), (paragraph) => paragraph.textContent);
    const title = info.querySelector('h2');
    if (title) speak([title.textContent, ...lines]);
  });
  get('stop').addEventListener('click', () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  });

  loadRoles();
})();
