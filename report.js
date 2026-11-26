/**
 * report.js
 * Builds the on-screen / printable numerology report from a computed profile,
 * including Chart.js visualizations and the personal-year timeline.
 * Depends on: window.Numerology, window.NumerologyPyramid, window.I18n, Chart.js (global Chart)
 */

const N = window.Numerology;

/** Engine karmic-debt source labels → i18n "numbers.*" keys */
const KARMIC_SOURCE_KEYS = {
  'Life Path': 'lifePath', 'Destiny': 'destiny', 'Soul Urge': 'soulUrge',
  'Personality': 'personality', 'Birthday': 'birthday', 'Attitude': 'attitude'
};

/** Small helper to render a labeled "card" for one calculation result */
function renderNumberCard({ id, title, description, result, meaning, extraSteps }) {
  const value = result.value;
  const m = meaning || (value != null ? N.getMeaning(value) : null); // localized in renderMeaningBlock
  const stepsHtml = (extraSteps || result.steps || [])
    .map((s) => `<li>${s}</li>`)
    .join('');

  const karmicMeaning = I18n.localizeKarmicDebt(result.karmicDebtNumber, N.KARMIC_DEBT_MEANINGS[result.karmicDebtNumber]);
  const masterBadge = result.isMaster
    ? `<span class="badge badge-master" title="${I18n.t('report.masterNumberTitle')}">${I18n.t('report.masterNumber')}</span>`
    : '';
  const karmicBadge = result.isKarmicDebt
    ? `<span class="badge badge-karmic" title="${karmicMeaning?.theme || ''}">${I18n.t('report.karmicDebtBadge', { number: result.karmicDebtNumber })}</span>`
    : '';

  return `
  <article class="calc-card" id="${id}">
    <header class="calc-card-header">
      <h3>${title} <button class="info-icon" type="button" aria-label="${I18n.t('report.whatIs', { title })}" data-tooltip="${description.replace(/"/g, '&quot;')}">i</button></h3>
      <div class="calc-value">${value != null ? value : '—'} ${masterBadge} ${karmicBadge}</div>
    </header>
    <p class="calc-desc">${description}</p>
    <details class="calc-breakdown">
      <summary>${I18n.t('report.showSteps')}</summary>
      <ol>${stepsHtml}</ol>
    </details>
    ${m ? renderMeaningBlock(m) : ''}
  </article>`;
}

function renderMeaningBlock(meaning) {
  const m = I18n.localizeMeaning(meaning);
  const t = I18n.t;
  return `
    <div class="meaning-block">
      <h4>${m.title}</h4>
      <div class="trait-grid">
        <div><strong>${t('meaning.positiveTraits')}</strong><ul>${m.positive.map((x) => `<li>${x}</li>`).join('')}</ul></div>
        <div><strong>${t('meaning.growthAreas')}</strong><ul>${m.negative.map((x) => `<li>${x}</li>`).join('')}</ul></div>
        <div><strong>${t('meaning.suitableCareers')}</strong><ul>${m.career.map((x) => `<li>${x}</li>`).join('')}</ul></div>
        <div><strong>${t('meaning.strengths')}</strong><ul>${m.strengths.map((x) => `<li>${x}</li>`).join('')}</ul></div>
      </div>
      <p><strong>${t('meaning.relationships')}</strong> ${m.relationships}</p>
      <p><strong>${t('meaning.finance')}</strong> ${m.finance}</p>
      <p><strong>${t('meaning.health')}</strong> ${m.health}</p>
      <p><strong>${t('meaning.lifeLessons')}</strong> ${m.lifeLessons}</p>
      <p><strong>${t('meaning.compatibleNumbers')}</strong> ${m.compatibility.join(', ')} &nbsp;|&nbsp;
         <strong>${t('meaning.luckyColors')}</strong> ${m.luckyColors.join(', ')} &nbsp;|&nbsp;
         <strong>${t('meaning.luckyDays')}</strong> ${m.luckyDays.join(', ')} &nbsp;|&nbsp;
         <strong>${t('meaning.luckyNumbers')}</strong> ${m.luckyNumbers.join(', ')}</p>
      <p><strong>${t('meaning.suggestedImprovement')}</strong> ${m.improvements}</p>
    </div>`;
}

