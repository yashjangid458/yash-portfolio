/* ==========================================
   Yash Jangid Bento Portfolio - Core Logic
   ========================================== */

const SVG_NS = 'http://www.w3.org/2000/svg';

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined && text !== null) node.textContent = text;
  return node;
}

function createSvgIcon(type, size) {
  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('stroke-linecap', 'round');
  svg.setAttribute('stroke-linejoin', 'round');
  if (size) {
    svg.setAttribute('width', String(size));
    svg.setAttribute('height', String(size));
  }

  const shapes = {
    code: [
      ['polyline', { points: '16 18 22 12 16 6' }],
      ['polyline', { points: '8 6 2 12 8 18' }]
    ],
    cube: [
      ['path', { d: 'M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z' }],
      ['polyline', { points: '3.27 6.96 12 12.01 20.73 6.96' }],
      ['line', { x1: '12', y1: '22.08', x2: '12', y2: '12' }]
    ],
    server: [
      ['rect', { x: '2', y: '2', width: '20', height: '8', rx: '2', ry: '2' }],
      ['rect', { x: '2', y: '14', width: '20', height: '8', rx: '2', ry: '2' }],
      ['line', { x1: '6', y1: '6', x2: '6.01', y2: '6' }],
      ['line', { x1: '6', y1: '18', x2: '6.01', y2: '18' }]
    ],
    database: [
      ['ellipse', { cx: '12', cy: '5', rx: '9', ry: '3' }],
      ['path', { d: 'M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5' }],
      ['path', { d: 'M3 12c0 1.66 4 3 9 3s9-1.34 9-3' }]
    ],
    layers: [
      ['polygon', { points: '12 2 2 7 12 12 22 7 12 2' }],
      ['polyline', { points: '2 17 12 22 22 17' }],
      ['polyline', { points: '2 12 12 17 22 12' }]
    ],
    terminal: [
      ['polyline', { points: '4 17 10 11 4 5' }],
      ['line', { x1: '12', y1: '19', x2: '20', y2: '19' }]
    ],
    file: [
      ['path', { d: 'M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z' }],
      ['polyline', { points: '14 2 14 8 20 8' }],
      ['line', { x1: '16', y1: '13', x2: '8', y2: '13' }],
      ['line', { x1: '16', y1: '17', x2: '8', y2: '17' }],
      ['polyline', { points: '10 9 9 9 8 9' }]
    ],
    github: [
      ['path', { d: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22' }]
    ],
    mail: [
      ['path', { d: 'M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z' }],
      ['polyline', { points: '22,6 12,13 2,6' }]
    ],
    phone: [
      ['path', { d: 'M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z' }]
    ],
    pin: [
      ['path', { d: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z' }],
      ['circle', { cx: '12', cy: '10', r: '3' }]
    ],
    linkedin: [
      ['path', { d: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z' }],
      ['rect', { x: '2', y: '9', width: '4', height: '12' }],
      ['circle', { cx: '4', cy: '4', r: '2' }]
    ]
  };

  (shapes[type] || shapes.code).forEach(([tag, attrs]) => {
    const child = document.createElementNS(SVG_NS, tag);
    Object.entries(attrs).forEach(([k, v]) => child.setAttribute(k, v));
    svg.appendChild(child);
  });

  return svg;
}

function bootstrapPortfolio() {
  const initializers = [
    { name: 'BootLoader', fn: initBootLoader },
    { name: 'PortfolioContent', fn: initPortfolioContent },
    { name: 'ParticleBackground', fn: initParticleBackground },
    { name: '3DDeckRouter', fn: init3DDeckRouter },
    { name: '3DTiltEffect', fn: init3DTiltEffect },
    { name: 'ProjectModal', fn: initProjectModal },
    { name: 'SkillsControls', fn: initSkillsControls },
    { name: 'BentoChatAgent', fn: initBentoChatAgent },
    { name: 'CursorGlow', fn: initCursorGlow },
    { name: 'AudioSynthesizer', fn: initAudioSynthesizer },
    { name: 'DynamicFooterYear', fn: initDynamicFooterYear },
    { name: 'ContactForm', fn: initContactForm }
  ];

  initializers.forEach(item => {
    try {
      item.fn();
    } catch (err) {
      console.warn(`[WARN] Portfolio initializer '${item.name}' failed:`, err);
    }
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrapPortfolio);
} else {
  bootstrapPortfolio();
}

/* ==========================================
   0. DATA-DRIVEN FUTURE-PROOF RENDERING
   ========================================== */
function initPortfolioContent() {
  const data = window.PORTFOLIO_DATA;
  if (!data) return;

  renderProfileAndFooter(data);
  renderSkillsSection(data);
  renderResumeIde(data);
  renderExperienceSection(data);
  renderProjectsSection(data);
  renderContactInfo(data);
}

function renderProfileAndFooter(data) {
  const { profile, contact } = data;
  const setText = (id, value) => {
    const node = document.getElementById(id);
    if (node && value) node.textContent = value;
  };

  setText('header-initials', profile.initials);
  setText('header-name', profile.name.toUpperCase());
  setText('header-subtitle', profile.headerSubtitle);
  setText('hero-status-text', profile.statusPill);
  setText('hero-name', profile.name);
  setText('hero-role', profile.role);
  setText('hero-description', profile.summary);
  setText('home-badge-text', profile.homeBadge);

  const photoEl = document.getElementById('hero-photo');
  if (photoEl && profile.photo) {
    photoEl.src = profile.photo;
    photoEl.alt = profile.name;
  }

  const resumeBtn = document.getElementById('home-download-resume');
  if (resumeBtn && profile.resumeUrl) {
    resumeBtn.href = profile.resumeUrl;
  }

  const footerSocials = document.getElementById('footer-socials');
  if (footerSocials) {
    footerSocials.textContent = '';
    const links = [
      { label: 'LinkedIn', href: contact.linkedin, external: true },
      { label: 'GitHub', href: contact.github, external: true },
      { label: contact.email, href: `mailto:${contact.email}`, external: false }
    ];
    links.forEach(item => {
      const a = el('a', 'footer-social-link', item.label);
      a.href = item.href;
      if (item.external) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      footerSocials.appendChild(a);
    });
  }
}

function renderSkillsSection(data) {
  const container = document.getElementById('skills-visual-container');
  if (!container) return;
  container.textContent = '';

  data.skills.forEach(group => {
    const card = el('div', 'skills-card');
    const title = el('div', 'skills-card-title');
    title.appendChild(createSvgIcon(group.icon));
    title.appendChild(document.createTextNode(group.title));
    card.appendChild(title);

    const list = el('div', 'skills-list');
    group.items.forEach(skill => {
      const item = el('div', 'skill-item');
      const info = el('div', 'skill-info');
      info.appendChild(el('span', 'skill-name', skill.name));
      info.appendChild(el('span', 'skill-percentage', `${skill.level}%`));

      const barBg = el('div', 'skill-bar-bg');
      const barFill = el('div', 'skill-bar-fill');
      barFill.style.width = `${skill.level}%`;
      barBg.appendChild(barFill);

      item.appendChild(info);
      item.appendChild(barBg);
      list.appendChild(item);
    });

    card.appendChild(list);
    container.appendChild(card);
  });
}

function appendCodeToken(parent, cls, text) {
  if (!cls) {
    parent.appendChild(document.createTextNode(text));
    return;
  }
  parent.appendChild(el('span', cls, text));
}

function renderResumeIde(data) {
  const jsonCode = document.querySelector('#code-json code');
  const pyCode = document.querySelector('#code-py code');
  const yamlCode = document.querySelector('#code-yaml code');
  if (!jsonCode || !pyCode || !yamlCode) return;

  const topSkills = data.skills.flatMap(g => g.items.map(i => i.name)).slice(0, 8);
  const latestExp = data.experience[0];
  const latestEdu = data.education[0];

  // 1. JSON view built dynamically from PORTFOLIO_DATA
  jsonCode.textContent = '';
  const jsonLines = [
    [['code-bracket', '{']],
    [['', '  '], ['code-key', '"name"'], ['', ': '], ['code-val', `"${data.profile.name}"`], ['', ',']],
    [['', '  '], ['code-key', '"title"'], ['', ': '], ['code-val', `"${data.profile.role}"`], ['', ',']],
    [['', '  '], ['code-key', '"core_skills"'], ['', ': '], ['code-bracket', '[']],
    ...topSkills.map((s, idx) => [
      ['', '    '], ['code-val', `"${s}"`], ['', idx < topSkills.length - 1 ? ',' : '']
    ]),
    [['', '  '], ['code-bracket', ']'], ['', ',']],
    [['', '  '], ['code-key', '"experience"'], ['', ': '], ['code-bracket', '[']],
    ...data.experience.flatMap((exp, expIdx) => [
      [['', '    '], ['code-bracket', '{']],
      [['', '      '], ['code-key', '"role"'], ['', ': '], ['code-val', `"${exp.role}"`], ['', ',']],
      [['', '      '], ['code-key', '"company"'], ['', ': '], ['code-val', `"${exp.company}"`], ['', ',']],
      [['', '      '], ['code-key', '"duration"'], ['', ': '], ['code-val', `"${exp.duration}"`], ['', ',']],
      [['', '      '], ['code-key', '"highlights"'], ['', ': '], ['code-bracket', '[']],
      ...exp.highlights.map((h, hIdx) => [
        ['', '        '], ['code-val', `"${h}"`], ['', hIdx < exp.highlights.length - 1 ? ',' : '']
      ]),
      [['', '      '], ['code-bracket', ']']],
      [['', '    '], ['code-bracket', '}'], ['', expIdx < data.experience.length - 1 ? ',' : '']]
    ]),
    [['', '  '], ['code-bracket', ']'], ['', ',']],
    [['', '  '], ['code-key', '"education"'], ['', ': '], ['code-bracket', '{']],
    [['', '    '], ['code-key', '"degree"'], ['', ': '], ['code-val', `"${latestEdu.degree}"`], ['', ',']],
    [['', '    '], ['code-key', '"institution"'], ['', ': '], ['code-val', `"${latestEdu.institution}"`], ['', ',']],
    [['', '    '], ['code-key', '"duration"'], ['', ': '], ['code-val', `"${latestEdu.duration}"`]],
    [['', '  '], ['code-bracket', '}']],
    [['code-bracket', '}']]
  ];
  jsonLines.forEach((tokens, idx) => {
    tokens.forEach(([cls, txt]) => appendCodeToken(jsonCode, cls, txt));
    if (idx < jsonLines.length - 1) jsonCode.appendChild(document.createTextNode('\n'));
  });
  jsonCode.parentElement.dataset.lines = String(jsonLines.length);

  // 2. Python view built dynamically from PORTFOLIO_DATA
  pyCode.textContent = '';
  const pyLines = [
    [['code-keyword', 'class'], ['', ' '], ['code-class', 'YashJangid'], ['code-bracket', ':']],
    [['', '    '], ['code-keyword', 'def'], ['', ' '], ['code-func', '__init__'], ['code-bracket', '('], ['', 'self'], ['code-bracket', '):']],
    [['', '        self'], ['code-op', '.'], ['', 'name '], ['code-op', '='], ['', ' '], ['code-val', `"${data.profile.name}"`]],
    [['', '        self'], ['code-op', '.'], ['', 'role '], ['code-op', '='], ['', ' '], ['code-val', `"${data.profile.role}"`]],
    [['', '        self'], ['code-op', '.'], ['', 'education '], ['code-op', '='], ['', ' '], ['code-val', `"${latestEdu.institution} (${latestEdu.duration})"`]],
    [['', '        self'], ['code-op', '.'], ['', 'latest_experience '], ['code-op', '='], ['', ' '], ['code-val', `"${latestExp ? `${latestExp.role} @ ${latestExp.company}` : 'Available'}"`]],
    [['', '        self'], ['code-op', '.'], ['', 'projects '], ['code-op', '='], ['', ' '], ['code-bracket', '[']],
    ...data.projects.map((p, idx) => [
      ['', '            '], ['code-val', `"${p.title}"`], ['', idx < data.projects.length - 1 ? ',' : '']
    ]),
    [['', '        '], ['code-bracket', ']']],
    [['']],
    [['', '    '], ['code-keyword', 'def'], ['', ' '], ['code-func', 'production_metrics'], ['code-bracket', '('], ['', 'self'], ['code-bracket', '):']],
    [['', '        '], ['code-keyword', 'return'], ['', ' '], ['code-bracket', '{']],
    [['', '            '], ['code-val', '"rag_latency_gain"'], ['', ': '], ['code-val', '"78% faster (1.2-1.7s)"'], ['', ',']],
    [['', '            '], ['code-val', '"semantic_cache"'], ['', ': '], ['code-val', '"Redis + LocalMemoryCache"'], ['', ',']],
    [['', '            '], ['code-val', '"hybrid_retrieval"'], ['', ': '], ['code-val', '"Vector + BM25 + Neo4j (RRF)"'], ['', ',']],
    [['', '            '], ['code-val', '"status"'], ['', ': '], ['code-val', '"Open to Work"']],
    [['', '        '], ['code-bracket', '}']],
    [['']],
    [['code-keyword', 'if'], ['', ' __name__ '], ['code-op', '=='], ['', ' '], ['code-val', '"__main__"'], ['code-bracket', ':']],
    [['', '    yash '], ['code-op', '='], ['', ' '], ['code-class', 'YashJangid'], ['code-bracket', '()']],
    [['', '    '], ['code-func', 'print'], ['code-bracket', '('], ['', 'yash'], ['code-op', '.'], ['code-func', 'production_metrics'], ['code-bracket', '())']]
  ];
  pyLines.forEach((tokens, idx) => {
    tokens.forEach(([cls, txt]) => appendCodeToken(pyCode, cls, txt));
    if (idx < pyLines.length - 1) pyCode.appendChild(document.createTextNode('\n'));
  });
  pyCode.parentElement.dataset.lines = String(pyLines.length);

  // 3. YAML view built dynamically from PORTFOLIO_DATA
  yamlCode.textContent = '';
  const yamlLines = [
    [['code-key', 'engineer'], ['', ':']],
    [['', '  '], ['code-key', 'name'], ['', ': '], ['code-val', `"${data.profile.name}"`]],
    [['', '  '], ['code-key', 'title'], ['', ': '], ['code-val', `"${data.profile.role}"`]],
    [['', '  '], ['code-key', 'experience'], ['', ':']],
    ...data.experience.flatMap(exp => [
      [['', '    - '], ['code-key', 'role'], ['', ': '], ['code-val', `"${exp.role}"`]],
      [['', '      '], ['code-key', 'company'], ['', ': '], ['code-val', `"${exp.company}"`]],
      [['', '      '], ['code-key', 'period'], ['', ': '], ['code-val', `"${exp.duration}"`]]
    ]),
    [['', '  '], ['code-key', 'skills'], ['', ':']],
    ...data.skills.map(cat => [
      ['', '    '], ['code-key', cat.id.replace('-', '_')], ['', ': '], ['code-val', `[${cat.items.map(i => i.name).join(', ')}]`]
    ]),
    [['', '  '], ['code-key', 'education'], ['', ':']],
    ...data.education.map(ed => [
      ['', '    - '], ['code-val', `${ed.degree} (${ed.duration})`]
    ])
  ];
  yamlLines.forEach((tokens, idx) => {
    tokens.forEach(([cls, txt]) => appendCodeToken(yamlCode, cls, txt));
    if (idx < yamlLines.length - 1) yamlCode.appendChild(document.createTextNode('\n'));
  });
  yamlCode.parentElement.dataset.lines = String(yamlLines.length);

  updateIdeLineNumbers(jsonLines.length);
}

function updateIdeLineNumbers(count) {
  const container = document.getElementById('ide-line-numbers');
  if (!container) return;
  container.textContent = '';
  for (let i = 1; i <= count; i++) {
    container.appendChild(el('span', null, String(i)));
  }
}

function renderExperienceSection(data) {
  const expTimeline = document.getElementById('experience-timeline');
  const eduTimeline = document.getElementById('education-timeline');
  const courseworkList = document.getElementById('coursework-list');

  if (expTimeline) {
    expTimeline.textContent = '';
    data.experience.forEach(exp => {
      const item = el('div', 'timeline-item');
      item.appendChild(el('div', 'timeline-node'));

      const content = el('div', 'timeline-content');
      const header = el('div', 'timeline-header');

      const left = el('div');
      left.appendChild(el('h3', 'timeline-role', exp.role));
      left.appendChild(el('div', 'timeline-company', `${exp.company}${exp.type ? ` | ${exp.type}` : ''}`));

      header.appendChild(left);
      header.appendChild(el('div', 'timeline-duration', exp.duration));
      content.appendChild(header);

      if (exp.metrics && exp.metrics.length > 0) {
        const metricsRow = el('div', 'timeline-metrics');
        exp.metrics.forEach(metric => {
          metricsRow.appendChild(el('span', 'timeline-metric-pill', metric));
        });
        content.appendChild(metricsRow);
      }

      const body = el('div', 'timeline-body');
      const ul = el('ul');
      exp.highlights.forEach(bullet => {
        ul.appendChild(el('li', null, bullet));
      });
      body.appendChild(ul);

      if (exp.tags && exp.tags.length > 0) {
        const tagsRow = el('div', 'project-tags');
        tagsRow.style.marginTop = '14px';
        exp.tags.forEach(tag => {
          tagsRow.appendChild(el('span', 'project-tag', tag));
        });
        body.appendChild(tagsRow);
      }

      content.appendChild(body);
      item.appendChild(content);
      expTimeline.appendChild(item);
    });
  }

  if (eduTimeline) {
    eduTimeline.textContent = '';
    data.education.forEach(ed => {
      const item = el('div', 'timeline-item');
      item.appendChild(el('div', 'timeline-node'));

      const content = el('div', 'timeline-content');
      const header = el('div', 'timeline-header');

      const left = el('div');
      left.appendChild(el('h3', 'timeline-role', ed.degree));
      left.appendChild(el('div', 'timeline-company', ed.institution));

      header.appendChild(left);
      header.appendChild(el('div', 'timeline-duration', ed.duration));
      content.appendChild(header);

      if (ed.details) {
        const body = el('div', 'timeline-body');
        body.appendChild(el('p', null, ed.details));
        content.appendChild(body);
      }

      item.appendChild(content);
      eduTimeline.appendChild(item);
    });
  }

  if (courseworkList) {
    courseworkList.textContent = '';
    data.coursework.forEach(course => {
      courseworkList.appendChild(el('span', 'coursework-pill', course));
    });
  }
}

const activeSimulators = new Set();

function renderProjectsSection(data) {
  const container = document.getElementById('projects-container');
  if (!container) return;
  container.textContent = '';

  data.projects.forEach(project => {
    const card = el('div', 'project-card');

    const header = el('div', 'project-header');
    const iconBox = el('div', 'project-icon');
    iconBox.appendChild(createSvgIcon(project.icon || 'file'));

    const linksBox = el('div', 'project-links');
    if (project.repoUrl) {
      const repoLink = el('a', 'project-link-btn');
      repoLink.href = project.repoUrl;
      repoLink.target = '_blank';
      repoLink.rel = 'noopener noreferrer';
      repoLink.title = 'View Source';
      repoLink.setAttribute('aria-label', `View ${project.title} source on GitHub`);
      repoLink.appendChild(createSvgIcon('github', 18));
      linksBox.appendChild(repoLink);
    }

    header.appendChild(iconBox);
    header.appendChild(linksBox);
    card.appendChild(header);

    card.appendChild(el('h3', 'project-title', project.title));
    card.appendChild(el('p', 'project-description', project.shortDescription));

    const tagsWrap = el('div', 'project-tags');
    project.tags.forEach(tag => {
      tagsWrap.appendChild(el('span', 'project-tag', tag));
    });
    card.appendChild(tagsWrap);

    const simulator = el('div', 'project-simulator');
    simulator.id = `sim-${project.id}`;

    const simHeader = el('div', 'simulator-header');
    const dots = el('div', 'simulator-dots');
    dots.appendChild(el('div', 'simulator-dot red'));
    dots.appendChild(el('div', 'simulator-dot yellow'));
    dots.appendChild(el('div', 'simulator-dot green'));

    const runBtn = el('button', 'simulator-run-btn', project.simulatorBtnLabel || 'Explain System');
    runBtn.type = 'button';

    simHeader.appendChild(dots);
    simHeader.appendChild(el('span', 'simulator-title', project.simulatorTitle));
    simHeader.appendChild(runBtn);

    const logsBox = el('div', 'simulator-logs', project.simulatorPlaceholder);
    logsBox.id = `logs-${project.id}`;

    runBtn.addEventListener('click', () => runProjectSimulator(project, logsBox));

    simulator.appendChild(simHeader);
    simulator.appendChild(logsBox);
    card.appendChild(simulator);
    container.appendChild(card);
  });
}

function renderContactInfo(data) {
  const container = document.getElementById('contact-info-container');
  if (!container) return;
  container.textContent = '';

  const cards = [
    {
      icon: 'mail',
      label: 'Email',
      value: data.contact.email,
      href: `mailto:${data.contact.email}`
    },
    {
      icon: 'phone',
      label: 'Phone',
      value: data.contact.phoneDisplay || data.contact.phone,
      href: `tel:${data.contact.phone.replace(/[^+\d]/g, '')}`
    },
    {
      icon: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/yashjangid458',
      href: data.contact.linkedin,
      external: true
    },
    {
      icon: 'pin',
      label: 'Location',
      value: data.contact.location
    }
  ];

  cards.forEach(item => {
    const card = el('div', 'contact-card');
    const iconWrap = el('div', 'contact-card-icon');
    iconWrap.appendChild(createSvgIcon(item.icon));

    const details = el('div', 'contact-card-details');
    details.appendChild(el('span', 'contact-card-label', item.label));

    if (item.href) {
      const anchor = el('a', 'contact-card-value', item.value);
      anchor.href = item.href;
      if (item.external) {
        anchor.target = '_blank';
        anchor.rel = 'noopener noreferrer';
      }
      details.appendChild(anchor);
    } else {
      details.appendChild(el('span', 'contact-card-value', item.value));
    }

    card.appendChild(iconWrap);
    card.appendChild(details);
    container.appendChild(card);
  });
}

/* ==========================================
   1. NEURAL PARTICLE CANVAS BACKGROUND
   ========================================== */
function initParticleBackground() {
  const canvas = document.getElementById('particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  const particles = [];
  const particleCount = Math.min(60, Math.floor((width * height) / 25000));
  const connectionDistance = 120;

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.radius = Math.random() * 2 + 1;
      this.color = Math.random() > 0.5 ? '#8b5cf6' : '#06b6d4';
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;
      if (this.x < 0 || this.x > width) this.vx *= -1;
      if (this.y < 0 || this.y > height) this.vy *= -1;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.shadowBlur = 6;
      ctx.shadowColor = this.color;
      ctx.fill();
      ctx.shadowBlur = 0;
    }
  }

  for (let i = 0; i < particleCount; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dist = Math.hypot(particles[i].x - particles[j].x, particles[i].y - particles[j].y);
        if (dist < connectionDistance) {
          const alpha = (1 - dist / connectionDistance) * 0.12;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(139, 92, 246, ${alpha})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    requestAnimationFrame(animate);
  }

  animate();

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });
}

/* ==========================================
   2. 3D DECK ROUTER & HASH DEEP-LINKING
   ========================================== */
function init3DDeckRouter() {
  const navButtons = document.querySelectorAll('.nav-btn');
  const panels = document.querySelectorAll('.panel');
  const panelOrder = ['home', 'skills', 'experience', 'projects', 'contact'];

  const exploreProjectsBtn = document.getElementById('home-view-projects');
  if (exploreProjectsBtn) {
    exploreProjectsBtn.addEventListener('click', () => navigateToPanel('projects'));
  }

  const exploreExperienceBtn = document.getElementById('home-view-experience');
  if (exploreExperienceBtn) {
    exploreExperienceBtn.addEventListener('click', () => navigateToPanel('experience'));
  }

  navButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetPanel = btn.getAttribute('data-panel');
      if (targetPanel) navigateToPanel(targetPanel);
    });
  });

  function navigateToPanel(targetName, skipEffects) {
    if (!panelOrder.includes(targetName)) return;

    const currentActive = document.querySelector('.panel.active');
    const activeIndex = currentActive
      ? panelOrder.indexOf(currentActive.id.replace('panel-', ''))
      : 0;
    const targetIndex = panelOrder.indexOf(targetName);

    if (activeIndex === targetIndex && !skipEffects) return;

    if (!skipEffects) {
      playTransitionSFX();
      if (window.history && window.history.replaceState) {
        window.history.replaceState(null, '', `#${targetName}`);
      }
    }

    navButtons.forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-panel') === targetName);
    });

    panels.forEach(panel => {
      const panelName = panel.id.replace('panel-', '');
      const panelIndex = panelOrder.indexOf(panelName);
      panel.className = 'panel';

      if (panelIndex === targetIndex) {
        panel.classList.add('active');
      } else if (panelIndex < targetIndex) {
        panel.classList.add(panelIndex === targetIndex - 1 ? 'prev' : 'hidden-left');
      } else {
        panel.classList.add(panelIndex === targetIndex + 1 ? 'next' : 'hidden-right');
      }
    });
  }

  const initialHash = window.location.hash.replace('#', '').toLowerCase();
  if (panelOrder.includes(initialHash) && initialHash !== 'home') {
    navigateToPanel(initialHash, true);
  }

  window.addEventListener('hashchange', () => {
    const hashTarget = window.location.hash.replace('#', '').toLowerCase();
    if (panelOrder.includes(hashTarget)) {
      navigateToPanel(hashTarget);
    }
  });
}

