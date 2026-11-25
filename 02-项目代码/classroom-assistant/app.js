const iconPaths = {
  sparkles: '<path d="m12 3-1.2 3.2L8 7.5l2.8 1.2L12 12l1.2-3.3L16 7.5l-2.8-1.3L12 3Z"/><path d="m5 13-.8 2.2L2 16l2.2.8L5 19l.8-2.2L8 16l-2.2-.8L5 13Z"/><path d="m18 13-.7 1.8-1.8.7 1.8.7L18 18l.7-1.8 1.8-.7-1.8-.7L18 13Z"/>',
  layout: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  'user-x': '<path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="m18 8 5 5m0-5-5 5"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4"/>',
  message: '<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v8Z"/><path d="M8 9h8M8 13h5"/>',
  workflow: '<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/><path d="M9 6h4a2 2 0 0 1 2 2v7M15 18h-4a2 2 0 0 1-2-2V9"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3 7 7 0 0 0 21 12.8Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
  mic: '<path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2m7 9v3m-4 0h8"/>',
  scan: '<path d="M3 7V5a2 2 0 0 1 2-2h2m10 0h2a2 2 0 0 1 2 2v2M3 17v2a2 2 0 0 0 2 2h2m10 0h2a2 2 0 0 0 2-2v-2"/><path d="M7 12h10"/>',
  'arrow-right': '<path d="M5 12h14m-6-6 6 6-6 6"/>',
  camera: '<path d="M14.5 4 16 7h3a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h3l1.5-3h5Z"/><circle cx="12" cy="13" r="3"/>',
  volume: '<path d="M11 5 6 9H2v6h4l5 4V5Z"/><path d="M15.5 8.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13"/>',
  activity: '<path d="M3 12h4l2-7 4 14 2-7h6"/>',
  rotate: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
  check: '<path d="m4 12 5 5L20 6"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  power: '<path d="M12 2v10"/><path d="M18.4 6.6a9 9 0 1 1-12.8 0"/>',
  'chevron-left': '<path d="m15 18-6-6 6-6"/>',
  'chevron-right': '<path d="m9 18 6-6-6-6"/>',
  history: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5m9 4h-5V7"/>',
  'eye-off': '<path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 4.2A10.5 10.5 0 0 1 12 4c7 0 10 8 10 8a18 18 0 0 1-2.1 3.1M6.6 6.6C3.8 8.5 2 12 2 12s3 8 10 8a10.7 10.7 0 0 0 4.1-.8"/>',
  maximize: '<path d="M8 3H3v5m13-5h5v5M8 21H3v-5m13 5h5v-5"/>',
  pause: '<path d="M8 5v14m8-14v14"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  brain: '<path d="M9.5 4A3.5 3.5 0 0 0 6 7.5v.3A3.5 3.5 0 0 0 4 14a3.5 3.5 0 0 0 5.5 2.9V4Zm5 0A3.5 3.5 0 0 1 18 7.5v.3A3.5 3.5 0 0 1 20 14a3.5 3.5 0 0 1-5.5 2.9V4Z"/><path d="M9.5 9H7m7.5 3H17m-7.5 3H7m7.5-6H17"/>',
  bot: '<rect x="4" y="7" width="16" height="12" rx="3"/><path d="M12 3v4M8 12h.01M16 12h.01M8 16h8"/>',
  send: '<path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/>',
  radio: '<circle cx="12" cy="12" r="2"/><path d="M5.6 5.6a9 9 0 0 0 0 12.8m12.8 0a9 9 0 0 0 0-12.8M8.5 8.5a5 5 0 0 0 0 7m7 0a5 5 0 0 0 0-7"/>',
  route: '<circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/><path d="M6 16V9a4 4 0 0 1 4-4h5m3 3v7a4 4 0 0 1-4 4H9"/>',
  play: '<path d="m8 5 11 7-11 7V5Z"/>',
  alert: '<path d="M10.3 2.9 1.8 17a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 2.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4m0 4h.01"/>',
  hand: '<path d="M18 11V6a2 2 0 0 0-4 0v4-6a2 2 0 0 0-4 0v6-4a2 2 0 0 0-4 0v7l-1.2-1.2a2 2 0 0 0-2.8 2.8l4.6 5A5 5 0 0 0 10.3 21H16a5 5 0 0 0 5-5v-5a2 2 0 0 0-3-1.7"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M5 21h14"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>'
};

