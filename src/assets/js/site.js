// Desert EZ Key Locksmith. Small, no dependencies. Everything works without it.
(() => {
  document.documentElement.classList.add('js');

  /* Open / closed, in Pacific time. Sunday to Thursday, 7 AM to 7 PM. */
  const HOURS = { days: [0, 1, 2, 3, 4], open: 7 * 60, close: 19 * 60 };
  const DAY = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  function pacificNow() {
    const parts = new Intl.DateTimeFormat('en-US', { timeZone: 'America/Los_Angeles', weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date());
    const get = (t) => parts.find((p) => p.type === t)?.value;
    const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    return { day, mins: Number(get('hour')) * 60 + Number(get('minute')) };
  }
  function statusText() {
    const { day, mins } = pacificNow();
    const workday = HOURS.days.includes(day);
    if (workday && mins >= HOURS.open && mins < HOURS.close) return { open: true, text: 'Open now, until 7 PM' };
    if (workday && mins < HOURS.open) return { open: false, text: 'Opens today at 7 AM. Text us now and we’ll reply first thing.' };
    let next = (day + 1) % 7;
    while (!HOURS.days.includes(next)) next = (next + 1) % 7;
    const when = next === (day + 1) % 7 ? 'tomorrow' : DAY[next];
    return { open: false, text: `Closed now. Opens ${when} at 7 AM. Text us and we’ll reply first thing.` };
  }
  function paintStatus() {
    const s = statusText();
    document.querySelectorAll('[data-status]').forEach((el) => {
      el.classList.toggle('is-open', s.open);
      const t = el.querySelector('[data-status-text]');
      if (t) t.textContent = el.closest('.top') ? (s.open ? 'Open now until 7 PM' : 'Closed now, opens 7 AM') : s.text;
    });
  }
  paintStatus();
  setInterval(paintStatus, 60000);

  /* Mobile menu */
  const menuBtn = document.querySelector('[data-menu]');
  const mnav = document.getElementById('mnav');
  menuBtn?.addEventListener('click', () => {
    const open = menuBtn.getAttribute('aria-expanded') === 'true';
    menuBtn.setAttribute('aria-expanded', String(!open));
    mnav.hidden = open;
  });

  /* What's locked? tabs */
  document.querySelectorAll('[data-tabs]').forEach((list) => {
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    const panels = tabs.map((t) => document.getElementById(t.getAttribute('aria-controls')));
    list.hidden = false;
    const select = (i, focus) => {
      tabs.forEach((t, j) => {
        const on = i === j;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        panels[j].hidden = !on;
      });
      if (focus) tabs[i].focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(i));
      t.addEventListener('keydown', (e) => {
        const k = { ArrowRight: 1, ArrowLeft: -1, Home: -i, End: tabs.length - 1 - i }[e.key];
        if (k === undefined) return;
        e.preventDefault();
        select((i + k + tabs.length) % tabs.length, true);
      });
    });
    select(0);
  });

  /* Text-us form: writes a text message on the visitor's phone. */
  document.querySelectorAll('[data-textform]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const d = new FormData(form);
      const body = `Hi Desert EZ Key, this is ${d.get('name')}. I need: ${d.get('need')} in ${d.get('city')}.${d.get('msg') ? ` ${d.get('msg')}` : ''}`;
      const phone = form.dataset.phone;
      const email = form.dataset.email;
      const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
      let note = form.querySelector('.tform-msg');
      if (!note) { note = document.createElement('p'); note.className = 'tform-msg'; note.setAttribute('role', 'status'); form.querySelector('.tform-foot').append(note); }
      if (phone && mobile) {
        const sep = /iPhone|iPad|iPod/i.test(navigator.userAgent) ? '&' : '?';
        location.href = `sms:+1${phone}${sep}body=${encodeURIComponent(body)}`;
        note.textContent = 'Your messages app should open with the text ready. Press send.';
      } else if (email) {
        location.href = `mailto:${email}?subject=${encodeURIComponent('Locksmith request: ' + d.get('need'))}&body=${encodeURIComponent(body)}`;
        note.textContent = 'Your email app should open with the message ready.';
      } else if (phone) {
        navigator.clipboard?.writeText(body);
        note.textContent = `Copied your message. Text it to (${phone.slice(0, 3)}) ${phone.slice(3, 6)}-${phone.slice(6)}, or call us.`;
      } else {
        note.textContent = 'Please call us. Texting will be available soon.';
      }
    });
  });
})();