/* ==========================================
   3. 3D MOUSE PARALLAX TILT EFFECT
   ========================================== */
function init3DTiltEffect() {
  const cards = document.querySelectorAll('.bento-card, .skills-card, .timeline-content, .project-card, .skills-ide-wrapper');
  const isMobile = window.innerWidth <= 768;
  if (isMobile) return;

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((centerY - y) / centerY) * 4;
      const rotateY = ((x - centerX) / centerX) * 4;

      card.style.setProperty('--card-tilt-x', `${rotateX}deg`);
      card.style.setProperty('--card-tilt-y', `${rotateY}deg`);
    });

    card.addEventListener('mouseleave', () => {
      card.style.setProperty('--card-tilt-x', '0deg');
      card.style.setProperty('--card-tilt-y', '0deg');
    });
  });
}

/* ==========================================
   4. INTERACTIVE PROJECT TERMINAL SIMULATORS & MODAL
   ========================================== */
function appendSimulatorLog(logsEl, step) {
  const p = document.createElement('div');
  if (step.className) p.className = step.className;
  const promptSpan = el('span', 'log-prompt', '>');
  p.appendChild(promptSpan);
  p.appendChild(document.createTextNode(` ${step.text}`));
  logsEl.appendChild(p);
  logsEl.scrollTop = logsEl.scrollHeight;
}

