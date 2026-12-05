/* One classic script (no modules), so the site also works when index.html
   is opened straight from disk. Sections: project data, hero model, page motion. */
(function () {
'use strict';

/* Project data and the project page.
   To add a Loom video to a project, paste its share id into `loom`
   (the part after loom.com/share/). It then replaces the MP4. */

const PROJECTS = [
  {
    id: 'receptionist',
    flow: ['Call', 'AI answers', 'Booked', 'Lead saved'],
    title: 'AI voice receptionist',
    tagline: 'Answers the phone when you can’t.',
    image: 'assets/work-receptionist.png',
    video: 'assets/demos/ai-voice-receptionist.mp4',
    loom: '',
    what: 'A voice assistant picks up calls, answers common questions and books appointments straight into your calendar.',
    how: [
      'A customer calls, even after hours.',
      'The assistant answers their questions.',
      'It confirms name, phone number and time out loud.',
      'It books the slot in your calendar.',
      'Every call is saved as a lead.'
    ],
    helps: [
      'No more lost bookings from missed calls',
      'Every caller ends up on your lead list',
      'Runs at zero monthly cost on free tiers'
    ],
    code: 'https://github.com/MAAZMALIK6/ai-front-desk-n8n'
  },
  {
    id: 'whatsapp',
    flow: ['Message', 'AI reads chat', 'Reply sent'],
    title: 'WhatsApp support agent',
    tagline: 'Instant replies on WhatsApp, day and night.',
    image: 'assets/work-supportagent.png',
    video: 'assets/demos/whatsapp-support-bot.mp4',
    loom: '',
    what: 'An AI assistant replies to customers on WhatsApp in seconds and remembers the whole conversation.',
    how: [
      'A customer sends a text, a photo or a voice note.',
      'The assistant reads it with the rest of the chat for context.',
      'It sorts the message by type.',
      'It replies straight away.',
      'A person is pulled in when needed.'
    ],
    helps: [
      'Customers get an answer right away',
      'Your team only handles what needs a human',
      'Photos and voice notes don’t break it'
    ],
    code: 'https://github.com/MAAZMALIK6/WhatsApp-AI-Customer-Support-Lead-Response-Bot'
  },
  {
    id: 'lead-pipeline',
    flow: ['Form filled', 'Looked up', 'Scored', 'In HubSpot'],
    title: 'Leads straight into HubSpot',
    tagline: 'New leads land in your CRM, ready to call.',
    image: 'assets/work-leadpipeline.png',
    video: 'assets/demos/lead-pipeline-hubspot.mp4',
    loom: '',
    what: 'Leads from your forms are looked up, scored and added to HubSpot automatically, with no duplicates.',
    how: [
      'Someone fills in your form.',
      'Their company and contact details are looked up.',
      'They get a score from 0 to 100.',
      'They’re added to HubSpot, or updated if they’re already there.',
      'Hot leads ping your team on Slack and WhatsApp.'
    ],
    helps: [
      'Your reps stop researching and typing',
      'Hot leads get a fast reply',
      'Your CRM stays clean'
    ],
    result: 'At Mavericks United: roughly 50% less manual lead work.',
    code: 'https://github.com/MAAZMALIK6/Automated-Lead-Enrichment-Pipeline-n8n-Apollo.io-HubSpot'
  },
  {
    id: 'job-scraper',
    flow: ['Job boards', 'Deduped', 'Scored', 'Sheet'],
    title: 'Companies that are hiring',
    tagline: 'A fresh list of potential clients every day.',
    image: 'assets/work-jobscraper.png',
    video: '',
    loom: '',
    what: 'Finds companies that are actively hiring, which often means they need help, and sends the best ones to your sales team.',
    how: [
      'It runs by itself on a schedule.',
      'It searches job boards for the roles you pick.',
      'Duplicates are removed.',
      'Each company is scored against your rules.',
      'The best matches go to a Google Sheet, with an email summary.'
    ],
    helps: [
      'Your team starts each day with new leads',
      'No more searching job boards by hand'
    ],
    result: 'At Mavericks United: 200+ potential-client leads a day.',
    code: 'https://github.com/MAAZMALIK6/Job-scraper-with-n8n'
  },
  {
    id: 'clinics',
    flow: ['Find clinics', 'Check site', 'Draft email', 'You send'],
    title: 'Cold emails for clinics',
    tagline: 'Personal outreach, written for you to approve.',
    image: '',
    video: '',
    loom: '',
    what: 'Finds clinics, researches each one and writes a personal email. You just read it and press send.',
    how: [
      'It finds clinics on the map.',
      'It checks each website, reviews and contact email.',
      'AI picks the good fits and writes a personal email.',
      'Emails wait as Gmail drafts until you send them.',
      'Follow-ups and a morning to-do list are handled for you.'
    ],
    helps: [
      'Hours of research per lead, gone',
      'Nothing is sent without you',
      'People who opt out are never contacted again'
    ],
    code: 'https://github.com/MAAZMALIK6/clinic-lead-engine'
  },
  {
    id: 'receipts',
    flow: ['Receipt', 'Read', 'Checked', 'Sheet'],
    title: 'Receipts into a spreadsheet',
    tagline: 'Stop retyping receipts and invoices.',
    image: 'assets/work-receipt.png',
    video: '',
    loom: '',
    what: 'Reads receipts and invoices and types them into your spreadsheet. Anything that looks wrong goes to a short review list.',
    how: [
      'You drop in a PDF, a scan or a phone photo.',
      'The details are read, using AI for scans and photos.',
      'Totals and dates are checked.',
      'Good rows go into your sheet; unclear ones go to review.',
      'Anything that fails is logged with the reason.'
    ],
    helps: [
      'No more typing up receipts',
      'Fewer mistakes in your books',
      'Nothing goes missing without you knowing'
    ],
    code: 'https://github.com/MAAZMALIK6/ai-receipt-invoice-logger'
  }
];

/* GitHub projects shown under "Things I've built". Facts come from each repo's README.
   diagram: a short flow drawn in plain text, shown on the card and the page. */
const REPOS = [
  {
    id: 'orbit',
    title: 'Orbit',
    tagline: 'A Chrome extension that does web tasks for you, with any AI model.',
    repo: 'https://github.com/MAAZMALIK6/Orbit',
    panel: 'assets/orbit-panel.png',     // screenshot of the side panel: on the card and the page
    built: 'JavaScript · Chrome extension APIs · Chrome DevTools Protocol · no npm dependencies',
    diagram: [
      'your task',
      '  → plan the steps',
      '  → read the page',
      '  → click / type',
      '  → check it worked',
      '  → done, or ask you'
    ],
    what: 'You type a task in plain English. Orbit plans the steps, clicks and types on real websites, and checks the page after every action. It works with OpenAI, Anthropic, Gemini, OpenRouter, or a model running on your own computer through Ollama or LM Studio.',
    how: [
      'You give it a task in the side panel.',
      'It reads the page: text, buttons, fields and links.',
      'It takes one action at a time.',
      'It re-reads the page to confirm each step worked.',
      'It stops and asks you for logins, payments, CAPTCHAs or missing details.'
    ],
    structure: [
      ['Side panel', 'Where you type the task, watch progress and approve actions.'],
      ['Agent loop', 'Plans, acts, verifies and saves checkpoints so a run can resume.'],
      ['Model adapters', 'One connector per AI provider, cloud or local.'],
      ['Action checks', 'Validates every action and asks before anything changes a page.'],
      ['Browser driver', 'Clicks, types and switches tabs through Chrome’s debugger.']
    ],
    uses: [
      'Filling in long, repetitive web forms',
      'Comparing plans or prices across pages',
      'Pulling information out of websites',
      'Re-running a routine task from a saved shortcut'
    ]
  },
  {
    id: 'videdit',
    title: 'videdit',
    tagline: 'Raw footage in, captioned videos for every screen size out.',
    repo: 'https://github.com/MAAZMALIK6/videdit',
    image: 'assets/work-videdit.jpg',    // its local control panel, run from the repo
    built: 'Python · ffmpeg · Parakeet · Whisper · Remotion · runs on CPU only',
    diagram: [
      'raw video',
      '  → transcribe once',
      '  → who is speaking',
      '  → cut the silences',
      '  → reframe 16:9 / 9:16 / 1:1',
      '  → word-by-word captions'
    ],
    what: 'Give it a raw recording and it transcribes it, works out who said each word, cuts the silences and burns in animated captions. Landscape, vertical and square versions all come from one transcription pass.',
    how: [
      'It transcribes the audio once, word by word.',
      'It labels which speaker said each word.',
      'It removes silences.',
      'It reframes around faces for each screen size.',
      'It adds animated captions and renders every version.'
    ],
    structure: [
      ['Speech-to-text router', 'Parakeet for English and European languages; Urdu, Hindi and Arabic go to Whisper.'],
      ['Speaker detection', 'Tags each word with the person who said it.'],
      ['Editor', 'Cuts silence and crops for each aspect ratio.'],
      ['Captions', 'ASS for left-to-right text; Remotion for Urdu and Arabic script.'],
      ['Control panel', 'A local page to pick a video, start a run and watch the output.']
    ],
    uses: [
      'Turning one interview into YouTube, Reels and Shorts versions',
      'Captioning talking-head videos',
      'Pulling short clips out of a long recording'
    ]
  },
  {
    id: 'promptpk',
    title: 'PROMPT.PK',
    tagline: 'Describe a design, see it generated, order it on a t-shirt.',
    repo: 'https://github.com/MAAZMALIK6/PROMPT.PK',
    image: 'assets/work-promptpk.jpg',   // homepage, run locally from the repo
    built: 'Python · Django · PostgreSQL · Redis · Gunicorn · Sentry',
    diagram: [
      'your idea + style',
      '  → AI design',
      '  → save or share',
      '  → cart + checkout',
      '  → order tracking'
    ],
    what: 'An online store where shoppers type an idea, get an AI-generated design and order it printed on a t-shirt, all in one flow.',
    how: [
      'You describe an idea and pick a style and colour.',
      'The design is generated.',
      'You keep it private or share it on the community page.',
      'You add it to the cart and check out.',
      'The order moves from pending to shipped to delivered.'
    ],
    structure: [
      ['Design generator', 'Prompt, style and colour in; a design out.'],
      ['Explore page', 'Public designs shared by other users.'],
      ['Cart and orders', 'Session cart, checkout, orders that can mix catalogue items and custom designs.'],
      ['Accounts', 'Sign-up, dashboard, order history and saved designs.'],
      ['Security', 'Login lockout, rate limits, CSRF protection and error tracking.']
    ],
    uses: [
      'Print-on-demand t-shirt shops',
      'Merch stores for creators and events',
      'Any shop that sells customised products'
    ]
  }
];

const BOOK = (title) =>
  'https://mail.google.com/mail/?view=cm&fs=1&to=malikmaaz733%40gmail.com&su=' +
  encodeURIComponent('Something like: ' + title);

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* Smaller WebP copies of each screenshot live in assets/opt/ as
   <name>-720.webp and <name>-1440.webp; the browser picks the size it needs
   and the original file stays as the fallback. Add both when adding an image. */
const opt = (src) => 'assets/opt/' + src.split('/').pop().replace(/\.(png|jpe?g)$/i, '');
const CARD_SIZES = '(min-width: 1180px) 380px, (min-width: 761px) 50vw, 100vw';
const PAGE_SIZES = '(min-width: 1100px) 1040px, 100vw';
function pic(src, alt, sizes, attrs = '') {
  const o = opt(src);
  return `<picture><source type="image/webp" srcset="${o}-720.webp 720w, ${o}-1440.webp 1440w" sizes="${sizes}"><img src="${esc(src)}" alt="${esc(alt)}" ${attrs}></picture>`;
}
// the Orbit panel is small enough to need only one WebP copy
const panelPic = (src, alt, attrs = '') => `<picture><source type="image/webp" srcset="${opt(src)}-458.webp"><img src="${esc(src)}" alt="${esc(alt)}" ${attrs}></picture>`;

function shot(p, cls) {
  if (p.image) return `<div class="${cls}">${pic(p.image, '', cls === 'card-shot' ? CARD_SIZES : PAGE_SIZES, 'loading="lazy" decoding="async"')}</div>`;
  // the clinic engine has no screenshot: show its steps as a plain list
  return `<div class="${cls} card-shot--code"><pre>${p.how.map((s) => esc(s)).join('\n')}</pre></div>`;
}

function media(p) {
  if (p.loom) {
    return `<div class="pv-media"><iframe src="https://www.loom.com/embed/${esc(p.loom)}" title="${esc(p.title)} demo" allow="fullscreen" allowfullscreen loading="lazy"></iframe></div>`;
  }
  if (p.video) {
    return `<div class="pv-media"><video src="${esc(p.video)}" ${p.image ? `poster="${opt(p.image)}-1440.webp"` : ''} controls playsinline preload="none"></video></div>`;
  }
  return shot(p, 'pv-media');
}

function renderCards(grid) {
  grid.innerHTML = REPOS.map((p) => `
    <a class="card" href="#p-${p.id}" data-id="${p.id}">
      ${p.image ? shot(p, 'card-shot') : `<div class="card-shot card-shot--code card-shot--flow${p.panel ? ' card-shot--split' : ''}"><pre>${flow(p)}</pre>${p.panel ? panelPic(p.panel, "Orbit running in Chrome's side panel", 'class="flow-panel" loading="lazy" decoding="async"') : ''}</div>`}
      <div class="card-body">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.tagline)}</p>
        <span class="card-more">See how it works</span>
      </div>
    </a>`).join('');
}

// the plain-text flow, with the arrows picked out in the accent colour
const flow = (p) => p.diagram.map((l, i) => i ? esc(l).replace('→', '<b>→</b>') : `<em>${esc(l)}</em>`).join('\n');

const findProject = (id) => PROJECTS.find((p) => p.id === id) || REPOS.find((p) => p.id === id);

// barebones workflow next to a service page title: boxes joined by lines,
// animated by playFlow() once the page is open
function flowDiagram(steps) {
  const parts = [];
  steps.forEach((label, i) => {
    if (i) parts.push('<span class="flow-link"><span class="flow-dot"></span></span>');
    parts.push(`<span class="flow-node"><span class="flow-hl"></span>${esc(label)}</span>`);
  });
  return `<div class="flow" role="img" aria-label="${esc(steps.join(' then '))}">${parts.join('')}</div>`;
}

function renderProject(p) {
  const list = p.repo ? REPOS : PROJECTS;
  const i = list.indexOf(p);
  const next = list[(i + 1) % list.length];
  const head = `
    <div class="pv-bar">
      <button class="pv-close" type="button" data-close>Back</button>
      <span class="pv-count">${i + 1} / ${list.length}</span>
    </div>`;
  const foot = `
      <a class="pv-next" href="#p-${next.id}">
        <span>Next project</span>
        <strong>${esc(next.title)}</strong>
      </a>`;
  if (p.repo) {
    return head + `
    <article class="pv-body">
      <header class="pv-head">
        <h2 id="pv-title">${esc(p.title)}</h2>
        <p class="pv-tagline">${esc(p.tagline)}</p>
      </header>
      ${p.image ? `<div class="pv-media pv-media--shot">${pic(p.image, p.title + ' screenshot', PAGE_SIZES)}</div>` : p.panel ? `<div class="pv-media pv-media--panel">${panelPic(p.panel, p.title + " running in Chrome's side panel")}</div>` : `<div class="pv-media card-shot--code pv-media--flow"><pre>${flow(p)}</pre></div>`}
      <div class="pv-grid">
        <section class="pv-what">
          <h3>What it does</h3>
          <p>${esc(p.what)}</p>
        </section>
        <section>
          <h3>How it works</h3>
          <ol class="pv-steps">${p.how.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
        </section>
        <section>
          <h3>Use cases</h3>
          <ul class="pv-helps">${p.uses.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
        </section>
      </div>
      <section class="pv-structure">
        <h3>How it’s built</h3>
        <dl>${p.structure.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
        <p class="pv-built">${esc(p.built)}</p>
      </section>
      <div class="pv-actions">
        <a class="btn-primary" href="${esc(p.repo)}" target="_blank" rel="noopener">View on GitHub</a>
      </div>` + foot + `
    </article>`;
  }
  return head + `
    <article class="pv-body">
      <header class="pv-head${p.flow ? ' pv-head--flow' : ''}">
        <div>
          <h2 id="pv-title">${esc(p.title)}</h2>
          <p class="pv-tagline">${esc(p.tagline)}</p>
        </div>
        ${p.flow ? flowDiagram(p.flow) : ''}
      </header>
      ${media(p)}
      <div class="pv-grid">
        <section class="pv-what">
          <h3>What it does</h3>
          <p>${esc(p.what)}</p>
          ${p.result ? `<p class="pv-result">${esc(p.result)}</p>` : ''}
        </section>
        <section>
          <h3>How it works</h3>
          <ol class="pv-steps">${p.how.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
        </section>
        <section>
          <h3>How it helps your business</h3>
          <ul class="pv-helps">${p.helps.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
        </section>
      </div>
      <div class="pv-actions">
        <a class="btn-primary" href="${BOOK(p.title)}" target="_blank" rel="noopener">I want something like this</a>
        ${p.code ? `<a class="btn-secondary" href="${esc(p.code)}" target="_blank" rel="noopener">See the code</a>` : ''}
      </div>` + foot + `
    </article>`;
}

/* Hero model, built from plain HTML and CSS 3D transforms (no WebGL), so
   it runs in every browser and inside embedded previews.
   Three problem cards sit in an untidy pile. One at a time a card rides
   through the "Automation" block and comes out solved, landing in a neat
   column. When all three are solved they flip back onto the pile and it
   starts again. Runs only while the hero is on screen. */

const BW = 640, BH = 420;            // board size in design pixels
const CARD = 118, CARD_H = 12;       // card footprint and thickness
const MACH = { x: 320, y: 210, w: 150, d: 172, h: 74 };

const CARDS = [
  { problem: ['Missed', 'calls'], solved: ['Calls', 'answered'] },
  { problem: ['Leads', 'going cold'], solved: ['Leads', 'followed up'] },
  { problem: ['Piles of', 'paperwork'], solved: ['Paperwork', 'done'] }
];
const PILE = [ // x, y, rotation (deg)
  [96, 90, 15], [118, 214, -12], [92, 340, 7]
];
const SLOTS = [[556, 84], [556, 210], [556, 336]];
const ENTRY = [178, 210], INSIDE = [320, 210], EXIT = [462, 210];

const T = { lift: 0.7, in: 0.5, hold: 0.35, out: 0.45, land: 0.65, reset: 1.0, gap: 1.7 };

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t) => { const c = 1.6; return 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2); };
const clamp01 = (v) => Math.min(1, Math.max(0, v));
const lerp = (a, b, t) => a + (b - a) * t;

