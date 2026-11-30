const $ = (id) => document.getElementById(id);
const loader = $('swarm-loader');
const portfolio = $('portfolio');
const cursors = Array.from(document.querySelectorAll('.cursor'));
const statusRows = Array.from(document.querySelectorAll('#agent-status-list span'));
const agents = [
  { name: 'Architect', color: '#70b4ff' },
  { name: 'UI Designer', color: '#c0a0ff' },
  { name: 'Content', color: '#5de0b0' },
  { name: 'Design', color: '#f4cc77' },
  { name: 'QA Tester', color: '#ff9fbe' }
];
const buildSteps = [
  { agent: 0, task: 'Mapping the portfolio structure', log: 'ARCHITECT mapped the page hierarchy.', x: 20, y: 22, block: 'nav' },
  { agent: 1, task: 'Dragging navigation into the canvas', log: 'UI DESIGNER placed the navigation component.', x: 70, y: 18, block: 'hero' },
  { agent: 2, task: 'Composing the professional introduction', log: 'CONTENT generated the profile introduction.', x: 48, y: 38, block: 'intro' },
  { agent: 3, task: 'Applying the visual system', log: 'DESIGN tuned color, typography and spacing.', x: 78, y: 65, block: 'projects' },
  { agent: 1, task: 'Dragging project cards into position', log: 'UI DESIGNER arranged the project grid.', x: 28, y: 72, block: 'skills' },
  { agent: 2, task: 'Populating skills and experience', log: 'CONTENT populated skills and experience.', x: 61, y: 48, block: 'experience' },
  { agent: 4, task: 'Checking responsive composition', log: 'QA TESTER checked layout and component order.', x: 83, y: 80, block: 'contact' },
  { agent: 0, task: 'Finalizing the portfolio build', log: 'SWARM build complete. Portfolio is ready.', x: 48, y: 28, block: 'finish' }
];
let buildTimer = null;
let stepIndex = 0;
let isBuilding = false;
let profileMode = 'software';
function addLog(message) {
  const log = $('loader-log');
  log.textContent = 'SYS  ' + message;
}
function setAgentStatus(active, task) {
  statusRows.forEach((row, index) => {
    const label = row.querySelector('b');
    label.textContent = index === active ? 'Working' : 'Synced';
    label.style.color = index === active ? '#d9eaff' : '#6f89a8';
  });
  $('activity-text').textContent = task;
}
function placeCursors(active, step) {
  cursors.forEach((cursor, index) => {
    const offset = index * 13;
    const x = (step.x + offset) % 88;
    const y = (step.y + index * 11) % 82;
    cursor.style.left = x + '%';
    cursor.style.top = y + '%';
    cursor.classList.toggle('dragging', index === active);
    cursor.style.zIndex = index === active ? '12' : '8';
  });
}
function addCanvasBlock(kind) {
  const canvas = $('builder-canvas');
  if (kind === 'finish') {
    $('canvas-placeholder').style.opacity = '0';
    return;
  }
  $('canvas-placeholder').style.opacity = '0';
  const positions = {
    nav: ['10%', '12%', '78%', '18px'],
    hero: ['10%', '34%', '78%', '32px'],
    intro: ['10%', '53%', '36%', '46px'],
    projects: ['51%', '53%', '37%', '46px'],
    skills: ['10%', '76%', '78%', '24px'],
    experience: ['10%', '86%', '48%', '18px'],
    contact: ['62%', '86%', '26%', '18px']
  };
  const p = positions[kind];
  if (!p || canvas.querySelector('[data-block="' + kind + '"]')) return;
  const block = document.createElement('div');
  block.className = 'agent-block';
  if (kind === 'projects') block.classList.add('block-two');
  if (kind === 'skills') block.classList.add('block-three');
  if (kind === 'experience' || kind === 'contact') block.classList.add('block-four');
  block.dataset.block = kind;
  block.style.left = p[0];
  block.style.top = p[1];
  block.style.width = p[2];
  block.style.height = p[3];
  canvas.appendChild(block);
  requestAnimationFrame(() => block.classList.add('visible'));
}
function finishBuild() {
  isBuilding = false;
  clearTimeout(buildTimer);
  $('build-percent').textContent = '100%';
  $('build-progress').style.width = '100%';
  $('loader-state').textContent = 'BUILD COMPLETE';
  $('build-task').textContent = 'All agents completed their tasks';
  $('activity-text').textContent = 'The portfolio is assembled. Welcome.';
  addLog('All agents synchronized. Portfolio rendered successfully.');
  statusRows.forEach((row) => {
    row.querySelector('b').textContent = 'Complete';
    row.querySelector('b').style.color = '#69d9a8';
  });
  setTimeout(() => {
    loader.classList.add('done');
    portfolio.classList.remove('hidden');
  }, 750);
}
function runStep() {
  if (!isBuilding) return;
  if (stepIndex >= buildSteps.length) {
    finishBuild();
    return;
  }
  const step = buildSteps[stepIndex];
  const progress = Math.round(((stepIndex + 1) / buildSteps.length) * 100);
  setAgentStatus(step.agent, step.task);
  placeCursors(step.agent, step);
  addLog(agents[step.agent].name.toUpperCase() + '  /  ' + step.log);
  $('build-task').textContent = step.task;
  $('build-percent').textContent = progress + '%';
  $('build-progress').style.width = progress + '%';
  addCanvasBlock(step.block);
  stepIndex += 1;
  buildTimer = setTimeout(runStep, 1050);
}
function startBuild() {
  clearTimeout(buildTimer);
  stepIndex = 0;
  isBuilding = true;
  loader.classList.remove('done');
  portfolio.classList.add('hidden');
  $('loader-state').textContent = 'AGENTS BUILDING';
  $('build-percent').textContent = '0%';
  $('build-progress').style.width = '0%';
  $('build-task').textContent = 'Preparing shared canvas';
  $('activity-text').textContent = 'Five agents are joining the workspace...';
  $('canvas-placeholder').style.opacity = '1';
  document.querySelectorAll('.agent-block').forEach((block) => block.remove());
  cursors.forEach((cursor, index) => {
    cursor.style.left = (8 + index * 17) + '%';
    cursor.style.top = (12 + index * 13) + '%';
    cursor.classList.remove('dragging');
  });
  statusRows.forEach((row) => {
    row.querySelector('b').textContent = 'Standby';
    row.querySelector('b').style.color = '';
  });
  addLog('Swarm orchestration started. Five agents connected.');
  runStep();
}
$('skip-build').addEventListener('click', () => {
  if (isBuilding) finishBuild();
});
$('replay-build').addEventListener('click', startBuild);
$('print-cv').addEventListener('click', () => window.print());
$('year').textContent = new Date().getFullYear();
const profiles = {
  software: {
    title: 'Building ideas<br>into <span>technology.</span>',
    lead: 'I explore practical technology solutions through systems thinking, hands-on troubleshooting and AI-assisted development.',
    about: 'An enthusiastic and adaptable technology learner with a passion for problem-solving. I enjoy exploring new systems, designing practical workflows and learning tools that help turn ideas into useful software.',
    focus: 'Software & technical workflows',
    objective: 'To grow in software and IT by applying practical problem-solving, learning new technologies and contributing to meaningful projects.'
  },
  general: {
    title: 'Curious mind.<br>Practical <span>problem solver.</span>',
    lead: 'A motivated, detail-oriented professional with an interest in technology, communication and the telecommunications sector.',
    about: 'Motivated and detail-oriented, with a strong interest in technology, communication and problem-solving. Eager to contribute to a professional team, learn new systems and grow through practical experience.',
    focus: 'Technology & communication',
    objective: 'To build a successful career in the telecommunications sector by contributing reliability, digital skills, willingness to learn and a positive team-oriented approach.'
  }
};
function setProfile(mode) {
  profileMode = mode;
  const profile = profiles[mode];
  $('hero-title').innerHTML = profile.title;
  $('hero-lead').textContent = profile.lead;
  $('about-copy').textContent = profile.about;
  $('focus-fact').textContent = profile.focus;
  $('objective-copy').textContent = profile.objective;
  document.querySelectorAll('.mode-button').forEach((button) => {
    button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
  });
}
document.querySelectorAll('.mode-button').forEach((button) => {
  button.addEventListener('click', () => setProfile(button.dataset.mode));
});
setProfile(profileMode);
window.addEventListener('load', () => setTimeout(startBuild, 450));

fetch('/assets/portrait.webp.b64').then((response) => response.text()).then((encoded) => { const image = document.querySelector('.profile-image-wrap img'); if (image) image.src = 'data:image/webp;base64,' + encoded.trim(); }).catch(() => {});