function runProjectSimulator(project, logsEl) {
  if (activeSimulators.has(project.id)) return;
  activeSimulators.add(project.id);

  playClickSFX();
  logsEl.textContent = '';

  const steps = project.simulatorSteps || [];
  let i = 0;

  function executeNext() {
    if (i < steps.length) {
      const step = steps[i];
      appendSimulatorLog(logsEl, step);
      playKeyboardSFX();
      i++;
      setTimeout(executeNext, step.delay);
    } else {
      activeSimulators.delete(project.id);
    }
  }
  executeNext();

  setTimeout(() => {
    openProjectModal(project);
  }, 180);
}

function initProjectModal() {
  const modal = document.getElementById('project-modal');
  const modalCard = document.getElementById('project-modal-card');
  const dotClose = document.getElementById('modal-dot-close');
  const closeBtn = document.getElementById('modal-close-btn');

  if (modal) modal.addEventListener('click', closeProjectModal);
  if (modalCard) modalCard.addEventListener('click', (event) => event.stopPropagation());
  if (dotClose) dotClose.addEventListener('click', closeProjectModal);
  if (closeBtn) closeBtn.addEventListener('click', closeProjectModal);

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeProjectModal(event);
    }
  });
}

function openProjectModal(project) {
  const modal = document.getElementById('project-modal');
  const titleEl = document.getElementById('modal-project-title');
  const bodyEl = document.getElementById('modal-project-body');
  if (!modal || !titleEl || !bodyEl) return;

  titleEl.textContent = project.modalTitle || `${project.title} // Specs`;
  bodyEl.textContent = '';

  bodyEl.appendChild(el('h3', null, project.title));
  bodyEl.appendChild(el('p', null, project.modalOverview || project.shortDescription));

  if (project.modalArchitecture && project.modalArchitecture.length > 0) {
    bodyEl.appendChild(el('h4', null, 'Core Architecture & Workflow'));
    const ul = el('ul');
    project.modalArchitecture.forEach(item => {
      const li = el('li');
      li.appendChild(el('strong', null, item.label));
      li.appendChild(document.createTextNode(`: ${item.text}`));
      ul.appendChild(li);
    });
    bodyEl.appendChild(ul);
  }

  bodyEl.appendChild(el('h4', null, 'Technology Stack'));
  const tags = el('div', 'modal-tech-tags');
  project.tags.forEach(tag => {
    tags.appendChild(el('span', 'modal-tech-tag', tag));
  });
  bodyEl.appendChild(tags);

  if (project.repoUrl) {
    const repoWrap = el('div');
    repoWrap.style.marginTop = '22px';
    const repoAnchor = el('a', 'btn-secondary', 'View Source on GitHub');
    repoAnchor.href = project.repoUrl;
    repoAnchor.target = '_blank';
    repoAnchor.rel = 'noopener noreferrer';
    repoAnchor.style.width = 'fit-content';
    repoWrap.appendChild(repoAnchor);
    bodyEl.appendChild(repoWrap);
  }

  modal.classList.add('active');
  playTransitionSFX();
}