function el(tag, cls, parent) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (parent) parent.appendChild(n);
  return n;
}

/* a box made of five faces: top, front, back, left, right */
function box(w, d, h, cls) {
  const b = el('div', 'bx ' + cls);
  b.style.width = w + 'px';
  b.style.height = d + 'px';
  const f = (name, css) => { const n = el('div', 'bx-f bx-' + name, b); Object.assign(n.style, css); return n; };
  f('bottom', { width: w + 'px', height: d + 'px', top: '0', left: '0', transform: 'translateZ(0.5px)' });
  f('back', { width: w + 'px', height: h + 'px', top: '0', left: '0', transform: 'rotateX(90deg)' });
  f('left', { width: h + 'px', height: d + 'px', top: '0', left: '0', transform: 'rotateY(-90deg)' });
  f('right', { width: h + 'px', height: d + 'px', top: '0', left: w + 'px', transform: 'rotateY(-90deg)' });
  f('front', { width: w + 'px', height: h + 'px', top: d + 'px', left: '0', transform: 'rotateX(90deg)' });
  const top = f('top', { width: w + 'px', height: d + 'px', top: '0', left: '0', transform: 'translateZ(' + h + 'px)' });
  return { b, top };
}

function label(lines, solved) {
  const n = el('div', 'm3d-label' + (solved ? ' is-solved' : ''));
  el('span', 'm3d-mark', n);
  const t = el('span', 'm3d-text', n);
  t.innerHTML = lines.map((l) => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('<br>');
  return n;
}

function mountScene(host, { reduced = false } = {}) {
  const view = el('div', 'm3d');
  const scale = el('div', 'm3d-scale', view);
  const tilt = el('div', 'm3d-tilt', scale);
  const board = el('div', 'm3d-board', tilt);
  board.style.width = BW + 'px';
  board.style.height = BH + 'px';
  el('div', 'm3d-edge m3d-edge-front', board);
  el('div', 'm3d-edge m3d-edge-right', board);

  const track = el('div', 'm3d-track', board);
  Object.assign(track.style, { left: ENTRY[0] - 70 + 'px', top: MACH.y - 34 + 'px', width: EXIT[0] - ENTRY[0] + 140 + 'px', height: '68px' });

  // the automation block
  const mShadow = el('div', 'm3d-shadow m3d-shadow-machine', board);
  Object.assign(mShadow.style, { left: MACH.x - MACH.w / 2 + 10 + 'px', top: MACH.y - MACH.d / 2 + 14 + 'px', width: MACH.w + 'px', height: MACH.d + 'px' });
  const machine = box(MACH.w, MACH.d, MACH.h, 'm3d-machine');
  machine.b.style.left = MACH.x - MACH.w / 2 + 'px';
  machine.b.style.top = MACH.y - MACH.d / 2 + 'px';
  board.appendChild(machine.b);
  el('span', 'm3d-machine-name', machine.top).textContent = 'Automation';
  const lamp = el('span', 'm3d-lamp', machine.top);
  // dark mouths on the left and right faces, with a light strip above each
  machine.b.querySelectorAll('.bx-left, .bx-right').forEach((face) => {
    el('span', 'm3d-mouth', face);
    el('span', 'm3d-strip', face);
  });

  // cards
  const cards = CARDS.map((def, i) => {
    const shadow = el('div', 'm3d-shadow m3d-shadow-card', board);
    const bx = box(CARD, CARD, CARD_H, 'm3d-card');
    board.appendChild(bx.b);
    const pLabel = label(def.problem, false);
    const sLabel = label(def.solved, true);
    bx.top.append(pLabel, sLabel);
    const [px, py, pr] = PILE[i];
    return {
      b: bx.b, shadow, i,
      pile: { x: px, y: py, r: pr },
      slot: { x: SLOTS[i][0], y: SLOTS[i][1] },
      x: px, y: py, z: 0, r: pr, flip: 0,
      state: 'pile', t: 0, solved: false, hit: 0
    };
  });

  const setSolved = (c, on) => { c.solved = on; c.b.classList.toggle('is-solved', on); };

  function place(c) {
    c.b.style.transform =
      'translate3d(' + (c.x - CARD / 2).toFixed(1) + 'px,' + (c.y - CARD / 2).toFixed(1) + 'px,' + c.z.toFixed(1) + 'px)' +
      ' rotateZ(' + c.r.toFixed(2) + 'deg) rotateX(' + c.flip.toFixed(1) + 'deg)';
    // the shadow slides away from the card and fades as it lifts
    const lift = Math.max(0, c.z);
    c.shadow.style.transform =
      'translate3d(' + (c.x - CARD / 2 + 6 + lift * 0.35).toFixed(1) + 'px,' + (c.y - CARD / 2 + 8 + lift * 0.25).toFixed(1) + 'px,0)' +
      ' rotateZ(' + c.r.toFixed(2) + 'deg)';
    c.shadow.style.opacity = Math.max(0, 1 - lift / 160).toFixed(2);
  }

  host.appendChild(view);

  // fit the board to the host
  const fit = () => {
    const r = host.getBoundingClientRect();
    const s = Math.min(r.width / 720, r.height / 440);
    view.style.setProperty('--s', s.toFixed(4));
  };
  fit();
  new ResizeObserver(fit).observe(host);

  // pointer tilt
  let tx = 0, ty = 0, cx = 0, cy = 0;
  addEventListener('pointermove', (e) => {
    if (e.pointerType === 'touch') return;
    tx = (e.clientX / innerWidth) * 2 - 1;
    ty = (e.clientY / innerHeight) * 2 - 1;
  }, { passive: true });

  let heat = 0;
  const arc = (a, b, t, h) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), Math.sin(Math.PI * t) * h];

  function stepCard(c, dt) {
    if (c.state === 'pile') {
      c.x = c.pile.x; c.y = c.pile.y; c.r = c.pile.r; c.flip = 0;
      if (c.intro !== undefined) c.z = c.intro; else c.z = 0;
      return;
    }
    if (c.state === 'done') {
      c.hit = Math.max(0, c.hit - dt * 3);
      c.x = c.slot.x; c.y = c.slot.y; c.r = 0; c.flip = 0;
      c.z = -easeOut(c.hit) * 3;
      return;
    }
    if (c.state === 'run') {
      c.t += dt;
      let t = c.t;
      if (t < T.lift) {
        const k = easeInOut(t / T.lift);
        [c.x, c.y, c.z] = arc([c.pile.x, c.pile.y], ENTRY, k, 90);
        c.r = lerp(c.pile.r, 0, k);
        return;
      }
      t -= T.lift;
      if (t < T.in) {
        const k = easeInOut(t / T.in);
        c.x = lerp(ENTRY[0], INSIDE[0], k); c.y = ENTRY[1]; c.z = 4; c.r = 0;
        return;
      }
      t -= T.in;
      if (t < T.hold) {
        c.x = INSIDE[0]; c.y = INSIDE[1]; c.z = 4;
        if (!c.solved) setSolved(c, true);
        heat = 1;
        return;
      }
      t -= T.hold;
      if (t < T.out) {
        const k = easeInOut(t / T.out);
        c.x = lerp(INSIDE[0], EXIT[0], k); c.y = EXIT[1]; c.z = 4;
        return;
      }
      t -= T.out;
      if (t < T.land) {
        const k = easeOut(t / T.land);
        [c.x, c.y, c.z] = arc(EXIT, [c.slot.x, c.slot.y], k, 70);
        return;
      }
      c.state = 'done'; c.hit = 1;
      return;
    }
    if (c.state === 'reset') {
      c.t += dt;
      if (c.t < 0) return;
      const k = clamp01(c.t / T.reset);
      const e = easeInOut(k);
      [c.x, c.y, c.z] = arc([c.slot.x, c.slot.y], [c.pile.x, c.pile.y], e, gentle ? 60 : 150);
      c.r = lerp(0, c.pile.r, e);
      c.flip = gentle ? 0 : 360 * e; // a full flip in the air; the label changes while it faces down
      if (k > 0.5 && c.solved) setSolved(c, false);
      if (k >= 1) { c.state = 'pile'; c.flip = 0; }
    }
  }

  // scheduler
  const INTRO = 1.3;
  let elapsed = 0, next = INTRO + 0.4, queue = [0, 1, 2], resetAt = -1, gentle = false, elapsedStart = 0;
  cards.forEach((c) => { c.intro = 260; });

  function step(dt) {
    elapsed += dt;
    // intro: the block rises out of the board, then the cards drop onto the pile
    const mk = clamp01((elapsed - 0.1) / 0.8);
    machine.b.style.transform = 'translateZ(' + ((1 - easeOutBack(mk)) * -MACH.h).toFixed(1) + 'px)';
    cards.forEach((c) => {
      if (c.intro === undefined) return;
      const k = clamp01((elapsed - 0.35 - c.i * 0.13) / 0.6);
      c.intro = (1 - easeOutBack(k)) * 260;
      if (k >= 1) delete c.intro;
    });

    if (elapsed > next && queue.length) {
      const c = cards[queue.shift()];
      c.state = 'run'; c.t = 0;
      next = elapsed + T.gap;
    }
    if (!queue.length && resetAt < 0 && cards.every((c) => c.state === 'done')) resetAt = elapsed + 2.4;
    if (resetAt > 0 && elapsed > resetAt) {
      cards.forEach((c) => { c.state = 'reset'; c.t = -c.i * 0.1; });
      resetAt = -1;
      queue = [0, 1, 2];
      next = elapsed + T.reset + 1.0;
    }
    cards.forEach((c) => { stepCard(c, dt); place(c); });

    heat = Math.max(0, heat - dt * 1.6);
    view.style.setProperty('--heat', heat.toFixed(3));

    cx += (tx - cx) * 0.06;
    cy += (ty - cy) * 0.06;
    if (!gentle) tilt.style.transform = 'rotateX(' + (cy * -3).toFixed(2) + 'deg) rotateZ(' + (cx * 3).toFixed(2) + 'deg)';
  }

  if (reduced) {
    // reduced motion: keep the story, drop the drama. No drop-in, no
    // bounce, no flip, no pointer tilt, and everything moves slower.
    machine.b.style.transform = 'none';
    cards.forEach((c) => { delete c.intro; });
    Object.assign(T, { lift: 1.1, in: 0.8, hold: 0.5, out: 0.7, land: 1.0, reset: 1.4, gap: 2.6 });
    elapsed = INTRO; next = INTRO + 0.8;
    gentle = true;
  }

  step(0);
  host.classList.add('is-live');

  let raf = 0, running = false, onScreen = true, last = 0;
  const loop = (now) => {
    const dt = last ? Math.min((now - last) / 1000, 1 / 20) : 1 / 60;
    last = now;
    step(dt);
    raf = requestAnimationFrame(loop);
  };
  const setRunning = (on) => {
    if (on === running) return;
    running = on;
    if (on) { last = 0; raf = requestAnimationFrame(loop); } else cancelAnimationFrame(raf);
  };
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; setRunning(onScreen && !document.hidden); }).observe(host);
  document.addEventListener('visibilitychange', () => setRunning(onScreen && !document.hidden));
  setRunning(true);
}