/** Karmic Lessons + Debts summary card (no single "meaning" number) */
function renderKarmicSection(profile) {
  const t = I18n.t;
  const lessonsRow = N.KARMIC_DEBT_NUMBERS.length; // unused, placeholder-safe
  const missing = profile.karmicLessons.missingNumbers;
  const debtRows = profile.karmicDebts.length
    ? profile.karmicDebts.map((d) => {
        const km = I18n.localizeKarmicDebt(d.number, N.KARMIC_DEBT_MEANINGS[d.number]);
        const label = KARMIC_SOURCE_KEYS[d.label]
          ? t(`numbers.${KARMIC_SOURCE_KEYS[d.label]}`)
          : d.label;
        return `
        <div class="karmic-debt-row">
          <strong>${t('karmic.foundIn', { number: d.number, label })}</strong>
          <p>${km.theme}</p>
          <p><em>${t('karmic.lessonsLabel')}</em> ${km.lessons.join(', ')}</p>
        </div>`;
      }).join('')
    : `<p>${t('karmic.noDebts')}</p>`;

  return `
  <article class="calc-card" id="calc-karmic">
    <header class="calc-card-header">
      <h3>${t('karmic.title').replace(/&/g, '&amp;')}</h3>
    </header>
    <p class="calc-desc">${t('karmic.description')}</p>
    <p><strong>${t('karmic.missingLabel')}</strong> ${missing.join(', ') || t('karmic.noneMissing')}</p>
    ${debtRows}
  </article>`;
}

/** Bridges, Plane of Expression, Cycles combined "advanced insights" card */
function renderAdvancedSection(profile) {
  const t = I18n.t;
  const planeName = t(`planes.${profile.plane.dominant}`, { defaultValue: profile.plane.dominant });
  return `
  <article class="calc-card" id="calc-advanced">
    <header class="calc-card-header"><h3>${t('advanced.title')}</h3></header>
    <div class="advanced-grid">
      <div>
        <h4>${t('advanced.bridgeNumbers')}</h4>
        <ul>${profile.bridges.steps.map((s) => `<li>${s}</li>`).join('')}</ul>
      </div>
      <div>
        <h4>${t('advanced.planeOfExpression')}</h4>
        <p>${t('advanced.dominantPlane', { plane: planeName })}</p>
        <ul>${profile.plane.steps.map((s) => `<li>${s}</li>`).join('')}</ul>
      </div>
      <div>
        <h4>${t('advanced.lifeCycles')}</h4>
        <ul>${profile.lifeCycles.steps.map((s) => `<li>${s}</li>`).join('')}</ul>
      </div>
      <div>
        <h4>${t('advanced.universalToday')}</h4>
        <p>${t('advanced.universalValues', { year: profile.universalYear.value, month: profile.universalMonth.value, day: profile.universalDay.value })}</p>
      </div>
    </div>
  </article>`;
}

/** Build the 12-month personal-month timeline plus a 9-year personal-year cycle preview */
function renderTimeline(profile) {
  const t = I18n.t;
  const now = new Date();
  const months = [];
  for (let i = 0; i < 12; i++) {
    const m = ((now.getMonth() + i) % 12) + 1;
    const pm = N.calcPersonalMonth(profile.personalYear.value, m).value;
    const monthName = t(`monthsShort.${m}`);
    months.push({ monthName, value: pm });
  }

  const years = [];
  for (let i = 0; i < 9; i++) {
    const y = now.getFullYear() + i;
    const py = N.calcPersonalYear(profile.meta.day, profile.meta.month, y).value;
    years.push({ year: y, value: py });
  }

  return `
  <article class="calc-card" id="calc-timeline">
    <header class="calc-card-header"><h3>${t('timeline.title')}</h3></header>
    <p class="calc-desc">${t('timeline.description')}</p>
    <h4>${t('timeline.currentCycle', { year: profile.personalYear.value, month: profile.personalMonth.value, day: profile.personalDay.value })}</h4>
    <div class="timeline-scroll">
      ${months.map((m) => `<div class="timeline-chip"><span class="tl-month">${m.monthName}</span><span class="tl-value">${m.value}</span></div>`).join('')}
    </div>
    <h4>${t('timeline.upcomingYears')}</h4>
    <div class="timeline-scroll">
      ${years.map((y) => `<div class="timeline-chip ${y.year === now.getFullYear() ? 'timeline-chip-active' : ''}"><span class="tl-month">${y.year}</span><span class="tl-value">${y.value}</span></div>`).join('')}
    </div>
  </article>`;
}

/** Translated title/description for a report card key (see locales/*.js "cards") */
function cardText(key) {
  return { title: I18n.t(`cards.${key}.title`), description: I18n.t(`cards.${key}.description`) };
}