function closeProjectModal(event) {
  if (event) event.preventDefault();
  const modal = document.getElementById('project-modal');
  if (!modal) return;
  modal.classList.remove('active');
  playClickSFX();
}

/* ==========================================
   5. BENTO EMBEDDED CHATBOT AGENT (DYNAMIC PORTFOLIO KNOWLEDGE)
   ========================================== */
let chatBotTyping = false;

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function buildDynamicKnowledge(query) {
  const data = window.PORTFOLIO_DATA;
  if (!data) return "Portfolio data is currently loading.";

  const q = query.toLowerCase().trim();
  const { profile, contact, experience, education, coursework, projects, skills } = data;

  if (
    q === 'hi' || q === 'hello' || q === 'hey' || q === 'yo' ||
    q.startsWith('hello') || q.startsWith('hi ') || q.startsWith('hey ') || q.startsWith('yo ')
  ) {
    return `Hi there! I am Yash AI, synced with ${profile.name}'s latest resume. Ask me about his **AI Engineering Internship at ${experience[0]?.company || 'Asvix Innovations LLP'}**, his hybrid RAG optimization, projects, skills, or contact details!`;
  }

  // Specific match against any project title/id dynamically
  const matchedProject = projects.find(p =>
    q.includes(p.title.toLowerCase()) ||
    q.includes(p.id.replace('-', ' ')) ||
    (p.id === 'agentic-pdf' && (q.includes('pdf') || q.includes('langgraph'))) ||
    (p.id === 'github-reviewer' && (q.includes('reviewer') || q.includes('github action') || q.includes('pr ')))
  );
  if (matchedProject) {
    return `**${matchedProject.title}**: ${matchedProject.shortDescription}\nStack: ${matchedProject.tags.join(', ')}.\nRepo: ${matchedProject.repoUrl}`;
  }

  // Experience / Asvix internship / RAG performance optimizations
  if (
    q.includes('asvix') || q.includes('intern') || q.includes('experience') ||
    q.includes('work') || q.includes('history') || q.includes('job') ||
    q.includes('redis') || q.includes('neo4j') || q.includes('bm25') ||
    q.includes('latency') || q.includes('cache') || q.includes('hallucination') || q.includes('rrf')
  ) {
    const expSummary = experience
      .map(exp =>
        `**${exp.role} at ${exp.company}** (${exp.duration}):\n` +
        exp.highlights.map(h => `- ${h}`).join('\n')
      )
      .join('\n\n');
    return expSummary;
  }

  if (q.includes('project') || q.includes('portfolio') || q.includes('build')) {
    const list = projects
      .map((p, idx) => `${idx + 1}. **${p.title}** (${p.tags.slice(0, 4).join(', ')}): ${p.repoUrl}`)
      .join('\n');
    return `${profile.name} has engineered the following flagship systems:\n${list}\nGitHub: ${contact.github}`;
  }

  if (q.includes('skill') || q.includes('stack') || q.includes('language') || q.includes('technolog') || q.includes('tool') || q.includes('database')) {
    return skills
      .map(cat => `**${cat.title}**: ${cat.items.map(i => i.name).join(', ')}`)
      .join('\n');
  }

  if (q.includes('edu') || q.includes('college') || q.includes('study') || q.includes('bit') || q.includes('mesra') || q.includes('degree') || q.includes('school') || q.includes('course')) {
    const eduText = education.map(ed => `**${ed.degree}** — ${ed.institution} (${ed.duration})`).join('\n');
    return `${eduText}\n**Relevant Coursework**: ${coursework.join(', ')}.`;
  }

  if (q.includes('open') || q.includes('hire') || q.includes('remote') || q.includes('contact') || q.includes('email') || q.includes('call') || q.includes('phone') || q.includes('linkedin')) {
    return `${profile.availability}\nEmail: ${contact.email}\nPhone: ${contact.phone}\nLinkedIn: ${contact.linkedin}\nGitHub: ${contact.github}`;
  }

  if (q.includes('who is') || q.includes('who are you') || q.includes('about') || q.includes('summary') || q.includes('yash')) {
    return `${profile.summary}\nLinkedIn: ${contact.linkedin} | GitHub: ${contact.github}`;
  }

  return `${profile.name} (${profile.role}) recently worked as an **${experience[0]?.role || 'AI Engineering Intern'}** at **${experience[0]?.company || 'Asvix Innovations LLP'}** building production LLM/RAG systems, semantic caching (Redis), and hybrid retrieval (Vector + BM25 + Neo4j). Ask about his **internship**, **projects**, **skills**, or **contact info**!`;
}