/* Page motion: headline reveal, scroll reveals, header behaviour,
   process progress, subtle pointer tilt and lazy demo videos.
   The 3D model lives in scene.js and is loaded on its own, so the page
   still works if the CDN for three.js is slow or blocked. */


const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE_POINTER = matchMedia('(hover: hover) and (pointer: fine)').matches;
const root = document.documentElement;
// the opening curtain plays once per visit (see the inline script in <head>)
const INTRO = !REDUCED && !root.classList.contains('no-intro') && !!document.querySelector('.intro');

/* ---------- hero headline: words rise out of a mask ---------- */
function splitHeadline() {
  const h1 = document.querySelector('.hero h1');
  if (!h1 || REDUCED) return;
  const text = h1.textContent.trim();
  h1.setAttribute('aria-label', text);
  h1.textContent = '';
  text.split(/\s+/).forEach((word, i, arr) => {
    const outer = document.createElement('span');
    outer.className = 'w';
    outer.setAttribute('aria-hidden', 'true');
    const inner = document.createElement('span');
    inner.textContent = word;
    inner.style.setProperty('--d', i * 38 + 'ms');
    outer.appendChild(inner);
    h1.appendChild(outer);
    if (i < arr.length - 1) h1.appendChild(document.createTextNode(' '));
  });
  const wait = INTRO ? 950 : 0;
  setTimeout(() => requestAnimationFrame(() => h1.classList.add('is-in')), wait);
}

