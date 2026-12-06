(() => {
  const key = 'strengthlab-check-in-v1';
  const form = document.querySelector('#check-in-form');
  const {date, sleep, rpe, minutes} = form.elements;
  const status = document.querySelector('#check-in-status');
  const history = document.querySelector('#check-in-history');
  const dateFor = (offset = 0) => {
    const day = new Date();
    day.setDate(day.getDate() + offset);
    return [day.getFullYear(), day.getMonth() + 1, day.getDate()]
      .map(value => String(value).padStart(2, '0')).join('-');
  };
  const displayDate = value => new Date(value + 'T12:00:00')
    .toLocaleDateString('en-GB', {weekday:'short', day:'numeric', month:'short'});

  function read() {
    return JSON.parse(localStorage.getItem(key) || '{}');
  }

  function rating(value) {
    return /^(?:[1-9]|10)$/.test(String(value)) ? String(value) : '';
  }

  function refresh() {
    date.max = dateFor();
    const entries = read();
    const selected = entries[date.value];
    sleep.value = selected?.sleep ?? '';
    rpe.value = selected?.rpe === 'rest' ? 'rest' : rating(selected?.rpe);
    minutes.value = selected?.minutes ?? '';
    updateDuration();
    const rows = Array.from({length:7}, (_, index) => {
      const day = dateFor(-index);
      const entry = entries[day];
      const row = document.createElement('tr');
      const dayCell = document.createElement('th');
      dayCell.scope = 'row';
      const edit = document.createElement('button');
      edit.type = 'button';
      edit.textContent = displayDate(day);
      edit.setAttribute('aria-label', 'Edit check-in for ' + displayDate(day));
      edit.addEventListener('click', () => {
        date.value = day;
        selectDate();
        date.focus();
      });
      dayCell.append(edit);
      row.append(dayCell);
      for (const value of [
        entry?.sleep == null ? '·' : entry.sleep + ' h',
        entry?.rpe === 'rest' ? 'Rest day' : (rating(entry?.rpe) || '·'),
        entry?.minutes ?? '·'
      ]) {
        const cell = document.createElement('td');
        cell.textContent = value;
        row.append(cell);
      }
      return row;
    });
    history.replaceChildren(...rows);
  }

  function selectDate() {
    try {
      refresh();
      status.textContent = '';
    } catch {
      status.textContent = 'This browser couldn’t load your check-ins.';
    }
  }

  function updateDuration() {
    minutes.disabled = rpe.value === '' || rpe.value === 'rest';
    minutes.required = !minutes.disabled;
  }
  rpe.addEventListener('change', updateDuration);
  date.value = dateFor();
  date.addEventListener('change', selectDate);
  form.addEventListener('submit', event => {
    event.preventDefault();
    date.max = dateFor();
    if (!form.reportValidity()) return;
    if (sleep.value === '' && rpe.value === '') {
      status.textContent = 'Enter sleep, session RPE or a rest day.';
      return;
    }
    try {
      const entries = read();
      entries[date.value] = {
        sleep: sleep.value === '' ? null : sleep.valueAsNumber,
        rpe: rpe.value || null,
        minutes: minutes.disabled ? null : minutes.valueAsNumber
      };
      localStorage.setItem(key, JSON.stringify(entries));
      refresh();
      status.textContent = 'Check-in saved for ' + displayDate(date.value) + '.';
    } catch {
      status.textContent = 'This browser couldn’t save the check-in.';
    }
  });
  selectDate();
})();