function initBentoChatAgent() {
  const data = window.PORTFOLIO_DATA;
  const welcomeEl = document.getElementById('bento-chat-welcome');
  const suggestionsContainer = document.getElementById('bento-chat-suggestions');
  const input = document.getElementById('bento-chat-input');
  const sendBtn = document.getElementById('bento-chat-send');

  if (welcomeEl && data?.chatbot?.welcomeMessage) {
    welcomeEl.textContent = data.chatbot.welcomeMessage;
  }

  if (suggestionsContainer && data?.chatbot?.suggestions) {
    suggestionsContainer.textContent = '';
    data.chatbot.suggestions.forEach(s => {
      const btn = el('button', 'chatbot-suggest-btn', s.label);
      btn.type = 'button';
      btn.addEventListener('click', () => {
        if (chatBotTyping || !input) return;
        input.value = s.prompt;
        sendBentoUserMsg();
      });
      suggestionsContainer.appendChild(btn);
    });
  }

  if (input) {
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault();
        sendBentoUserMsg();
      }
    });
  }

  if (sendBtn) {
    sendBtn.addEventListener('click', sendBentoUserMsg);
  }
}

function sendBentoUserMsg() {
  if (chatBotTyping) return;

  const input = document.getElementById('bento-chat-input');
  const logs = document.getElementById('bento-chat-logs');
  const sendBtn = document.getElementById('bento-chat-send');
  if (!input || !logs || !input.value.trim()) return;

  const text = input.value.trim();
  input.value = '';

  chatBotTyping = true;
  input.disabled = true;
  if (sendBtn) sendBtn.disabled = true;

  playClickSFX();

  const userMsg = el('div', 'bento-msg outgoing', text);
  logs.appendChild(userMsg);
  logs.scrollTop = logs.scrollHeight;

  const responseText = buildDynamicKnowledge(text);

  setTimeout(() => {
    const aiMsg = el('div', 'bento-msg incoming');
    logs.appendChild(aiMsg);

    let index = 0;
    function typeChar() {
      if (index < responseText.length) {
        const partialText = escapeHtml(responseText.substring(0, index + 1));
        aiMsg.innerHTML = partialText
          .replace(/\n/g, '<br>')
          .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
          .replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer" class="chat-link">$1</a>');
        logs.scrollTop = logs.scrollHeight;

        playKeyboardSFX();
        index++;
        setTimeout(typeChar, 10);
      } else {
        chatBotTyping = false;
        input.disabled = false;
        if (sendBtn) sendBtn.disabled = false;
        if (window.innerWidth > 768) {
          input.focus();
        }
      }
    }
    typeChar();
  }, 400);
}