/* ---------- scroll reveal ---------- */
const REVEAL_GROUPS = [
  ['.hero-copy > :not(h1)', 70, INTRO ? 1250 : 380],
  ['.section-head > *', 80, 0],
  ['.service', 90, 0],
  ['.custom-note', 0, 0],
  ['.steps li', 110, 0],
  ['.card', 90, 0],
  ['.trust-list li', 80, 0],
  ['.faq details', 50, 0],
  ['.about-photo, .about-text > *', 70, 0],
  ['.site-footer > *', 80, 0]
];

function setupReveal() {
  if (REDUCED || !('IntersectionObserver' in window)) return;
  const els = [];
  REVEAL_GROUPS.forEach(([sel, step, base]) => {
    // stagger within each parent, not across the whole page
    const byParent = new Map();
    document.querySelectorAll(sel).forEach((el) => {
      const k = el.parentElement;
      const n = byParent.get(k) || 0;
      byParent.set(k, n + 1);
      el.setAttribute('data-reveal', '');
      el.style.setProperty('--d', base + Math.min(n, 6) * step + 'ms');
      els.push(el);
    });
  });
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        io.unobserve(e.target);
      });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0.1 }
  );
  els.forEach((el) => io.observe(el));
}

/* ---------- header: hide on scroll down, swap tone over dark bands ---------- */
function setupHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;
  const dark = Array.from(document.querySelectorAll('.work, .site-footer'));
  let lastY = scrollY;
  let ticking = false;

  const update = () => {
    ticking = false;
    const y = scrollY;
    const h = header.offsetHeight;
    header.classList.toggle('is-scrolled', y > 8);
    if (!REDUCED) {
      const goingDown = y > lastY + 4;
      const goingUp = y < lastY - 4;
      if (goingDown && y > innerHeight * 0.6) header.classList.add('is-hidden');
      else if (goingUp || y < 80) header.classList.remove('is-hidden');
    }
    lastY = y;
    const onNight = dark.some((el) => {
      const r = el.getBoundingClientRect();
      return r.top <= h / 2 && r.bottom >= h / 2;
    });
    header.classList.toggle('on-night', onNight);
  };
  addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  // a nav click should always land with the header visible
  header.addEventListener('focusin', () => header.classList.remove('is-hidden'));
  update();
}

