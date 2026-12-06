globalThis.SMWorkload = (() => {
  const threshold = 1.3;

  function load(entry) {
    if (entry?.rpe === 'rest') return 0;
    if (entry?.rpe == null || entry.rpe === '' || !Number.isFinite(entry.minutes) || entry.minutes <= 0) return null;
    const effort = Number(entry.rpe);
    return Number.isFinite(effort) && effort >= 0 && effort <= 10 ? effort * entry.minutes : null;
  }

  function analyse(entries) {
    const weeks = Array.from({length:4}, (_, index) => {
      const days = Array.from({length:7}, (_, day) => load(entries[index * 7 + day]));
      const known = days.filter(value => value !== null);
      return {count:known.length, total:known.reduce((sum,value) => sum + value,0)};
    });
    const baseline = weeks.slice(1).reduce((sum,week) => sum + week.total,0) / 3;
    const ratio = weeks.every(week => week.count === 7) && baseline > 0 ? weeks[0].total / baseline : null;
    return {weeks:weeks.slice(0,3), ratio, trigger:ratio === null ? null : baseline * threshold, spike:ratio !== null && ratio >= threshold};
  }

  function sample(pattern) {
    const week = [45,0,60,0,45,0,45];
    return Array.from({length:28}, (_, index) => {
      const minutes = week[index % 7];
      if (pattern === 'gap' && index === 2) return null;
      if (!minutes) return {rpe:'rest'};
      const peak = pattern === 'spike' && index < 7;
      const tune = index >= 7 && index < 14 && pattern === 'spike' ? 5 : 0;
      return {minutes:peak ? minutes + 25 : minutes + tune, rpe:peak ? 7 : 5};
    });
  }

  function panel(entries) {
    const {weeks,ratio,spike} = analyse(entries);
    const titles = ['Latest 7 days','8–14 days ago','15–21 days ago'];
    const trend = weeks.map((week,index) => `<tr><th scope="row">${titles[index]}</th><td>${week.count === 7 ? week.total + ' AU' : 'Incomplete'}</td><td>${week.count}/7 days</td></tr>`).join('');
    const message = ratio === null ? 'No spike assessment. Four complete weeks and a positive baseline are needed.' :
      spike ? 'Spike flag: ' + ratio.toFixed(2) + '× recent baseline. Review the sessions and schedule.' :
      ratio.toFixed(2) + '× recent baseline. Below the 1.30× review threshold.';
    return `<p><strong>${message}</strong></p><div class="table-wrap check-in-history"><table><thead><tr><th scope="col">Rolling window</th><th scope="col">Session load</th><th scope="col">Coverage</th></tr></thead><tbody>${trend}</tbody></table></div><p class="sub muted">Session load = minutes × RPE. Spike threshold: latest 7 days at least 30% above the average of the preceding three 7-day blocks. Rest days count as zero. Missing entries leave the week incomplete. Read this alongside dated maturity and performance results.</p>`;
  }

  return {analyse,load,sample,panel};
})();