/** Assemble every calculation card in order into the report container */
function renderFullReport(profile) {
  const p = profile;
  const cards = [];

  cards.push(renderNumberCard({
    id: 'calc-lifepath', ...cardText('lifePath'),
    result: p.lifePath
  }));
  cards.push(renderNumberCard({
    id: 'calc-destiny', ...cardText('destiny'),
    result: p.destiny
  }));
  cards.push(renderNumberCard({
    id: 'calc-soulurge', ...cardText('soulUrge'),
    result: p.soulUrge
  }));
  cards.push(renderNumberCard({
    id: 'calc-personality', ...cardText('personality'),
    result: p.personality
  }));
  cards.push(renderNumberCard({
    id: 'calc-birthday', ...cardText('birthday'),
    result: p.birthday
  }));
  cards.push(renderNumberCard({
    id: 'calc-maturity', ...cardText('maturity'),
    result: p.maturity
  }));
  cards.push(renderNumberCard({
    id: 'calc-balance', ...cardText('balance'),
    result: p.balance
  }));
  cards.push(renderNumberCard({
    id: 'calc-hiddenpassion', ...cardText('hiddenPassion'),
    result: p.hiddenPassion
  }));
  cards.push(renderKarmicSection(p));
  cards.push(renderNumberCard({
    id: 'calc-challenges', ...cardText('challenges'),
    result: { value: `${p.challenges.first} / ${p.challenges.second} / ${p.challenges.third} / ${p.challenges.fourth}`, steps: p.challenges.steps, isMaster: false, isKarmicDebt: false },
    meaning: null
  }));
  cards.push(renderNumberCard({
    id: 'calc-pinnacles', ...cardText('pinnacles'),
    result: { value: `${p.pinnacles.first} / ${p.pinnacles.second} / ${p.pinnacles.third} / ${p.pinnacles.fourth}`, steps: p.pinnacles.steps, isMaster: false, isKarmicDebt: false },
    meaning: null
  }));
  cards.push(renderNumberCard({
    id: 'calc-personalyear', ...cardText('personalYear'),
    result: p.personalYear
  }));
  cards.push(renderNumberCard({
    id: 'calc-personalmonth', ...cardText('personalMonth'),
    result: p.personalMonth
  }));
  cards.push(renderNumberCard({
    id: 'calc-personalday', ...cardText('personalDay'),
    result: p.personalDay
  }));
  cards.push(renderNumberCard({
    id: 'calc-attitude', ...cardText('attitude'),
    result: p.attitude
  }));
  cards.push(renderNumberCard({
    id: 'calc-rational', ...cardText('rational'),
    result: p.rationalThought
  }));
  cards.push(renderNumberCard({
    id: 'calc-subconscious', ...cardText('subconscious'),
    result: p.subconsciousSelf
  }));
  cards.push(renderNumberCard({
    id: 'calc-cornerstone', ...cardText('cornerstone'),
    result: p.cornerstone
  }));
  cards.push(renderNumberCard({
    id: 'calc-capstone', ...cardText('capstone'),
    result: p.capstone
  }));
  cards.push(renderNumberCard({
    id: 'calc-firstvowel', ...cardText('firstVowel'),
    result: p.firstVowel
  }));
  cards.push(renderNumberCard({
    id: 'calc-firstconsonant', ...cardText('firstConsonant'),
    result: p.firstConsonant
  }));
  cards.push(renderNumberCard({
    id: 'calc-essence', ...cardText('essence'),
    result: p.essence
  }));
  cards.push(renderAdvancedSection(p));
  cards.push(renderTimeline(p));

  return cards.join('\n');
}

