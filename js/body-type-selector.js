/* ==========================================================================
   NutriTrack — Visual Body Type / Body Fat % Avatar Selector Component
   Lets users pick their closest body type visually when they don't have
   tape measurements. Crisp studio-lit anatomical SVGs for Male & Female.
   ========================================================================== */

window.NT_BODY_TYPES = (function () {
  function getPresets(gender) {
    const key = String(gender).toLowerCase() === 'female' ? 'female' : 'male';
    return (window.NT_CONFIG.BODY_FAT_PRESETS && window.NT_CONFIG.BODY_FAT_PRESETS[key]) || [];
  }

  function findClosestPreset(gender, idOrPct) {
    const list = getPresets(gender);
    if (!list.length) return null;
    if (typeof idOrPct === 'string') {
      const exact = list.find((p) => p.id === idOrPct);
      if (exact) return exact;
    }
    const target = Number(idOrPct);
    if (!isNaN(target) && target > 0) {
      return list.reduce((best, cur) =>
        Math.abs(cur.pct - target) < Math.abs(best.pct - target) ? cur : best, list[0]);
    }
    return list[1] || list[0]; // default to Fitness
  }

  /**
   * Renders a smooth, studio-shaded, anatomically proportioned SVG figure
   * tuned to each body fat percentage tier for Male & Female users.
   */
  function renderAvatarSVG(preset, gender) {
    const isFemale = String(gender).toLowerCase() === 'female';
    const uid = `bfa_${preset.id}_${Math.random().toString(36).slice(2, 6)}`;
    const idx = getPresets(gender).findIndex((p) => p.id === preset.id);
    const tier = Math.max(0, Math.min(4, idx)); // 0=lean ... 4=higher BF

    // Interpolated anatomical half-widths around center X = 50
    const shW = isFemale ? [19, 20, 21.5, 23, 24.5][tier] : [25, 24.5, 24, 25, 26.5][tier];
    const chestW = isFemale ? [16.5, 17.5, 19, 21, 23][tier] : [21, 20.5, 21, 23, 25.5][tier];
    const waistW = isFemale ? [11.5, 13, 15.5, 19.5, 24][tier] : [13.8, 16, 19.5, 23.8, 28][tier];
    const hipW = isFemale ? [18.5, 20.5, 23, 26, 29.5][tier] : [17, 18.2, 20, 23, 26.5][tier];
    const thighW = isFemale ? [8.4, 9.2, 10.2, 11.4, 12.6][tier] : [8.0, 8.6, 9.5, 10.6, 11.8][tier];
    const armW = isFemale ? [4.0, 4.5, 5.2, 6.2, 7.2][tier] : [5.5, 5.9, 6.5, 7.4, 8.4][tier];
    const neckW = isFemale ? [4.6, 4.8, 5.2, 5.8, 6.5][tier] : [5.8, 6.0, 6.4, 7.0, 7.7][tier];
    const bellyCurve = [0.05, 0.14, 0.28, 0.48, 0.68][tier];

    // Key Y coordinates (viewBox 0 0 100 148)
    const yHead = 16;
    const yNeckTop = 27;
    const ySh = 35;
    const yChest = 50;
    const yWaist = 68;
    const yHip = 83;
    const yCrotch = 92;
    const yThighEnd = 136;

    // Torso path (smooth rounded shoulders tapering gently into waist/hips)
    const torsoD = `
      M ${50 - neckW} ${yNeckTop}
      C ${50 - neckW - 3} ${ySh - 3}, ${50 - shW + 1} ${ySh - 2}, ${50 - shW} ${ySh + 6}
      C ${50 - chestW - 1} ${yChest + 2}, ${50 - chestW} ${yChest + 8}, ${50 - waistW} ${yWaist}
      C ${50 - waistW - 1} ${yWaist + 8}, ${50 - hipW} ${yHip - 6}, ${50 - hipW} ${yHip}
      L ${50 - hipW + 1} ${yHip + 11}
      L ${50 + hipW - 1} ${yHip + 11}
      L ${50 + hipW} ${yHip}
      C ${50 + hipW} ${yHip - 6}, ${50 + waistW + 1} ${yWaist + 8}, ${50 + waistW} ${yWaist}
      C ${50 + chestW} ${yChest + 8}, ${50 + chestW + 1} ${yChest + 2}, ${50 + shW} ${ySh + 6}
      C ${50 + shW - 1} ${ySh - 2}, ${50 + neckW + 3} ${ySh - 3}, ${50 + neckW} ${yNeckTop}
      Z
    `;

    // Left / right legs (natural thighs with slight soft gap)
    const innerGap = Math.max(1.2, 2.8 - tier * 0.45);
    const legLeft = `
      M ${50 - hipW + 1} ${yHip + 6}
      C ${50 - hipW - 0.8} ${yCrotch + 14}, ${50 - innerGap - thighW * 1.15} ${yThighEnd - 14}, ${50 - innerGap - thighW * 0.95} ${yThighEnd}
      L ${50 - innerGap - thighW * 0.15} ${yThighEnd}
      C ${50 - innerGap} ${yCrotch + 20}, ${50 - innerGap * 0.7} ${yCrotch + 5}, ${50} ${yCrotch - 1}
      L ${50 - hipW + 1} ${yHip + 6} Z
    `;
    const legRight = `
      M ${50 + hipW - 1} ${yHip + 6}
      C ${50 + hipW + 0.8} ${yCrotch + 14}, ${50 + innerGap + thighW * 1.15} ${yThighEnd - 14}, ${50 + innerGap + thighW * 0.95} ${yThighEnd}
      L ${50 + innerGap + thighW * 0.15} ${yThighEnd}
      C ${50 + innerGap} ${yCrotch + 20}, ${50 + innerGap * 0.7} ${yCrotch + 5}, ${50} ${yCrotch - 1}
      L ${50 + hipW - 1} ${yHip + 6} Z
    `;

    // Smoothly joined arms with rounded deltoids
    const armOutL = 50 - shW - armW * 0.75;
    const armOutR = 50 + shW + armW * 0.75;
    const armLeftD = `
      M ${50 - shW + 4.5} ${ySh + 1}
      C ${armOutL - 1.5} ${ySh + 2}, ${armOutL - 2.4} ${yChest + 8}, ${armOutL - 1.6} ${yHip + 7}
      Q ${armOutL + armW * 0.65} ${yHip + 10.5}, ${armOutL + armW * 1.25} ${yHip + 6}
      C ${50 - shW + 1.5} ${yChest + 14}, ${50 - shW + 2.5} ${ySh + 14}, ${50 - shW + 3.5} ${ySh + 10}
      Z
    `;
    const armRightD = `
      M ${50 + shW - 4.5} ${ySh + 1}
      C ${armOutR + 1.5} ${ySh + 2}, ${armOutR + 2.4} ${yChest + 8}, ${armOutR + 1.6} ${yHip + 7}
      Q ${armOutR - armW * 0.65} ${yHip + 10.5}, ${armOutR - armW * 1.25} ${yHip + 6}
      C ${50 + shW - 1.5} ${yChest + 14}, ${50 + shW - 2.5} ${ySh + 14}, ${50 + shW - 3.5} ${ySh + 10}
      Z
    `;

    // Athletic shorts overlay
    const shortsD = `
      M ${50 - waistW * 0.99} ${yHip - 9}
      Q 50 ${yHip - 6}, ${50 + waistW * 0.99} ${yHip - 9}
      C ${50 + hipW + 0.8} ${yHip - 3}, ${50 + hipW + 0.8} ${yHip + 7}, ${50 + hipW + 0.2} ${yCrotch + 11}
      L ${50 + 2.5} ${yCrotch + 11}
      L ${50} ${yCrotch - 1}
      L ${50 - 2.5} ${yCrotch + 11}
      L ${50 - hipW - 0.2} ${yCrotch + 11}
      C ${50 - hipW - 0.8} ${yHip + 7}, ${50 - hipW - 0.8} ${yHip - 3}, ${50 - waistW * 0.99} ${yHip - 9}
      Z
    `;

    // Female fitted sports top overlay
    const sportsTopD = isFemale ? `
      M ${50 - shW + 5} ${ySh + 1}
      L ${50 - shW + 9} ${ySh + 1}
      Q 50 ${ySh + 10}, ${50 + shW - 9} ${ySh + 1}
      L ${50 + shW - 5} ${ySh + 1}
      C ${50 + chestW + 0.5} ${yChest - 2}, ${50 + chestW + 0.5} ${yChest + 4}, ${50 + waistW * 0.98 + 0.6} ${yChest + 8}
      Q 50 ${yChest + 10}, ${50 - waistW * 0.98 - 0.6} ${yChest + 8}
      C ${50 - chestW - 0.5} ${yChest + 4}, ${50 - chestW - 0.5} ${yChest - 2}, ${50 - shW + 5} ${ySh + 1}
      Z
    ` : '';

    // Subtle muscle / definition shading (stronger on lean tiers, softer curve on fuller tiers)
    const defOpacity = [0.42, 0.26, 0.1, 0.03, 0][tier];
    const definitionSVG = !isFemale ? `
      <g opacity="${defOpacity}" stroke="#5b3520" stroke-width="1" fill="none" stroke-linecap="round">
        <path d="M 38 49 Q 44 53 49 50" />
        <path d="M 62 49 Q 56 53 51 50" />
        <line x1="50" y1="47" x2="50" y2="70" stroke-width="0.9" />
        <path d="M 44 58 Q 50 59.5 56 58" />
        <path d="M 44 64 Q 50 65.5 56 64" />
        <path d="M 44 70 Q 50 71.5 56 70" />
      </g>
    ` : `
      <g opacity="${defOpacity}" stroke="#5b3520" stroke-width="0.9" fill="none" stroke-linecap="round">
        <line x1="50" y1="59" x2="50" y2="71" />
        <path d="M 44 61 Q 43 66 44.5 71" />
        <path d="M 56 61 Q 57 66 55.5 71" />
      </g>
    `;

    // Soft midsection fullness highlight for higher BF tiers
    const fullnessSVG = `
      <ellipse cx="50" cy="${yWaist + 3}" rx="${waistW * 0.72}" ry="${6 + tier * 2.2}"
               fill="url(#${uid}_belly)" opacity="${bellyCurve}" />
    `;

    // Hair shape
    const hairSVG = isFemale
      ? `<path d="M 39.5 ${yHead + 1} Q 39 ${yHead - 11.5} 50 ${yHead - 11.5} Q 61 ${yHead - 11.5} 60.5 ${yHead + 1} L 61.5 29 Q 59 31 57 28 L 57 17 Q 50 11 43 17 L 43 28 Q 41 31 38.5 29 Z" fill="#181c26" />`
      : `<path d="M 40.5 ${yHead - 1} Q 40 ${yHead - 11} 50 ${yHead - 11} Q 60 ${yHead - 11} 59.5 ${yHead - 1} Q 54 ${yHead - 5.5} 50 ${yHead - 5.5} Q 46 ${yHead - 5.5} 40.5 ${yHead - 1} Z" fill="#181c26" />`;

    return `
      <svg viewBox="0 0 100 148" width="100%" height="100%" aria-hidden="true" class="bf-svg">
        <defs>
          <radialGradient id="${uid}_bg" cx="50%" cy="38%" r="62%">
            <stop offset="0%" stop-color="#28334a" />
            <stop offset="100%" stop-color="#121a28" />
          </radialGradient>
          <linearGradient id="${uid}_skin" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#a87656" />
            <stop offset="32%" stop-color="#d7a480" />
            <stop offset="68%" stop-color="#cf9974" />
            <stop offset="100%" stop-color="#966547" />
          </linearGradient>
          <radialGradient id="${uid}_belly" cx="50%" cy="42%" r="55%">
            <stop offset="0%" stop-color="#ecc0a0" stop-opacity="0.65" />
            <stop offset="70%" stop-color="#8c5b3e" stop-opacity="0.18" />
            <stop offset="100%" stop-color="#70432a" stop-opacity="0.45" />
          </radialGradient>
          <linearGradient id="${uid}_cloth" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#252c40" />
            <stop offset="100%" stop-color="#111520" />
          </linearGradient>
        </defs>

        <!-- Studio card backdrop -->
        <rect width="100" height="148" rx="10" fill="url(#${uid}_bg)" />
        <ellipse cx="50" cy="138" rx="30" ry="4.5" fill="rgba(0,0,0,0.42)" />

        <!-- Subtle rim halo -->
        <ellipse cx="50" cy="64" rx="${Math.max(24, waistW + 8)}" ry="46" fill="rgba(167,139,250,0.06)" />

        <!-- Arms & Legs -->
        <path d="${armLeftD}" fill="url(#${uid}_skin)" />
        <path d="${armRightD}" fill="url(#${uid}_skin)" />
        <path d="${legLeft}" fill="url(#${uid}_skin)" />
        <path d="${legRight}" fill="url(#${uid}_skin)" />

        <!-- Torso -->
        <path d="${torsoD}" fill="url(#${uid}_skin)" />
        ${fullnessSVG}
        ${definitionSVG}

        <!-- Navel dot -->
        <ellipse cx="50" cy="${yWaist + 4}" rx="1.1" ry="1.4" fill="#6b422a" opacity="0.55" />

        <!-- Head & Hair -->
        <rect x="${50 - neckW}" y="${yHead + 6}" width="${neckW * 2}" height="9" rx="3" fill="url(#${uid}_skin)" />
        <ellipse cx="50" cy="${yHead}" rx="${isFemale ? 9.2 : 9.6}" ry="10.8" fill="url(#${uid}_skin)" />
        ${hairSVG}

        <!-- Athletic Apparel -->
        ${sportsTopD ? `<path d="${sportsTopD}" fill="url(#${uid}_cloth)" stroke="#62d6c5" stroke-width="0.6" stroke-opacity="0.55" />` : ''}
        <path d="${shortsD}" fill="url(#${uid}_cloth)" stroke="#a78bfa" stroke-width="0.6" stroke-opacity="0.5" />
      </svg>
    `;
  }

  /**
   * Renders the full interactive 5-card visual Body Type / Body Fat % selector.
   */
  function renderSelector(container, { gender = 'male', selectedId = '', selectedPct = null, onChange = () => {} }) {
    if (!container) return;
    const list = getPresets(gender);
    const active = selectedId
      ? findClosestPreset(gender, selectedId)
      : findClosestPreset(gender, selectedPct);

    container.innerHTML = `
      <div class="bf-selector-grid" role="radiogroup" aria-label="Select your closest body fat type">
        ${list.map((p) => {
          const isSel = active && p.id === active.id;
          return `
            <button type="button" class="bf-card ${isSel ? 'selected' : ''}"
                    role="radio" aria-checked="${isSel ? 'true' : 'false'}"
                    data-bf-id="${p.id}" data-bf-pct="${p.pct}">
              <div class="bf-avatar-frame">
                ${renderAvatarSVG(p, gender)}
                <span class="bf-check" aria-hidden="true">✓</span>
              </div>
              <div class="bf-card-meta">
                <div class="bf-range num">${p.range}</div>
                <div class="bf-label">${p.label}</div>
                <div class="bf-desc">${p.desc}</div>
              </div>
            </button>
          `;
        }).join('')}
      </div>
    `;

    container.querySelectorAll('[data-bf-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const picked = list.find((x) => x.id === btn.dataset.bfId);
        container.querySelectorAll('[data-bf-id]').forEach((el) => {
          const match = el === btn;
          el.classList.toggle('selected', match);
          el.setAttribute('aria-checked', match ? 'true' : 'false');
        });
        if (picked) onChange(picked);
      });
    });

    return active;
  }

  return {
    getPresets,
    findClosestPreset,
    renderAvatarSVG,
    renderSelector
  };
})();