/* ---------- process: the track fills and steps light up as you pass ---------- */
function setupSteps() {
  const list = document.querySelector('.steps');
  if (!list) return;
  const items = Array.from(list.children);
  if (REDUCED) {
    items.forEach((li) => li.classList.add('is-lit'));
    return;
  }
  list.style.setProperty('--progress', 0);
  let ticking = false;
  const update = () => {
    ticking = false;
    const r = list.getBoundingClientRect();
    // 0 when the list enters the lower third, 1 when it reaches the upper third
    const start = innerHeight * 0.85;
    const end = innerHeight * 0.35;
    const p = Math.min(1, Math.max(0, (start - r.top) / (start - end)));
    list.style.setProperty('--progress', p.toFixed(3));
    const wide = innerWidth > 960;
    items.forEach((li, i) => {
      const lit = wide ? p >= i / items.length + 0.02 : li.getBoundingClientRect().top < innerHeight * 0.7;
      li.classList.toggle('is-lit', lit);
    });
  };
  addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  addEventListener('resize', update);
  update();
}

/* ---------- pointer tilt on screenshots and the portrait (desktop only) ---------- */
function setupTilt() {
  if (REDUCED || !FINE_POINTER) return;
  const targets = document.querySelectorAll('.work .card-shot img, .about-photo img');
  targets.forEach((el) => {
    const frame = el.parentElement;
    frame.style.perspective = '900px';
    el.style.transition = 'transform 700ms cubic-bezier(0.16, 1, 0.3, 1)';
    el.style.transformOrigin = 'center';
    frame.addEventListener('pointermove', (e) => {
      const r = frame.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform =
        'scale(1.06) rotateY(' + (px * 6).toFixed(2) + 'deg) rotateX(' + (-py * 6).toFixed(2) + 'deg)';
    });
    frame.addEventListener('pointerleave', () => { el.style.transform = ''; });
  });
}