/* ==========================================
   6. DYNAMIC SPOTLIGHT CURSOR FOLLOWER
   ========================================== */
function initCursorGlow() {
  const glow = document.getElementById('cursor-glow');
  const isMobile = window.innerWidth <= 768;
  if (!glow || isMobile) return;

  let mouseX = 0;
  let mouseY = 0;
  let glowX = 0;
  let glowY = 0;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function updatePosition() {
    const dx = mouseX - glowX;
    const dy = mouseY - glowY;

    glowX += dx * 0.08;
    glowY += dy * 0.08;

    glow.style.left = `${glowX}px`;
    glow.style.top = `${glowY}px`;

    requestAnimationFrame(updatePosition);
  }

  updatePosition();
}

/* ==========================================
   7. AUTOMATED TERMINAL BOOT LOADER SEQUENCE
   ========================================== */
function initBootLoader() {
  const bootLogs = document.getElementById('boot-logs');
  const bootLoader = document.getElementById('boot-loader');
  if (!bootLogs || !bootLoader) return;

  bootLogs.textContent = '';

  const diagnosticLogs = [
    { text: '>> Diagnostic sequence triggered // Yash AI core initialized', delay: 90 },
    { text: '>> INITIALIZING SECURE PERSPECTIVE BENTO GRIDS ENGINE...', delay: 140 },
    { text: '>> SYNCING SINGLE-SOURCE PORTFOLIO SCHEMA & EXPERIENCE TIMELINE...', delay: 160 },
    { text: '>> CORE STACK: [Python, LangGraph, Hybrid RAG, Redis, Neo4j, PostgreSQL]', delay: 160, class: 'blue' },
    { text: '>> EXPERIENCE LOADED: AI Engineering Intern @ Asvix Innovations LLP', delay: 150, class: 'purple' },
    { text: '>> VERIFYING AGENTIC PIPELINES & ZERO-LATENCY WEB AUDIO MATRIX...', delay: 140 },
    { text: '>> SUCCESS. WELCOME. YASH_AI PORTFOLIO DEPLOYED ONLINE.', delay: 180, class: 'blue' }
  ];

  let i = 0;
  function printNextLog() {
    if (i < diagnosticLogs.length) {
      const log = diagnosticLogs[i];
      const p = el('div', 'boot-log-row', log.text);
      if (log.class) p.classList.add(log.class);
      bootLogs.appendChild(p);
      bootLogs.scrollTop = bootLogs.scrollHeight;
      i++;
      setTimeout(printNextLog, log.delay);
    } else {
      setTimeout(() => {
        bootLoader.style.opacity = '0';
        bootLoader.style.visibility = 'hidden';
      }, 420);
    }
  }

  setTimeout(printNextLog, 220);
}

