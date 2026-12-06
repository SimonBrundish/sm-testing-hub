globalThis.SMWorkload = (() => {
  const threshold = 1.3;

  function load(entry) {
    if (entry?.rpe === 'rest') return 0;
    if (entry?.rpe == null || entry.rpe === '' || !Number.isFinite(entry.minutes) || entry.minutes <= 0) return null;
    const effort = Number(entry.rpe);
    return Number.isInteger(effort) && effort >= 1 && effort <= 10 ? effort * entry.minutes : null;
  }

  function analyse(entries) {
    const weeks = Array.from({length:10}, (_, index) => {
      const days = Array.from({length:7}, (_, day) => load(entries[index * 7 + day]));
      const known = days.filter(value => value !== null);
      return {count:known.length, total:known.reduce((sum,value) => sum + value,0)};
    });
    const complete = week => week.count === 7;
    const average = window => window.length === 4 && window.every(complete)
      ? window.reduce((sum, week) => sum + week.total, 0) / 4 : null;
    const baseline = average(weeks.slice(1, 5));
    const ratio = complete(weeks[0]) && baseline > 0 ? weeks[0].total / baseline : null;
    return {
      weeks: weeks.map((week, index) => ({...week, average: average(weeks.slice(index, index + 4))})),
      ratio, spike: ratio !== null && ratio >= threshold
    };
  }

  function sample(pattern) {
    const week = [45,0,60,0,45,0,45];
    const offsets = [0,10,5,0,5,10,0,5,0,-5];
    return Array.from({length:70}, (_, index) => {
      const minutes = week[index % 7];
      if (pattern === 'gap' && index === 2) return null;
      if (!minutes) return {rpe:'rest'};
      const peak = pattern === 'spike' && index < 7;
      return {minutes:minutes + (peak ? 25 : offsets[Math.floor(index / 7)]), rpe:peak ? 7 : 5};
    });
  }

  function chart(width, trend, tooltip) {
    const height = 230, left = 40, bottom = 202;
    const weeks = [...trend.weeks].reverse();
    const step = (width - left - 5) / weeks.length;
    const max = Math.max(250, Math.ceil(Math.max(...weeks.map(week => week.total)) / 250) * 250);
    const x = index => left + (index + 0.5) * step;
    const y = value => bottom - value / max * (bottom - 14);
    const ticks = [0, max / 2, max].map(value =>
      `<line x1="${left}" x2="${width - 5}" y1="${y(value)}" y2="${y(value)}" stroke="var(--ink-2)" opacity=".25"/><text x="${left - 4}" y="${y(value) + 4}" text-anchor="end" fill="var(--ink-2)" font-size="10">${value}</text>`).join('');
    const bars = weeks.map((week, index) => {
      const label = index === 9 ? 'Latest' : `Week ${index + 1}`;
      const detail = week.count === 7 ? `${week.total} AU` : `Incomplete · ${week.count}/7 days`;
      const color = index === 9 && trend.spike ? '#BA181F' : 'var(--accent)';
      return `<rect x="${x(index) - step * .32}" y="${week.count === 7 ? Math.min(bottom - 2, y(week.total)) : bottom - 4}" width="${step * .64}" height="${week.count === 7 ? Math.max(2, bottom - y(week.total)) : 4}" rx="2" fill="${week.count === 7 ? color : 'var(--ink-2)'}" ${tooltip(`<b>${label}</b><br>${detail}`)}/><text x="${x(index)}" y="220" text-anchor="middle" fill="var(--ink-2)" font-size="10">${index + 1}</text>`;
    }).join('');
    const line = weeks.map((week, index) => week.average === null ? '' :
      `${index && weeks[index - 1].average !== null ? 'L' : 'M'}${x(index)} ${y(week.average)}`).join(' ');
    const points = weeks.map((week, index) => week.average === null ? '' :
      `<circle cx="${x(index)}" cy="${y(week.average)}" r="3" fill="#F29224" ${tooltip(`Four-week average · ${week.average.toFixed(0)} AU`)}/>`).join('');
    return `<svg width="${width}" height="${height}" role="img" aria-label="Ten weekly training loads and rolling four-week average in arbitrary units">${ticks}${bars}<path d="${line}" fill="none" stroke="#F29224" stroke-width="3"/>${points}</svg>`;
  }

  function panel(entries) {
    const {weeks,ratio,spike} = analyse(entries);
    const title = index => index === 0 ? 'Latest 7 days' : `${7 * index + 1}–${7 * (index + 1)} days ago`;
    const trend = weeks.map((week,index) => `<tr><th scope="row">${title(index)}</th><td>${week.count === 7 ? week.total + ' AU' : 'Incomplete'}</td><td>${week.count}/7 days</td></tr>`).join('');
    const message = ratio === null ? 'No spike assessment. Five complete weeks and a positive baseline are needed.' :
      spike ? 'Spike flag: ' + ratio.toFixed(2) + '× recent baseline. Review the sessions and schedule.' :
      ratio.toFixed(2) + '× recent baseline. Below the 1.30× review threshold.';
    return `<p><strong>${message}</strong></p><div class="table-wrap check-in-history"><table><thead><tr><th scope="col">Rolling window</th><th scope="col">Session load</th><th scope="col">Coverage</th></tr></thead><tbody>${trend}</tbody></table></div><p class="sub muted">Session load = minutes × RPE. Spike threshold: latest 7 days at least 30% above the average of the preceding four 7-day blocks. Rest days count as zero. Missing entries leave the week incomplete. Read this alongside dated maturity and performance results.</p>`;
  }

  return {analyse,chart,load,sample,panel,threshold};
})();