function renderIcons(root = document) {
  root.querySelectorAll('.icon[data-icon]').forEach((node) => {
    const path = iconPaths[node.dataset.icon] || iconPaths.sparkles;
    node.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${path}</svg>`;
  });
}

const STORAGE_KEY = 'classpilot-demo-v2';

const defaultState = {
  activeView: 'dashboard',
  projectorOn: false,
  page: 18,
  source: 'HDMI 1',
  brightness: 60,
  attendanceCommitted: false,
  filter: 'all',
  appealPending: true,
  projectorConnected: true,
  feedbackChoice: null
};

const state = { ...defaultState };

const defaultStudents = [
  ['陈思远','20240101','人脸 + 座位','99.2','present'], ['黄雨桐','20240102','人脸 + 座位','98.8','present'],
  ['周子航','20240103','人脸 + 座位','98.1','present'], ['梁可欣','20240104','人脸 + 座位','97.9','present'],
  ['蒋文博','20240105','人脸 + 座位','97.3','present'], ['陈嘉怡','20240106','人脸 + 座位','96.8','present'],
  ['林浩然','20240107','人脸 + 座位','96.2','present'], ['罗心怡','20240108','人脸 + 座位','95.7','present'],
  ['张伟','20240112','未识别','—','pending'], ['李娜','20240127','未识别','—','pending'], ['王强','20240135','未识别','—','pending']
];

const students = defaultStudents.map((student) => [...student]);

function persistState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ state, students }));
}

function restoreState() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (!saved || !saved.state || !Array.isArray(saved.students)) return;
    Object.assign(state, defaultState, saved.state);
    students.splice(0, students.length, ...saved.students.map((student) => [...student]));
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
}

function clock() {
  document.querySelector('#clock').textContent = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
}

function showView(view) {
  state.activeView = view;
  document.querySelectorAll('.view').forEach((el) => el.classList.toggle('active', el.id === `view-${view}`));
  document.querySelectorAll('[data-view]').forEach((el) => el.classList.toggle('active', el.dataset.view === view));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  persistState();
}

function toast(message, type = 'success') {
  const node = document.createElement('div');
  node.className = `toast ${type}`;
  node.innerHTML = `<span class="icon" data-icon="${type === 'error' ? 'alert' : 'check'}"></span><span>${message}</span>`;
  document.querySelector('#toastRegion').append(node);
  renderIcons(node);
  setTimeout(() => node.remove(), 3200);
}

function addLog(title, detail, kind = 'success') {
  const list = document.querySelector('#activityLog');
  const li = document.createElement('li');
  const time = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  li.innerHTML = `<span class="log-dot ${kind}"></span><div><strong>${escapeHtml(title)}</strong><small>${escapeHtml(detail)} · ${time}</small></div>`;
  list.prepend(li);
  while (list.children.length > 5) list.lastElementChild.remove();
  const audit = document.querySelector('#auditTrail');
  if (audit) {
    const row = document.createElement('div');
    row.innerHTML = `<time>${time}</time><span><strong>${escapeHtml(title)}</strong><small>${escapeHtml(detail)}</small></span><em>已记录</em>`;
    audit.prepend(row);
    while (audit.children.length > 6) audit.lastElementChild.remove();
  }
}

function updateProjector() {
  document.querySelector('#screenOff').hidden = state.projectorOn;
  document.querySelector('#quickPower').classList.toggle('on', state.projectorOn);
  document.querySelector('#mainPower').classList.toggle('on', state.projectorOn);
  document.querySelector('#mainPower span:last-child').textContent = state.projectorOn ? '关闭投影' : '打开投影';
  document.querySelector('#projectorMetric').textContent = state.projectorOn ? '已开启' : '待机';
  document.querySelector('#projectorSub').textContent = `${state.source} · 第 ${state.page} 页`;
  document.querySelector('#deviceProjectorText').textContent = `${state.projectorOn ? '已开启' : '待机'} · ${state.source}`;
  document.querySelector('#pageNumber').textContent = state.page;
  document.querySelector('#brightnessValue').textContent = `${state.brightness}%`;
  document.querySelector('#screenSlide').style.filter = `brightness(${0.68 + state.brightness / 200})`;
  document.querySelector('#projectorFeedback').textContent = state.projectorConnected ? `最近回读：${state.projectorOn ? '已开启' : '待机'} · 186 ms` : '设备离线 · 已切换为手动教学模式';
  document.querySelector('#brightness').value = state.brightness;
  document.querySelectorAll('[data-source]').forEach((button) => button.classList.toggle('active', button.dataset.source === state.source));
  persistState();
}

function setPower(value, announce = true) {
  if (!state.projectorConnected) {
    toast('投影控制链路离线，请使用讲台物理按键或先重新连接', 'error');
    return;
  }
  state.projectorOn = value;
  updateProjector();
  if (announce) {
    toast(`投影仪已${value ? '打开' : '关闭'}，设备状态回读正常`);
    addLog(`投影仪已${value ? '打开' : '关闭'}`, `${state.source} · 状态回读正常`);
  }
}

function renderStudents() {
  const query = document.querySelector('#studentSearch').value.trim().toLowerCase();
  const rows = students.filter(([name, id,,, status]) => (state.filter === 'all' || state.filter === status) && (!query || name.toLowerCase().includes(query) || id.includes(query)));
  document.querySelector('#studentRows').innerHTML = rows.map(([name, id, method, confidence, status]) => {
    const number = confidence === '—' ? 0 : parseFloat(confidence);
    const labels = { present: '已到', pending: '待核验', late: '迟到', leave: '请假', absent: '缺勤' };
    const options = [['present','已到'], ['pending','待核验'], ['late','迟到'], ['leave','请假'], ['absent','缺勤']].map(([value, text]) => `<option value="${value}" ${value === status ? 'selected' : ''}>${text}</option>`).join('');
    return `<tr data-status="${status}"><td><div class="student-cell"><span class="student-avatar">${name.slice(-1)}</span><strong>${name}</strong></div></td><td>${id}</td><td>${method}</td><td>${confidence === '—' ? '—' : `<div class="confidence"><i style="--confidence:${number}%"></i><span>${confidence}%</span></div>`}</td><td><span class="student-status ${status}">${labels[status]}</span></td><td><div class="row-actions"><select class="status-select" data-status-id="${id}" aria-label="修改 ${name} 的考勤状态">${options}</select>${status === 'pending' ? `<button class="row-action" data-call="${name}">呼叫</button>` : ''}</div></td></tr>`;
  }).join('') || `<tr><td colspan="6" style="text-align:center;color:var(--muted)">没有符合条件的学生</td></tr>`;
  updateAttendanceStats();
}

function updateAttendanceStats() {
  const counts = students.reduce((result, student) => { result[student[4]] = (result[student[4]] || 0) + 1; return result; }, {});
  const totalPresent = 31 + (counts.present || 0) + (counts.late || 0);
  document.querySelector('#presentCount').textContent = totalPresent;
  document.querySelector('#presentMetric').textContent = totalPresent;
  document.querySelector('#exceptionCount').textContent = (counts.late || 0) + (counts.leave || 0);
  document.querySelector('#pendingCount').textContent = counts.pending || 0;
  document.querySelector('#absentMetric').textContent = state.attendanceCommitted ? `${counts.absent || 0} 人` : `${counts.pending || 0} 人`;
  document.querySelector('#appealCount').textContent = state.appealPending ? '1' : '0';
  document.querySelector('#absenceBadge').textContent = counts.pending || (counts.absent ? counts.absent : '✓');
  persistState();
}

function executeCommand(raw) {
  const command = raw.trim();
  if (!command) return;
  if (/点名|签到/.test(command)) {
    showView('attendance');
    toast('已进入智能点名，扫描结果为实到 39 人、待确认 3 人');
    addLog('收到点名指令', '意图识别：课堂点名');
  } else if (/打开.*投影|投影.*打开|昨天那一页|暗一点|亮一点/.test(command)) {
    showView('projector');
    if (/打开|昨天那一页/.test(command)) {
      state.page = 18;
      setPower(true, false);
      toast('已补全“打开”为投影仪，并定位到昨天的第 18 页');
      addLog('已执行复合投影指令', '开机 → HDMI 1 → 第 18 页');
    }
    if (/暗一点/.test(command)) state.brightness = Math.max(20, state.brightness - 20);
    if (/亮一点/.test(command)) state.brightness = Math.min(100, state.brightness + 20);
    updateProjector();
  } else if (/叫.*他们|他们/.test(command)) {
    showView('attendance');
    toast('“他们”已解析为张伟、李娜、王强，正在逐个呼叫');
    addLog('再次呼叫待确认学生', '指代消解：他们 = 3 人未到名单', 'info');
  } else if (/回答|什么是|为什么|水杯|闭环/.test(command)) {
    showView('qa');
    sendQuestion(command.replace(/^回答[：:]?/, ''));
  } else {
    toast('这条指令存在歧义，请说明要点名、控制投影还是提问', 'error');
  }
}

const answers = [
  { test: /系统集成/, answer: '系统集成是把硬件、软件、通信、算法和接口组织成一个稳定、可靠、可用的整体。重点不只是每个模块能工作，而是它们能按正确时序协同工作。' },
  { test: /反馈|闭环/, answer: '反馈闭环会比较“实际发生”与“期望状态”。例如投影开机指令发出后，系统还要读取设备状态；如果没有亮，就重试或报告失败，而不是提前说已经完成。' },
  { test: /组成|哪些部分/, answer: '机器人通常由机械本体、驱动、传感器、算法和系统集成组成。智能机器人还会围绕感知、决策、规划、控制形成闭环。' },
  { test: /水杯|滑了/, answer: '“水杯那个”指机械臂抓取水杯的案例。杯子滑动属于反馈：力觉发现实际状态与“稳定抓住”的期望不一致，于是重新规划抓取点并再次控制。', note: '指代消解：水杯那个 → 机械臂抓杯案例' },
  { test: /我们这个|这个也一样/, answer: '一样。对智能教室助手而言，话筒和摄像头负责感知，意图理解负责决策，点名、翻页和回答属于执行，设备回读和结果核对构成反馈。', note: '省略补全：我们这个 → 智能教室助手' }
];

function sendQuestion(question) {
  const q = question.trim();
  if (!q) return;
  const messages = document.querySelector('#messages');
  const now = new Date().toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' });
  messages.insertAdjacentHTML('beforeend', `<div class="message user"><div><p>${escapeHtml(q)}</p><small>${now}</small></div></div>`);
  messages.scrollTop = messages.scrollHeight;
  const match = answers.find((item) => item.test.test(q));
  const response = match || { answer: '我还不能从当前课件和课程知识库中可靠确认这个问题。你可以补充具体章节，或请老师进一步说明。' };
  setTimeout(() => {
    messages.insertAdjacentHTML('beforeend', `<div class="message assistant"><span class="assistant-avatar"><span class="icon" data-icon="bot"></span></span><div>${response.note ? `<span class="resolve-note">${response.note}</span>` : ''}<p>${response.answer}</p><small>${now}</small></div></div>`);
    renderIcons(messages.lastElementChild);
    messages.scrollTop = messages.scrollHeight;
    addLog('完成课堂答疑', q.length > 18 ? `${q.slice(0,18)}…` : q, 'info');
  }, 420);
}

function escapeHtml(value) {
  return value.replace(/[&<>'"]/g, (char) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', "'":'&#39;', '"':'&quot;' }[char]));
}

function bindEvents() {
  document.querySelectorAll('[data-view]').forEach((button) => button.addEventListener('click', () => showView(button.dataset.view)));
  document.querySelectorAll('[data-view-target]').forEach((button) => button.addEventListener('click', () => showView(button.dataset.viewTarget)));
  document.querySelector('[data-action="attendance"]').addEventListener('click', () => showView('attendance'));
  document.querySelector('#commandForm').addEventListener('submit', (event) => { event.preventDefault(); executeCommand(document.querySelector('#commandInput').value); });
  document.querySelectorAll('[data-command]').forEach((button) => button.addEventListener('click', () => { document.querySelector('#commandInput').value = button.dataset.command; executeCommand(button.dataset.command); }));
  document.querySelector('#clearLogs').addEventListener('click', () => { document.querySelector('#activityLog').innerHTML = ''; toast('课堂动作日志已清空'); });
  document.querySelector('#quickPower').addEventListener('click', () => setPower(!state.projectorOn));
  document.querySelector('#mainPower').addEventListener('click', () => setPower(!state.projectorOn));
  document.querySelector('#prevPage').addEventListener('click', () => { state.page = Math.max(1, state.page - 1); updateProjector(); addLog('投影翻页', `已定位到第 ${state.page} 页`, 'info'); });
  document.querySelector('#nextPage').addEventListener('click', () => { state.page = Math.min(32, state.page + 1); updateProjector(); addLog('投影翻页', `已定位到第 ${state.page} 页`, 'info'); });
  document.querySelector('#brightness').addEventListener('input', (event) => { state.brightness = Number(event.target.value); updateProjector(); });
  document.querySelectorAll('[data-source]').forEach((button) => button.addEventListener('click', () => { document.querySelectorAll('[data-source]').forEach((b) => b.classList.remove('active')); button.classList.add('active'); state.source = button.dataset.source; updateProjector(); toast(`信号源已切换为 ${state.source}`); }));
  document.querySelectorAll('[data-projector-action]').forEach((button) => button.addEventListener('click', () => projectorAction(button.dataset.projectorAction, button)));
  document.querySelector('#attendanceFilter').addEventListener('click', (event) => { const button = event.target.closest('button'); if (!button) return; document.querySelectorAll('#attendanceFilter button').forEach((b) => b.classList.remove('active')); button.classList.add('active'); state.filter = button.dataset.filter; renderStudents(); });
  document.querySelector('#studentSearch').addEventListener('input', renderStudents);
  document.querySelectorAll('[data-evidence]').forEach((button) => button.addEventListener('click', () => {
    const name = button.dataset.evidence;
    toast(`已打开${name}的授权时间片段，供教师人工核验`);
    addLog('查看考勤识别依据', `${name} · 教师核验时间片段`, 'info');
  }));
  document.querySelector('#studentRows').addEventListener('click', (event) => { const button = event.target.closest('[data-call]'); if (button) { toast(`正在呼叫 ${button.dataset.call}，等待 8 秒应答`); addLog(`呼叫 ${button.dataset.call}`, '暂无应答', 'info'); } });
  document.querySelector('#studentRows').addEventListener('change', (event) => { const select = event.target.closest('[data-status-id]'); if (select) updateStudentStatus(select.dataset.statusId, select.value); });
  document.querySelector('#rescanButton').addEventListener('click', rescan);
  document.querySelector('#exportAttendance').addEventListener('click', exportAttendance);
  document.querySelector('#confirmAttendance').addEventListener('click', openAttendanceConfirmation);
  document.querySelectorAll('[data-modal-close]').forEach((button) => button.addEventListener('click', () => { document.querySelector('#confirmModal').hidden = true; }));
  document.querySelector('#commitAttendance').addEventListener('click', commitAttendance);
  document.querySelector('#confirmModal').addEventListener('click', (event) => { if (event.target.id === 'confirmModal') event.currentTarget.hidden = true; });
  document.querySelector('#chatForm').addEventListener('submit', (event) => { event.preventDefault(); const input = document.querySelector('#chatText'); sendQuestion(input.value); input.value = ''; });
  document.querySelectorAll('[data-question]').forEach((button) => button.addEventListener('click', () => sendQuestion(button.dataset.question)));
  document.querySelector('#newChat').addEventListener('click', () => { document.querySelector('#messages').innerHTML = ''; toast('已开始新对话，上下文已清空'); });
  document.querySelector('#approveAppeal').addEventListener('click', approveAppeal);
  document.querySelector('#rejectAppeal').addEventListener('click', rejectAppeal);
  document.querySelector('#understandingActions').addEventListener('click', submitUnderstanding);
  document.querySelector('#anonymousForm').addEventListener('submit', submitAnonymousQuestion);
  document.querySelector('#appealForm').addEventListener('submit', submitAppeal);
  document.querySelector('#markQuestionsDone').addEventListener('click', markQuestionsDone);
  document.querySelectorAll('[data-privacy]').forEach((button) => button.addEventListener('click', togglePrivacy));
  document.querySelector('#simulateFailure').addEventListener('click', simulateFailure);
  document.querySelector('#retryDevice').addEventListener('click', retryDevice);
  document.querySelector('#themeButton').addEventListener('click', toggleTheme);
  document.querySelector('#resetDemo').addEventListener('click', resetDemo);
  document.querySelector('#micButton').addEventListener('click', () => toast('语音监听已开启，请说出课堂指令'));
}

function projectorAction(action, button) {
  if (!state.projectorConnected) { toast('设备离线，快捷动作不可用', 'error'); return; }
  if (action === 'restore') { state.page = 18; setPower(true, false); toast('已恢复昨天的第 18 页'); }
  if (action === 'blank') { button.classList.toggle('active'); document.querySelector('#screenSlide').style.opacity = button.classList.contains('active') ? '0' : '1'; toast(button.classList.contains('active') ? '画面已临时黑屏' : '画面已恢复'); }
  if (action === 'focus') { document.querySelector('#screenSlide').style.transform = 'scale(1.04)'; setTimeout(() => document.querySelector('#screenSlide').style.transform = '', 900); toast('已短暂聚焦当前画面'); }
  if (action === 'freeze') { button.classList.toggle('active'); toast(button.classList.contains('active') ? '画面已冻结' : '已恢复实时画面'); }
  updateProjector();
}

function rescan() {
  const progress = document.querySelector('#scanProgress');
  const status = document.querySelector('#scanStatus');
  status.textContent = '正在扫描'; status.classList.add('scanning'); progress.style.width = '15%';
  let value = 15;
  const timer = setInterval(() => { value += 17; progress.style.width = `${Math.min(value, 100)}%`; if (value >= 100) { clearInterval(timer); status.textContent = '扫描完成'; status.classList.remove('scanning'); const pending = students.filter((student) => student[4] === 'pending').length; toast(`重新扫描完成，仍有 ${pending} 人待核验`); addLog('重新扫描完成', `仍有 ${pending} 人待核验`); persistState(); } }, 240);
}

function openAttendanceConfirmation() {
  const pending = students.filter((student) => student[4] === 'pending');
  if (!pending.length) {
    toast(state.attendanceCommitted ? '考勤已经确认，无待核验学生' : '没有待核验学生，可保存当前状态');
    return;
  }
  document.querySelector('#confirmAttendanceCopy').textContent = `${pending.map((student) => student[0]).join('、')}仍未应答。确认后才会写入缺勤记录。`;
  document.querySelector('#confirmAttendanceList').innerHTML = pending.map(([name, id]) => `<span>${escapeHtml(name)} · ${escapeHtml(id)}</span>`).join('');
  document.querySelector('#confirmModal').hidden = false;
}

function commitAttendance() {
  const pending = students.filter((student) => student[4] === 'pending');
  if (!pending.length) return;
  pending.forEach((student) => { student[4] = 'absent'; });
  state.attendanceCommitted = true;
  document.querySelector('#confirmModal').hidden = true;
  document.querySelector('#absentMetric').textContent = '3 人';
  document.querySelector('#absenceBadge').textContent = '✓';
  renderStudents();
  toast(`已将${pending.map((student) => student[0]).join('、')}记录为缺勤`);
  addLog('考勤记录已写入', `${pending.length} 人缺勤，教师二次确认通过`);
  persistState();
}

function updateStudentStatus(id, status) {
  const student = students.find((item) => item[1] === id);
  if (!student || student[4] === status) return;
  const labels = { present: '已到', pending: '待核验', late: '迟到', leave: '请假', absent: '缺勤' };
  student[4] = status;
  renderStudents();
  toast(`${student[0]}的考勤已改为${labels[status]}`);
  addLog('教师修正考勤', `${student[0]} → ${labels[status]}`, 'info');
  persistState();
}

function exportAttendance() {
  const labels = { present: '已到', pending: '待核验', late: '迟到', leave: '请假', absent: '缺勤' };
  const rows = [['姓名','学号','识别方式','置信度','考勤状态'], ...students.map(([name, id, method, confidence, status]) => [name, id, method, confidence, labels[status]])];
  const csv = `\uFEFF${rows.map((row) => row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(',')).join('\r\n')}`;
  const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url; link.download = '智能教室助手-第12周考勤.csv'; link.click();
  URL.revokeObjectURL(url);
  toast('考勤记录已导出为 CSV');
  addLog('导出考勤记录', '包含人工修正和申诉处理结果', 'info');
}

function resolveAppeal(approved) {
  if (!state.appealPending) return;
  state.appealPending = false;
  if (approved) {
    const student = students.find((item) => item[1] === '20240127');
    student[4] = 'late';
  }
  document.querySelector('#appealRow').innerHTML = `<div class="empty-state">该申诉已${approved ? '核验通过，李娜的状态已改为迟到' : '驳回，原考勤记录保持不变'}</div>`;
  document.querySelector('#appealState').textContent = '已处理';
  document.querySelector('#appealState').className = 'state-label ok';
  renderStudents();
  toast(approved ? '申诉核验通过，考勤已同步修正' : '申诉已驳回并记录处理意见');
  addLog('处理考勤申诉', approved ? '李娜：缺勤 → 迟到' : '李娜：维持原记录', 'info');
  persistState();
}

function approveAppeal() { resolveAppeal(true); }
function rejectAppeal() { resolveAppeal(false); }

function submitUnderstanding(event) {
  const button = event.target.closest('[data-understanding]');
  if (!button) return;
  document.querySelectorAll('[data-understanding]').forEach((item) => item.classList.toggle('active', item === button));
  state.feedbackChoice = button.dataset.understanding;
  const messages = { clear: '已提交“听懂了”，感谢反馈', partial: '已提交“有点模糊”，老师将补充例子', unclear: '已提交“没听懂”，老师端已收到提醒' };
  if (state.feedbackChoice === 'unclear') {
    const count = Number(document.querySelector('#unclearCount').textContent) + 1;
    document.querySelector('#unclearCount').textContent = count;
    document.querySelector('#feedbackBadge').textContent = count;
  }
  toast(messages[state.feedbackChoice]);
  addLog('收到学生理解度反馈', button.querySelector('strong').textContent, 'info');
  persistState();
}

function submitAnonymousQuestion(event) {
  event.preventDefault();
  const input = document.querySelector('#anonymousQuestion');
  const question = input.value.trim();
  if (!question) { toast('请先输入要提问的内容', 'error'); return; }
  const list = document.querySelector('#questionQueue');
  list.insertAdjacentHTML('beforeend', `<li><span>1</span><div><strong>${escapeHtml(question)}</strong><small>匿名 · 刚刚提交</small></div></li>`);
  document.querySelector('#questionCount').textContent = Number(document.querySelector('#questionCount').textContent) + 1;
  input.value = '';
  toast('问题已匿名提交，教师端不会显示姓名');
  addLog('收到匿名课堂提问', question.length > 18 ? `${question.slice(0, 18)}…` : question, 'info');
}

function submitAppeal(event) {
  event.preventDefault();
  const reason = document.querySelector('#appealReason').value.trim();
  if (!reason) { toast('请填写申诉情况说明', 'error'); return; }
  document.querySelector('#appealReason').value = '';
  toast('考勤申诉已提交，教师处理后会同步通知');
  addLog('学生提交考勤申诉', '已进入教师核验队列', 'info');
}

function markQuestionsDone() {
  document.querySelector('#questionQueue').innerHTML = '<li><div class="empty-state">高频问题已标记为课堂回应完成</div></li>';
  toast('已记录教师完成集中回应');
  addLog('教师回应高频问题', '问题队列已清空');
}

function togglePrivacy(event) {
  const button = event.currentTarget;
  button.classList.toggle('on');
  const names = { camera: '人脸识别', microphone: '语音监听', recording: '课堂录像' };
  const enabled = button.classList.contains('on');
  if (button.dataset.privacy === 'recording' && enabled) toast('课堂录像已开启，学生端将持续显示采集提示');
  else toast(`${names[button.dataset.privacy]}已${enabled ? '开启' : '关闭'}`);
  addLog('隐私权限已调整', `${names[button.dataset.privacy]}：${enabled ? '开启' : '关闭'}`, 'info');
}

function simulateFailure() {
  state.projectorConnected = false;
  const panel = document.querySelector('.fallback-panel');
  panel.classList.add('failed');
  document.querySelector('#fallbackState').textContent = '已降级';
  document.querySelector('#fallbackState').className = 'state-label warn';
  document.querySelector('#fallbackTitle').textContent = '投影控制链路断开';
  document.querySelector('#fallbackDetail').textContent = '系统已停止自动重试，保留课件预览，并提示教师使用讲台物理按键。';
  document.querySelector('#simulateFailure').hidden = true;
  document.querySelector('#retryDevice').hidden = false;
  updateProjector();
  toast('检测到投影断连，已切换为手动教学模式', 'error');
  addLog('投影设备断连', '自动控制暂停，已启用人工降级方案', 'info');
  persistState();
}

function retryDevice() {
  const button = document.querySelector('#retryDevice');
  button.disabled = true; button.textContent = '连接中…';
  setTimeout(() => {
    state.projectorConnected = true;
    document.querySelector('.fallback-panel').classList.remove('failed');
    document.querySelector('#fallbackState').textContent = '设备正常';
    document.querySelector('#fallbackState').className = 'state-label ok';
    document.querySelector('#fallbackTitle').textContent = '投影控制链路可用';
    document.querySelector('#fallbackDetail').textContent = '设备回读正常，自动控制与自然语言指令均可使用。';
    document.querySelector('#simulateFailure').hidden = false;
    button.hidden = true; button.disabled = false; button.textContent = '重新连接';
    updateProjector();
    toast('投影设备已重新连接，状态回读正常');
    addLog('投影设备恢复连接', '自动控制已恢复');
    persistState();
  }, 700);
}

function syncPersistedUi() {
  if (!state.appealPending) {
    document.querySelector('#appealRow').innerHTML = '<div class="empty-state">该申诉已处理，考勤结果已写入课堂记录</div>';
    document.querySelector('#appealState').textContent = '已处理';
    document.querySelector('#appealState').className = 'state-label ok';
  }

  document.querySelectorAll('[data-understanding]').forEach((button) => {
    button.classList.toggle('active', button.dataset.understanding === state.feedbackChoice);
  });

  const panel = document.querySelector('.fallback-panel');
  panel.classList.toggle('failed', !state.projectorConnected);
  document.querySelector('#fallbackState').textContent = state.projectorConnected ? '设备正常' : '已降级';
  document.querySelector('#fallbackState').className = `state-label ${state.projectorConnected ? 'ok' : 'warn'}`;
  document.querySelector('#fallbackTitle').textContent = state.projectorConnected ? '投影控制链路可用' : '投影控制链路断开';
  document.querySelector('#fallbackDetail').textContent = state.projectorConnected
    ? '设备回读正常，自动控制与自然语言指令均可使用。'
    : '系统已停止自动重试，保留课件预览，并提示教师使用讲台物理按键。';
  document.querySelector('#simulateFailure').hidden = !state.projectorConnected;
  document.querySelector('#retryDevice').hidden = state.projectorConnected;
}

function toggleTheme() {
  const dark = document.documentElement.dataset.theme === 'dark';
  document.documentElement.dataset.theme = dark ? '' : 'dark';
  localStorage.setItem('classpilot-theme', dark ? 'light' : 'dark');
  const icon = document.querySelector('#themeButton .icon');
  icon.dataset.icon = dark ? 'moon' : 'sun'; renderIcons(document.querySelector('#themeButton'));
}

function resetDemo() {
  localStorage.removeItem(STORAGE_KEY);
  location.reload();
}

function init() {
  restoreState();
  if (localStorage.getItem('classpilot-theme') === 'dark') document.documentElement.dataset.theme = 'dark';
  document.querySelector('#themeButton .icon').dataset.icon = document.documentElement.dataset.theme === 'dark' ? 'sun' : 'moon';
  renderIcons(); renderStudents(); updateProjector(); bindEvents(); syncPersistedUi(); showView(state.activeView); clock(); setInterval(clock, 1000);
}

init();
