/* Independently implemented reservation rules, inspired by ICRS workflows. */
const ReservationRules = {
  rooms: [{ id: 'A302', capacity: 48, equipment: '投影 · 扩音 · 摄像头' }, { id: 'A305', capacity: 30, equipment: '投影 · 白板' }, { id: 'B201', capacity: 80, equipment: '投影 · 扩音' }],
  validate(item, records, now = Date.now()) {
    const room = this.rooms.find(r => r.id === item.room);
    const start = new Date(item.start).getTime(), end = new Date(item.end).getTime();
    if (!item.title?.trim() || item.title.trim().length > 60) return '请填写 1–60 字活动名称';
    if (!room) return '请选择有效教室';
    if (!Number.isInteger(item.people) || item.people < 1 || item.people > room.capacity) return `参与人数须为 1–${room.capacity} 的整数`;
    if (!Number.isFinite(start) || !Number.isFinite(end)) return '请选择有效起止时间';
    if (start <= now) return '开始时间必须晚于当前时间';
    if (end <= start || end - start > 6 * 3600000) return '结束须晚于开始，且单次预约不超过 6 小时';
    if (records.some(r => r.room === item.room && r.status !== 'cancelled' && start < new Date(r.end).getTime() && end > new Date(r.start).getTime())) return '该教室此时段已有预约，请更换时间或教室';
    return '';
  },
  status(item, now = Date.now()) {
    if (item.status === 'cancelled') return '已取消';
    if (new Date(item.end).getTime() <= now) return '已结束';
    return new Date(item.start).getTime() <= now ? '进行中' : '待开始';
  }
};
if (typeof module !== 'undefined') module.exports = ReservationRules;

if (typeof document !== 'undefined') {
  const form = document.querySelector('#reservationForm');
  const error = document.querySelector('#reservationError');
  if (!Array.isArray(state.reservations)) state.reservations = [];
  const roomSelect = form.elements.room;
  ReservationRules.rooms.forEach(room => {
    const option = document.createElement('option');
    option.value = room.id; option.textContent = `${room.id} · ${room.capacity} 座 · ${room.equipment}`;
    roomSelect.append(option);
  });
  const localDate = date => new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  form.elements.start.value = localDate(new Date(Date.now() + 3600000));
  form.elements.end.value = localDate(new Date(Date.now() + 7200000));
  function renderReservations() {
    const filter = document.querySelector('#reservationFilter').value;
    const list = document.querySelector('#reservationList');
    list.replaceChildren();
    const records = [...state.reservations].filter(r => !filter || r.room === filter).sort((a,b) => new Date(a.start) - new Date(b.start));
    document.querySelector('#reservationCount').textContent = `${records.length} 条记录`;
    if (!records.length) { const empty = document.createElement('p'); empty.className = 'empty-state'; empty.textContent = '暂无预约，请选择教室和时间创建活动。'; list.append(empty); }
    records.forEach(record => {
      const article = document.createElement('article'); article.className = 'reservation-record';
      const heading = document.createElement('strong'); heading.textContent = record.title;
      const detail = document.createElement('p'); detail.textContent = `${record.room} · ${record.people} 人 · ${record.start.replace('T',' ')} 至 ${record.end.replace('T',' ')}`;
      const status = ReservationRules.status(record);
      const label = document.createElement('span'); label.className = 'state-label'; label.textContent = status;
      article.append(heading, detail, label);
      if (status === '待开始') {
        const button = document.createElement('button'); button.className = 'secondary-button'; button.textContent = '取消预约';
        button.addEventListener('click', () => {
          if (!window.confirm(`确认取消“${record.title}”的预约？`)) return;
          if (ReservationRules.status(record) !== '待开始') { renderReservations(); return; }
          record.status = 'cancelled'; persistState(); renderReservations();
          addLog('取消教室预约', `${record.room} · ${record.title}`, 'info'); toast('预约已取消，时段已释放');
        }); article.append(button);
      }
      list.append(article);
    });
  }
  form.addEventListener('submit', event => {
    event.preventDefault();
    const item = { id: Date.now().toString(36), title: form.elements.title.value.trim(), room: roomSelect.value, people: Number(form.elements.people.value), start: form.elements.start.value, end: form.elements.end.value, status: 'active' };
    const message = ReservationRules.validate(item, state.reservations);
    error.textContent = message;
    if (message) return;
    state.reservations.push(item); persistState(); renderReservations();
    addLog('创建教室预约', `${item.room} · ${item.title}`, 'info'); toast('预约成功，已保存在当前浏览器');
    form.elements.title.value = '';
  });
  document.querySelector('#reservationFilter').addEventListener('change', renderReservations);
  renderReservations(); setInterval(renderReservations, 60000);
}