/* ==========================================
   8. CLIENT-SIDE WEB AUDIO SYNTHESIZER (ZERO-ASSETS)
   ========================================== */
let sfxEnabled = true;
let audioCtx = null;

function resumeAudioContext() {
  if (!sfxEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume();
    }
  } catch (e) {
    console.warn('[WARN] AudioContext failed to resume:', e);
  }
}

document.addEventListener('click', resumeAudioContext, { once: true });
document.addEventListener('mouseenter', resumeAudioContext, { once: true });

function initAudioSynthesizer() {
  const hoverElements = document.querySelectorAll(
    '.nav-btn, .btn-primary, .btn-secondary, .skills-toggle-btn, .ide-tab, .simulator-run-btn'
  );
  hoverElements.forEach(hoverEl => {
    hoverEl.addEventListener('mouseenter', () => {
      playHoverSFX();
    });
  });
}

function playHoverSFX() {
  if (!sfxEnabled) return;
  resumeAudioContext();
  if (!audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1400, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(2000, audioCtx.currentTime + 0.04);
    gain.gain.setValueAtTime(0.015, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + 0.04);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.04);
  } catch (e) {}
}

function playClickSFX() {
  if (!sfxEnabled) return;
  resumeAudioContext();
  if (!audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(800, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(200, audioCtx.currentTime + 0.1);
    gain.gain.setValueAtTime(0.03, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + 0.1);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.1);
  } catch (e) {}
}