/* ---------- demo videos ----------
   To put a demo in a card, replace the <img> inside .card-shot with:
   <video src="assets/demos/NAME.mp4" poster="assets/work-NAME.png"
          muted loop playsinline preload="none" data-autoplay></video>
   It plays only while on screen, and never autoplays with reduced motion. */
function setupVideos() {
  const vids = document.querySelectorAll('video[data-autoplay]');
  if (!vids.length || REDUCED || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) v.play().catch(() => {});
      else v.pause();
    });
  }, { threshold: 0.35 });
  vids.forEach((v) => io.observe(v));
}

/* ---------- 3D model ---------- */
function loadScene() {
  const host = document.getElementById('stage');
  if (!host) return;
  // the model is plain HTML and CSS 3D; with reduced motion it renders as a still frame
  setTimeout(() => {
    try { mountScene(host, { reduced: REDUCED }); }
    catch (err) { console.warn('hero model unavailable', err); }
  }, INTRO ? 900 : 0);
}

/* ---------- project pages ----------
   Each card opens a full-screen page. Where the browser supports view
   transitions, the card's picture grows into the page's video; otherwise
   the page slides up. Routed on the hash (#p-id) so links can be shared. */
function setupProjects() {
  const grid = document.getElementById('work-grid');
  const view = document.getElementById('project-view');
  const scroller = document.getElementById('pv-scroll');
  if (!grid || !view) return;
  renderCards(grid);

  let current = null;
  let lastCard = null;
  let returnFocus = null;
  let anim = null;

  const byHash = () => {
    const m = /^#p-([a-z0-9-]+)$/.exec(location.hash);
    return m ? findProject(m[1]) || null : null;
  };
  // Lights each step of the service flow in turn while a dot carries the
  // work along the line. Web Animations, so it also runs (calmer, no moving
  // dot) when the system asks for reduced motion.
  const playFlow = () => {
    const flow = scroller.querySelector('.flow');
    if (!flow) return;
    const nodes = [...flow.querySelectorAll('.flow-hl')];
    const dots = [...flow.querySelectorAll('.flow-dot')];
    const step = REDUCED ? 1300 : 1000;
    const D = nodes.length * step + (REDUCED ? 1600 : 1400);
    const at = (i) => (i * step + 250) / D;
    const opts = { duration: D, iterations: Infinity, delay: 500 };
    nodes.forEach((n, i) => n.animate([
      { opacity: 0, offset: 0 }, { opacity: 0, offset: at(i) },
      { opacity: 1, offset: Math.min(at(i) + 0.05, 0.9) }, { opacity: 1, offset: 0.92 }, { opacity: 0, offset: 1 }
    ], opts));
    if (REDUCED) return;
    dots.forEach((d, i) => d.animate([
      { left: '0%', opacity: 0, offset: 0 },
      { left: '0%', opacity: 0, offset: at(i) + 0.04 },
      { left: '0%', opacity: 1, offset: at(i) + 0.05 },
      { left: '100%', opacity: 1, offset: at(i + 1) - 0.01 },
      { left: '100%', opacity: 0, offset: at(i + 1) },
      { left: '100%', opacity: 0, offset: 1 }
    ], { ...opts, easing: 'linear' }));
  };

  const show = (p) => {
    scroller.innerHTML = renderProject(p);
    playFlow();
    scroller.scrollTop = 0;
    view.hidden = false;
    root.classList.add('pv-open');
    current = p;
  };
  const hide = () => {
    view.querySelectorAll('video').forEach((v) => v.pause());
    view.hidden = true;
    root.classList.remove('pv-open');
    current = null;
  };
  // Opening a project feels like going to a new page: the site slides away to the left while the
  // project page slides in from the right; closing (or Back) plays it in reverse.
  // With animation effects off it is a short cross-fade with a small shift instead.
  const pageBehind = [document.querySelector('.site-header'), document.querySelector('main')].filter(Boolean);
  const PUSH = 'cubic-bezier(0.65, 0, 0.35, 1)';
  const DUR = REDUCED ? 520 : 760;
  const behind = (frames) => pageBehind.map((el) => el.animate(frames, { duration: DUR, easing: PUSH }));
  const SHADOW = '-30px 0 60px rgba(18, 20, 18, 0.14)';

  function open(p) {
    if (current === p) return;
    anim?.cancel();
    const switching = !!current;
    if (!switching) returnFocus = document.activeElement;
    show(p);
    if (switching) {
      // next project: the new page slides in over the old one
      scroller.animate(REDUCED ? [{ opacity: 0 }, { opacity: 1 }]
        : [{ opacity: 0, transform: 'translateX(80px)' }, { opacity: 1, transform: 'none' }],
        { duration: REDUCED ? 300 : 520, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
    } else if (REDUCED) {
      // old page fades out first, then the new one fades in: no muddy overlap
      anim = view.animate([{ opacity: 0, transform: 'translateX(24px)' }, { opacity: 0, transform: 'translateX(24px)', offset: 0.45 }, { opacity: 1, transform: 'none' }], { duration: DUR, easing: 'ease-out' });
      behind([{ opacity: 1 }, { opacity: 0, offset: 0.45 }, { opacity: 0 }]);
    } else {
      anim = view.animate([
        { transform: 'translateX(100%)', boxShadow: SHADOW },
        { transform: 'translateX(0)', boxShadow: SHADOW, offset: 0.95 },
        { transform: 'translateX(0)', boxShadow: 'none' }
      ], { duration: DUR, easing: PUSH });
      behind([{ transform: 'none', opacity: 1 }, { transform: 'translateX(-28%)', opacity: 0.4 }]);
      scroller.animate([{ opacity: 0 }, { opacity: 0, offset: 0.35 }, { opacity: 1 }], { duration: DUR, easing: 'ease-out' });
    }
    lastCard = p.id;
    setTimeout(() => view.querySelector('[data-close]')?.focus({ preventScroll: true }), 60);
  }

  function close() {
    if (!current) return;
    anim?.cancel();
    view.querySelectorAll('video').forEach((v) => v.pause());
    if (REDUCED) {
      anim = view.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(24px)', offset: 0.5 }, { opacity: 0 }], { duration: DUR, easing: 'ease-in' });
      behind([{ opacity: 0 }, { opacity: 0, offset: 0.5 }, { opacity: 1 }]);
    } else {
      anim = view.animate([
        { transform: 'translateX(0)', boxShadow: SHADOW },
        { transform: 'translateX(100%)', boxShadow: SHADOW }
      ], { duration: DUR, easing: PUSH });
      behind([{ transform: 'translateX(-28%)', opacity: 0.4 }, { transform: 'none', opacity: 1 }]);
    }
    root.classList.remove('pv-open');
    current = null;
    anim.onfinish = () => { if (!current) hide(); anim = null; };
    if (returnFocus && returnFocus.focus) returnFocus.focus({ preventScroll: true });
  }

  const route = () => { const p = byHash(); if (p) open(p); else close(); };
  addEventListener('hashchange', route);

  const clearHash = () => {
    try { history.replaceState(null, '', location.pathname + location.search); } catch (e) { location.hash = ''; }
    close();
  };
  view.addEventListener('click', (e) => {
    if (e.target.closest('[data-close]')) { e.preventDefault(); clearHash(); }
  });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && current) clearHash(); });

  route();
}

setupProjects();
splitHeadline();
setupReveal();
setupHeader();
setupSteps();
setupTilt();
setupVideos();
loadScene();

})();