/** Render the four Chart.js visualizations. Returns the created Chart instances (for later destroy on re-calc). */
function renderCharts(profile) {
  const t = I18n.t;
  const charts = {};

  const coreLabels = [t('numbers.lifePath'), t('numbers.destiny'), t('numbers.soulUrge'), t('numbers.personality'), t('numbers.maturity')];
  const coreValues = [profile.lifePath.value, profile.destiny.value, profile.soulUrge.value, profile.personality.value, profile.maturity.value]
    .map((v) => (v > 9 ? N.sumDigits(v) : v)); // normalize master numbers for radar scale

  const radarCtx = document.getElementById('chart-radar');
  if (radarCtx) {
    charts.radar = new Chart(radarCtx, {
      type: 'radar',
      data: {
        labels: coreLabels,
        datasets: [{
          label: t('charts.coreBalance'),
          data: coreValues,
          backgroundColor: 'rgba(200,162,74,0.25)',
          borderColor: '#c8a24a',
          pointBackgroundColor: '#c8a24a'
        }]
      },
      options: {
        responsive: true,
        scales: { r: { suggestedMin: 0, suggestedMax: 9, ticks: { stepSize: 1, color: '#cfc9e6' }, grid: { color: 'rgba(255,255,255,0.1)' }, pointLabels: { color: '#f5f1e6' } } },
        plugins: { legend: { labels: { color: '#f5f1e6' } } }
      }
    });
  }

  const wheelCtx = document.getElementById('chart-wheel');
  if (wheelCtx) {
    const letters = N.nameToLetters(profile.meta.fullName);
    const dist = Array(9).fill(0);
    letters.forEach((l) => { dist[l.value - 1]++; });
    charts.wheel = new Chart(wheelCtx, {
      type: 'doughnut',
      data: {
        labels: ['1', '2', '3', '4', '5', '6', '7', '8', '9'],
        datasets: [{
          data: dist,
          backgroundColor: ['#c8a24a', '#7a5fb5', '#4a6fc8', '#4ac89a', '#c84a6f', '#c8a24a99', '#7a5fb599', '#4a6fc899', '#4ac89a99']
        }]
      },
      options: {
        responsive: true,
        plugins: { legend: { position: 'bottom', labels: { color: '#f5f1e6' } }, title: { display: true, text: t('charts.wheelTitle'), color: '#f5f1e6' } }
      }
    });
  }

  const cycleCtx = document.getElementById('chart-cycles');
  if (cycleCtx) {
    const now = new Date();
    const years = [];
    const values = [];
    for (let i = -2; i < 7; i++) {
      const y = now.getFullYear() + i;
      years.push(y);
      values.push(N.calcPersonalYear(profile.meta.day, profile.meta.month, y).value);
    }
    charts.cycles = new Chart(cycleCtx, {
      type: 'line',
      data: {
        labels: years,
        datasets: [{
          label: t('charts.personalYear'),
          data: values,
          borderColor: '#7a5fb5',
          backgroundColor: 'rgba(122,95,181,0.2)',
          tension: 0.35,
          fill: true,
          pointBackgroundColor: years.map((y) => (y === now.getFullYear() ? '#c8a24a' : '#7a5fb5')),
          pointRadius: years.map((y) => (y === now.getFullYear() ? 7 : 4))
        }]
      },
      options: {
        responsive: true,
        scales: {
          y: { min: 0, max: 10, ticks: { stepSize: 1, color: '#cfc9e6' }, grid: { color: 'rgba(255,255,255,0.08)' } },
          x: { ticks: { color: '#cfc9e6' }, grid: { color: 'rgba(255,255,255,0.05)' } }
        },
        plugins: { legend: { labels: { color: '#f5f1e6' } }, title: { display: true, text: t('charts.cyclesTitle'), color: '#f5f1e6' } }
      }
    });
  }

  const energyCtx = document.getElementById('chart-energy');
  if (energyCtx) {
    charts.energy = new Chart(energyCtx, {
      type: 'bar',
      data: {
        labels: [t('planes.Physical'), t('planes.Mental'), t('planes.Emotional'), t('planes.Intuitive')],
        datasets: [{
          label: t('charts.energyDistribution'),
          data: [profile.plane.counts.Physical, profile.plane.counts.Mental, profile.plane.counts.Emotional, profile.plane.counts.Intuitive],
          backgroundColor: ['#c8a24a', '#4a6fc8', '#c84a6f', '#7a5fb5']
        }]
      },
      options: {
        responsive: true,
        scales: {
          y: { ticks: { color: '#cfc9e6', precision: 0 }, grid: { color: 'rgba(255,255,255,0.08)' } },
          x: { ticks: { color: '#cfc9e6' }, grid: { display: false } }
        },
        plugins: { legend: { display: false }, title: { display: true, text: t('charts.energyTitle'), color: '#f5f1e6' } }
      }
    });
  }

  return charts;
}

/** Build the summary section shown at the top of the report */
function renderSummary(profile) {
  const t = I18n.t;
  const p = profile;
  return `
    <div class="summary-grid">
      <div class="summary-item"><span class="summary-num">${p.lifePath.value}</span><span class="summary-label">${t('numbers.lifePath')}</span></div>
      <div class="summary-item"><span class="summary-num">${p.destiny.value}</span><span class="summary-label">${t('numbers.destiny')}</span></div>
      <div class="summary-item"><span class="summary-num">${p.soulUrge.value}</span><span class="summary-label">${t('numbers.soulUrge')}</span></div>
      <div class="summary-item"><span class="summary-num">${p.personality.value}</span><span class="summary-label">${t('numbers.personality')}</span></div>
      <div class="summary-item"><span class="summary-num">${p.birthday.value}</span><span class="summary-label">${t('numbers.birthday')}</span></div>
      <div class="summary-item"><span class="summary-num">${p.maturity.value}</span><span class="summary-label">${t('numbers.maturity')}</span></div>
      <div class="summary-item"><span class="summary-num">${p.personalYear.value}</span><span class="summary-label">${t('numbers.personalYear')}</span></div>
      <div class="summary-item"><span class="summary-num">${p.hiddenPassion.value}</span><span class="summary-label">${t('numbers.hiddenPassion')}</span></div>
    </div>
    <p class="summary-name">${t('report.fullReportFor', { name: p.meta.fullName, day: p.meta.day, month: p.meta.month, year: p.meta.year, age: p.meta.currentAge })}</p>`;
}

window.NumerologyReport = { renderFullReport, renderCharts, renderSummary, renderNumberCard, renderMeaningBlock };
