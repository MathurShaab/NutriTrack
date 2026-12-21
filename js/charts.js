/* ==========================================================================
   NutriTrack — Theme-Reactive Charts (Pure Crisp SVG & Canvas)
   Zero external chart dependency failures — works 100% offline & fast.
   Matches the Midnight Aurora violet line & teal/purple/amber bar styles.
   ========================================================================== */

window.NT_CHARTS = (function () {
  function cssVar(name, fallback) {
    const val = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
    return val || fallback;
  }

  /** Responsive SVG Line / Area Chart */
  function renderLineChart(container, { labels, series, unit = '', height = 220 }) {
    if (!container) return;
    const width = Math.max(container.clientWidth || 500, 280);
    const padL = 42, padR = 16, padT = 18, padB = 30;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;

    const allVals = series.flatMap((s) => s.values);
    const minRaw = Math.min(...allVals);
    const maxRaw = Math.max(...allVals);
    const spread = Math.max(1, maxRaw - minRaw);
    const yMin = Math.floor(minRaw - spread * 0.25);
    const yMax = Math.ceil(maxRaw + spread * 0.2);

    const xAt = (i) => padL + (labels.length === 1 ? plotW / 2 : (i / (labels.length - 1)) * plotW);
    const yAt = (v) => padT + plotH - ((v - yMin) / Math.max(1, yMax - yMin)) * plotH;

    const gridColor = cssVar('--border-subtle', 'rgba(255,255,255,0.08)');
    const textColor = cssVar('--text-muted', '#76829a');
    const idSuffix = Math.random().toString(36).slice(2, 7);

    let gridHTML = '';
    for (let g = 0; g <= 3; g++) {
      const val = yMin + ((yMax - yMin) / 3) * g;
      const y = yAt(val);
      gridHTML += `
        <line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="${gridColor}" stroke-dasharray="3 4" />
        <text x="${padL - 8}" y="${y + 4}" text-anchor="end" fill="${textColor}" font-size="11">${val.toFixed(val % 1 ? 1 : 0)}</text>
      `;
    }

    const labelStep = Math.max(1, Math.ceil(labels.length / 6));
    let xLabelsHTML = labels.map((lbl, i) => {
      if (i % labelStep !== 0 && i !== labels.length - 1) return '';
      return `<text x="${xAt(i)}" y="${height - 8}" text-anchor="middle" fill="${textColor}" font-size="11">${lbl}</text>`;
    }).join('');

    let defsHTML = '';
    let pathsHTML = '';
    series.forEach((s, si) => {
      const color = s.color || cssVar('--color-primary', '#a78bfa');
      const pts = s.values.map((v, i) => [xAt(i), yAt(v)]);
      const lineD = pts.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');

      if (s.area) {
        const gradId = `ntArea_${idSuffix}_${si}`;
        defsHTML += `
          <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${color}" stop-opacity="0.32" />
            <stop offset="100%" stop-color="${color}" stop-opacity="0.01" />
          </linearGradient>
        `;
        const areaD = `${lineD} L ${pts[pts.length - 1][0].toFixed(1)} ${(padT + plotH).toFixed(1)} L ${pts[0][0].toFixed(1)} ${(padT + plotH).toFixed(1)} Z`;
        pathsHTML += `<path d="${areaD}" fill="url(#${gradId})" />`;
      }

      pathsHTML += `<path d="${lineD}" fill="none" stroke="${color}" stroke-width="2.5" ${s.dashed ? 'stroke-dasharray="5 5"' : ''} stroke-linecap="round" stroke-linejoin="round" />`;
      if (!s.hideDots) {
        pts.forEach((p, i) => {
          pathsHTML += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="3.6" fill="${color}" stroke="${cssVar('--bg-surface', '#182030')}" stroke-width="1.5"><title>${labels[i]}: ${s.values[i]}${unit}</title></circle>`;
        });
      }
    });

    container.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" width="100%" height="${height}" role="img" aria-label="Trend line chart">
        <defs>${defsHTML}</defs>
        ${gridHTML}
        ${xLabelsHTML}
        ${pathsHTML}
      </svg>
    `;
  }

  /** Stacked Bar Chart (Weekly Macro Balance matching Stitch Progress Analytics) */
  function renderStackedBarChart(container, { labels, segments, height = 220 }) {
    if (!container) return;
    const width = Math.max(container.clientWidth || 500, 280);
    const padL = 36, padR = 14, padT = 16, padB = 30;
    const plotW = width - padL - padR;
    const plotH = height - padT - padB;

    const totals = labels.map((_, i) => segments.reduce((sum, seg) => sum + (seg.values[i] || 0), 0));
    const maxVal = Math.max(10, ...totals);
    const barSlot = plotW / labels.length;
    const barW = Math.min(34, barSlot * 0.56);
    const textColor = cssVar('--text-muted', '#76829a');
    const gridColor = cssVar('--border-subtle', 'rgba(255,255,255,0.08)');

    let gridHTML = '';
    for (let g = 0; g <= 2; g++) {
      const y = padT + (plotH / 2) * g;
      const val = Math.round(maxVal * (1 - g / 2));
      gridHTML += `
        <line x1="${padL}" y1="${y}" x2="${width - padR}" y2="${y}" stroke="${gridColor}" stroke-dasharray="3 4" />
        <text x="${padL - 6}" y="${y + 4}" text-anchor="end" fill="${textColor}" font-size="10">${val}</text>
      `;
    }

    let barsHTML = '';
    labels.forEach((lbl, i) => {
      const x = padL + i * barSlot + (barSlot - barW) / 2;
      let cursorY = padT + plotH;
      segments.forEach((seg, si) => {
        const val = seg.values[i] || 0;
        const h = (val / maxVal) * plotH;
        cursorY -= h;
        const rx = si === segments.length - 1 ? 4 : 0;
        barsHTML += `<rect x="${x.toFixed(1)}" y="${cursorY.toFixed(1)}" width="${barW.toFixed(1)}" height="${Math.max(0, h - 1.5).toFixed(1)}" rx="${rx}" fill="${seg.color}"><title>${lbl} — ${seg.label}: ${val}g</title></rect>`;
      });
      barsHTML += `<text x="${(x + barW / 2).toFixed(1)}" y="${height - 8}" text-anchor="middle" fill="${textColor}" font-size="11">${lbl}</text>`;
    });

    container.innerHTML = `
      <svg viewBox="0 0 ${width} ${height}" width="100%" height="${height}" role="img" aria-label="Weekly macro balance chart">
        ${gridHTML}
        ${barsHTML}
      </svg>
    `;
  }

  return { renderLineChart, renderStackedBarChart };
})();
