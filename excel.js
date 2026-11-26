/**
 * excel.js
 * Exports the full numerology profile to a multi-sheet, styled .xlsx workbook using SheetJS.
 * Labels, headers and sheet names follow the currently selected UI language (window.I18n).
 */

const N2 = window.Numerology;

/** Apply a header-row style + auto column width to a worksheet built from an array-of-arrays */
function styleSheet(ws, colWidths) {
  ws['!cols'] = colWidths.map((w) => ({ wch: w }));
  const range = XLSX.utils.decode_range(ws['!ref']);
  for (let C = range.s.c; C <= range.e.c; C++) {
    const cellAddr = XLSX.utils.encode_cell({ r: 0, c: C });
    if (ws[cellAddr]) {
      ws[cellAddr].s = {
        font: { bold: true, color: { rgb: 'FFFFFF' } },
        fill: { fgColor: { rgb: '1B1440' } },
        alignment: { horizontal: 'center' }
      };
    }
  }
  return ws;
}

/** Excel sheet names: max 31 chars, none of : \ / ? * [ ] */
function sheetName(key) {
  return I18n.t(key).replace(/[:\\/?*[\]]/g, ' ').slice(0, 31);
}

function exportToExcel(profile) {
  const p = profile;
  const t = I18n.t;
  const L = (key) => t(`numbers.${key}`);
  const wb = XLSX.utils.book_new();

  /* --- Summary Sheet --- */
  const summaryRows = [
    [t('excel.reportSummary')],
    [t('excel.name'), p.meta.fullName],
    [t('excel.birthDate'), `${p.meta.day}/${p.meta.month}/${p.meta.year}`],
    [t('excel.currentAge'), p.meta.currentAge],
    [],
    [t('excel.number'), t('excel.value')],
    [L('lifePath'), p.lifePath.value],
    [L('destinyExpression'), p.destiny.value],
    [L('soulUrge'), p.soulUrge.value],
    [L('personality'), p.personality.value],
    [L('birthday'), p.birthday.value],
    [L('maturity'), p.maturity.value],
    [L('balance'), p.balance.value],
    [L('hiddenPassion'), p.hiddenPassion.value],
    [L('personalYear'), p.personalYear.value],
    [L('personalMonth'), p.personalMonth.value],
    [L('personalDay'), p.personalDay.value],
    [L('attitude'), p.attitude.value],
    [L('rationalThought'), p.rationalThought.value],
    [L('subconsciousSelf'), p.subconsciousSelf.value],
    [L('cornerstone'), p.cornerstone.value],
    [L('capstone'), p.capstone.value],
    [L('firstVowel'), p.firstVowel.value],
    [L('firstConsonant'), p.firstConsonant.value],
    [L('essence'), p.essence.value],
    [L('universalYear'), p.universalYear.value],
    [L('universalMonth'), p.universalMonth.value],
    [L('universalDay'), p.universalDay.value]
  ];
  const wsSummary = XLSX.utils.aoa_to_sheet(summaryRows);
  styleSheet(wsSummary, [26, 30]);
  XLSX.utils.book_append_sheet(wb, wsSummary, sheetName('excel.sheetSummary'));

  /* --- Calculation Breakdown Sheet --- */
  const calcRows = [[t('excel.number'), t('excel.value'), t('excel.calculationSteps')]];
  const pushCalc = (label, result) => {
    calcRows.push([label, result.value, (result.steps || []).join('  →  ')]);
  };
  pushCalc(L('lifePath'), p.lifePath);
  pushCalc(L('destiny'), p.destiny);
  pushCalc(L('soulUrge'), p.soulUrge);
  pushCalc(L('personality'), p.personality);
  pushCalc(L('birthday'), p.birthday);
  pushCalc(L('maturity'), p.maturity);
  pushCalc(L('balance'), p.balance);
  pushCalc(L('hiddenPassion'), p.hiddenPassion);
  pushCalc(L('attitude'), p.attitude);
  pushCalc(L('rationalThought'), p.rationalThought);
  pushCalc(L('subconsciousSelf'), p.subconsciousSelf);
  pushCalc(L('cornerstone'), p.cornerstone);
  pushCalc(L('capstone'), p.capstone);
  pushCalc(L('firstVowel'), p.firstVowel);
  pushCalc(L('firstConsonant'), p.firstConsonant);
  pushCalc(L('essence'), p.essence);
  pushCalc(L('personalYear'), p.personalYear);
  pushCalc(L('personalMonth'), p.personalMonth);
  pushCalc(L('personalDay'), p.personalDay);
  calcRows.push([L('challengeNumbers'), `${p.challenges.first}/${p.challenges.second}/${p.challenges.third}/${p.challenges.fourth}`, p.challenges.steps.join('  →  ')]);
  calcRows.push([L('pinnacleNumbers'), `${p.pinnacles.first}/${p.pinnacles.second}/${p.pinnacles.third}/${p.pinnacles.fourth}`, p.pinnacles.steps.join('  →  ')]);
  calcRows.push([L('lifeCycles'), `${p.lifeCycles.formative}/${p.lifeCycles.productive}/${p.lifeCycles.harvest}`, p.lifeCycles.steps.join('  →  ')]);
  const wsCalc = XLSX.utils.aoa_to_sheet(calcRows);
  styleSheet(wsCalc, [22, 20, 90]);
  XLSX.utils.book_append_sheet(wb, wsCalc, sheetName('excel.sheetCalculations'));

  /* --- Interpretation Sheet --- */
  const interpRows = [[t('excel.number'), t('excel.value'), t('excel.title'), t('excel.positiveTraits'), t('excel.growthAreas'), t('excel.careers'), t('excel.luckyNumbers')]];
  const pushInterp = (label, result) => {
    if (result.value == null) return;
    const m = I18n.localizeMeaning(N2.getMeaning(result.value));
    interpRows.push([label, result.value, m.title, m.positive.join(', '), m.negative.join(', '), m.career.join(', '), m.luckyNumbers.join(', ')]);
  };
  pushInterp(L('lifePath'), p.lifePath);
  pushInterp(L('destiny'), p.destiny);
  pushInterp(L('soulUrge'), p.soulUrge);
  pushInterp(L('personality'), p.personality);
  pushInterp(L('maturity'), p.maturity);
  pushInterp(L('hiddenPassion'), p.hiddenPassion);
  const wsInterp = XLSX.utils.aoa_to_sheet(interpRows);
  styleSheet(wsInterp, [16, 8, 26, 40, 40, 30, 20]);
  XLSX.utils.book_append_sheet(wb, wsInterp, sheetName('excel.sheetInterpretation'));

  /* --- Timeline Sheet --- */
  const now = new Date();
  const timelineRows = [[t('excel.year'), t('excel.personalYearNumber')]];
  for (let i = -2; i < 10; i++) {
    const y = now.getFullYear() + i;
    timelineRows.push([y, N2.calcPersonalYear(p.meta.day, p.meta.month, y).value]);
  }
  const wsTimeline = XLSX.utils.aoa_to_sheet(timelineRows);
  styleSheet(wsTimeline, [12, 20]);
  XLSX.utils.book_append_sheet(wb, wsTimeline, sheetName('excel.sheetTimeline'));

  /* --- Compatibility Sheet --- */
  const compatRows = [[t('excel.yourNumber'), t('excel.mostCompatible')]];
  [p.lifePath, p.destiny, p.soulUrge, p.personality].forEach((r, i) => {
    const labels = [L('lifePath'), L('destiny'), L('soulUrge'), L('personality')];
    if (r.value != null) {
      const m = N2.getMeaning(r.value);
      compatRows.push([`${labels[i]} (${r.value})`, m.compatibility.join(', ')]);
    }
  });
  const wsCompat = XLSX.utils.aoa_to_sheet(compatRows);
  styleSheet(wsCompat, [22, 30]);
  XLSX.utils.book_append_sheet(wb, wsCompat, sheetName('excel.sheetCompatibility'));

  const filename = `Numerology_Report_${p.meta.fullName.replace(/\s+/g, '_')}.xlsx`;
  XLSX.writeFile(wb, filename, { cellStyles: true });
}

window.NumerologyExcel = { exportToExcel };