function playTransitionSFX() {
  if (!sfxEnabled) return;
  resumeAudioContext();
  if (!audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(250, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(750, audioCtx.currentTime + 0.4);
    gain.gain.setValueAtTime(0.03, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.4);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.4);
  } catch (e) {}
}

function playKeyboardSFX() {
  if (!sfxEnabled) return;
  resumeAudioContext();
  if (!audioCtx) return;
  try {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.type = 'sine';
    osc.frequency.setValueAtTime(800 + Math.random() * 400, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.008, audioCtx.currentTime);
    gain.gain.linearRampToValueAtTime(0.0001, audioCtx.currentTime + 0.02);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.02);
  } catch (e) {}
}

/* ==========================================
   9. SKILLS DISPLAY TOGGLE & RESUME IDE TABS
   ========================================== */
function initSkillsControls() {
  const toggleButtons = document.querySelectorAll('.skills-toggle-btn');
  const ideTabs = document.querySelectorAll('.ide-tab');

  toggleButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const view = btn.getAttribute('data-view');
      if (view) toggleSkillsView(view);
    });
  });

  ideTabs.forEach(tabBtn => {
    tabBtn.addEventListener('click', () => {
      const tab = tabBtn.getAttribute('data-tab');
      if (tab) switchIdeTab(tab);
    });
  });
}

function toggleSkillsView(view) {
  const visualBtn = document.getElementById('btn-skills-visual');
  const ideBtn = document.getElementById('btn-skills-ide');
  const visualContainer = document.getElementById('skills-visual-container');
  const ideContainer = document.getElementById('skills-ide-container');

  if (!visualBtn || !ideBtn || !visualContainer || !ideContainer) return;

  playClickSFX();

  if (view === 'visual') {
    visualBtn.classList.add('active');
    ideBtn.classList.remove('active');
    visualContainer.style.display = 'grid';
    ideContainer.style.display = 'none';
  } else {
    visualBtn.classList.remove('active');
    ideBtn.classList.add('active');
    visualContainer.style.display = 'none';
    ideContainer.style.display = 'flex';
  }
}

function switchIdeTab(tab) {
  const tabs = document.querySelectorAll('.ide-tab');
  const codeBlocks = document.querySelectorAll('.ide-code');

  playClickSFX();

  tabs.forEach(t => {
    t.classList.toggle('active', t.id === `tab-${tab}`);
  });

  codeBlocks.forEach(block => {
    const isTarget = block.id === `code-${tab}`;
    block.classList.toggle('active', isTarget);
    block.style.display = isTarget ? 'block' : 'none';
    if (isTarget && block.dataset.lines) {
      updateIdeLineNumbers(Number(block.dataset.lines));
    }
  });
}

function initDynamicFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  const btn = document.getElementById('contact-submit-btn');
  const btnText = document.getElementById('contact-btn-text');
  const statusEl = document.getElementById('contact-form-status');

  if (!form || !btn || !btnText || !statusEl) return;

  const endpoint =
    window.PORTFOLIO_DATA?.contact?.formEndpoint ||
    'https://formsubmit.co/ajax/8f77df90ad51ac34f65186ec26b8142b';
  const fallbackEmail = window.PORTFOLIO_DATA?.contact?.email || 'yashjangid458@gmail.com';

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    btn.disabled = true;
    btnText.textContent = 'Transmitting...';
    statusEl.style.display = 'none';

    playClickSFX();

    const formData = new FormData(form);
    const honeyValue = formData.get('_honey');
    if (honeyValue && String(honeyValue).trim() !== '') {
      btn.disabled = false;
      btnText.textContent = 'Transmit Message';
      return;
    }

    fetch(endpoint, {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    })
      .then(response => {
        if (response.ok) {
          return response.json();
        }
        throw new Error('Server responded with an error status');
      })
      .then(data => {
        if (!data || (data.success !== true && data.success !== 'true')) {
          throw new Error((data && data.message) || 'Form submission rejected by endpoint');
        }
        statusEl.style.display = 'block';
        statusEl.style.color = '#34d399';
        statusEl.textContent = 'Protocol synchronized. Message transmitted successfully!';
        form.reset();
        playTransitionSFX();
      })
      .catch(error => {
        console.error('[ERROR] FormSubmit failed:', error);
        statusEl.style.display = 'block';
        statusEl.style.color = '#f43f5e';
        statusEl.textContent = `Transmission failed. Direct link: ${fallbackEmail}`;
      })
      .finally(() => {
        btn.disabled = false;
        btnText.textContent = 'Transmit Message';
      });
  });
}
